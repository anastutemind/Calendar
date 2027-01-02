package com.anaskhan.celestialcalendar

import android.app.AlarmManager
import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.res.Configuration
import android.graphics.Bitmap
import android.graphics.drawable.Icon
import android.os.Build
import android.os.Bundle
import android.widget.RemoteViews
import java.io.File
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.ZoneId
import java.util.concurrent.Executors

/** Keeps what the page worked out for the coming days, and redraws every widget from it. */
object Widgets {
    const val TURN = "com.anaskhan.celestialcalendar.TURN"
    const val DUE = "due"
    private val worker = Executors.newSingleThreadExecutor()
    /** Every kind there is, in the order they are offered. */
    val kinds: List<Class<out PictureWidget>> = listOf(FullWidget::class.java, MonthWidget::class.java, ComingWidget::class.java, WeekWidget::class.java, DayWidget::class.java, HijriWidget::class.java, SkyWidget::class.java, DatesWidget::class.java, HolidayWidget::class.java, MoonWidget::class.java, TimesWidget::class.java)
    private fun file(c: Context) = File(c.filesDir, "widgets.json")
    private fun ids(c: Context, m: AppWidgetManager, k: Class<out PictureWidget>) = m.getAppWidgetIds(ComponentName(c, k))
    /** Which of them the widget numbered [id] is, or null if it is not one of this app's. */
    fun of(c: Context, id: Int): PictureWidget? = AppWidgetManager.getInstance(c)?.getAppWidgetInfo(id)?.provider?.let { p -> kinds.find { p.packageName == c.packageName && p.className == it.name } }?.getDeclaredConstructor()?.newInstance()
    /** The widgets on the home screen, each with its number, its name and what it was asked to wear. */
    fun here(c: Context): List<Triple<Int, String, WidgetLook?>> = AppWidgetManager.getInstance(c)?.let { m -> kinds.flatMap { k -> ids(c, m, k).map { Triple(it, m.getAppWidgetInfo(it)?.loadLabel(c.packageManager).orEmpty(), WidgetLooks(c, k).of(it)) } } }.orEmpty()

    fun later(done: () -> Unit = {}, work: () -> Unit) = worker.execute { try { runCatching(work) } finally { done() } }

    fun keep(c: Context, json: String) = later { write(c, json); drawAll(c) }

    /** Written beside and moved over, so a widget never reads half a table. */
    fun write(c: Context, json: String) { val next = File(c.filesDir, "widgets.new"); next.writeText(json); next.renameTo(file(c)) }
    fun raw(c: Context) = runCatching { org.json.JSONObject(file(c).readText()) }.getOrNull()

    /** The tables asked for during one round of drawing, so that widgets dressed alike share one. */
    class Tables(private val c: Context) {
        private val json = runCatching { file(c).readText() }.getOrNull()
        private val read = HashMap<WidgetLook?, WidgetTable?>()
        fun of(look: WidgetLook?) = read.getOrPut(look) { json?.let { runCatching { WidgetTable(it, look, night(c)) }.getOrNull() } }
    }
    private fun night(c: Context) = c.resources.configuration.uiMode and Configuration.UI_MODE_NIGHT_MASK == Configuration.UI_MODE_NIGHT_YES

    fun drawAll(c: Context) {
        val m = AppWidgetManager.getInstance(c) ?: return
        val shown = kinds.map { it to ids(c, m, it) }.filter { it.second.isNotEmpty() }
        if (shown.isEmpty()) return
        val t = Tables(c)
        for ((kind, all) in shown) kind.getDeclaredConstructor().newInstance().show(c, m, all, t)
        turnLater(c, t.of(null))
    }

    /** Redraws just after the next moment a date turns or the sun or moon crosses the horizon. */
    private fun turnLater(c: Context, t: WidgetTable?) {
        val now = LocalDateTime.now(); val minute = now.hour * 60 + now.minute; val d = t?.at(now.toLocalDate())?.let { t.days[it] }
        val next = (listOf(1440) + (d?.let { listOf(it.sunrise, it.sunset, it.moonrise, it.moonset) + it.reads.flatMap { r -> r.at.map { a -> a.from } } + it.events.map { e -> e.at + 1 } } ?: emptyList())).filter { it > minute }.min()
        val at = LocalDate.now().atStartOfDay().plusMinutes(next.toLong()).plusSeconds(5).atZone(ZoneId.systemDefault()).toInstant().toEpochMilli()
        arm(c, at)
    }

    /** The phone may call at any moment in the [within] milliseconds after [from]. */
    data class Call(val from: Long, val within: Long)

    /**
     * What to ask of a phone that has not let the app keep exact times. It mostly calls at the end of the stretch it is given,
     * so the stretch ends at [due] and not after it, or yesterday would stay up past midnight. Android wants the stretch to be
     * ten minutes or three quarters of the wait, whichever is less, so one that is called early asks again.
     */
    fun call(now: Long, due: Long): Call {
        val left = (due - now).coerceAtLeast(0)
        if (left <= 10_000) return Call(due, left * 3 / 4 + 1)
        val within = minOf(600_000L, left * 3 / 7 + 1)
        return Call(due - within, within)
    }

    /** Not worth waking the phone for: it is done when the screen is next on. */
    fun arm(c: Context, due: Long) {
        val pi = PendingIntent.getBroadcast(c, 7, Intent(c, SkyWidget::class.java).setAction(TURN).putExtra(DUE, due), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        val am = c.getSystemService(AlarmManager::class.java); val call = call(System.currentTimeMillis(), due)
        runCatching { if (Alerts.exact(c)) am.setExact(AlarmManager.RTC, due, pi) else am.setWindow(AlarmManager.RTC, call.from, call.within, pi) }
    }
}

abstract class PictureWidget : AppWidgetProvider() {
    /** Its picture. [of] says how many are handed over together. */
    abstract fun picture(kit: WidgetKit, t: WidgetTable, w: Int, h: Int, at: LocalDateTime, today: Int, of: Int = 1): Bitmap
    /** The size it is meant for, until the home screen says what it has. */
    open val w = 344; open val h = 166

    override fun onReceive(context: Context, intent: Intent) {
        // Called a little before the time: nothing has changed yet, so only ask again, now closer to it.
        val due = intent.getLongExtra(Widgets.DUE, 0L)
        if (intent.action == Widgets.TURN && System.currentTimeMillis() < due) Widgets.arm(context, due)
        else if (intent.action == Widgets.TURN) wait { Widgets.drawAll(context.applicationContext) } else super.onReceive(context, intent)
    }
    override fun onUpdate(context: Context, manager: AppWidgetManager, ids: IntArray) = wait { Widgets.drawAll(context.applicationContext) }
    override fun onAppWidgetOptionsChanged(context: Context, manager: AppWidgetManager, id: Int, options: Bundle) =
        wait { show(context.applicationContext, manager, intArrayOf(id), Widgets.Tables(context)) }

    override fun onDeleted(context: Context, ids: IntArray) = WidgetLooks(context, javaClass).forget(ids)
    override fun onRestored(context: Context, old: IntArray, new: IntArray) = WidgetLooks(context, javaClass).move(old, new)

    private fun wait(work: () -> Unit) { val p = goAsync(); Widgets.later({ p?.finish() }, work) }

    /** Upright, a widget is as narrow and as tall as it gets. */
    fun room(o: Bundle) = (o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH).takeIf { it > 0 } ?: w) to (o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT).takeIf { it > 0 } ?: h)

    fun show(c: Context, m: AppWidgetManager, ids: IntArray, tables: Widgets.Tables) {
        val at = LocalDateTime.now(); val kit = AppKit(c); val looks = WidgetLooks(c, javaClass)
        for (id in ids) runCatching {
            looks.met(id); val (w, h) = room(m.getAppWidgetOptions(id))
            val look = looks.of(id); val t = tables.of(look); val today = t?.at(at.toLocalDate())
            fun art(mode: WidgetLook.Mode) = Icon.createWithBitmap(tables.of(look!!.copy(mode = mode))!!.let { picture(kit, it, w, h, at, today!!, of = 2) })
            val v = if (t == null || today == null) RemoteViews(c.packageName, R.layout.widget_empty)
            else RemoteViews(c.packageName, R.layout.widget).apply {
                // The home screen is given both and turns with the phone by itself; before Android 12 it can only be given one.
                if (look?.mode == WidgetLook.Mode.PHONE && Build.VERSION.SDK_INT >= 31) setIcon(R.id.widget_art, "setImageIcon", art(WidgetLook.Mode.LIGHT), art(WidgetLook.Mode.DARK))
                else setImageViewBitmap(R.id.widget_art, picture(kit, t, w, h, at, today))
                setContentDescription(R.id.widget_art, WidgetPen(kit, t).words(at, today))
            }
            v.setOnClickPendingIntent(R.id.widget_art, PendingIntent.getActivity(c, 8, Intent(c, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE))
            m.updateAppWidget(id, v)
        }
    }
}

class SkyWidget : PictureWidget() { override fun picture(kit: WidgetKit, t: WidgetTable, w: Int, h: Int, at: LocalDateTime, today: Int, of: Int) = WidgetArt(kit, t, of).sky(w, h, at, t.days[today], t.days.getOrNull(today + 1)) }
class MonthWidget : PictureWidget() { override val h = 344; override fun picture(kit: WidgetKit, t: WidgetTable, w: Int, h: Int, at: LocalDateTime, today: Int, of: Int) = WidgetScenes(kit, t, of).month(w, h, at, today) }
class ComingWidget : PictureWidget() { override fun picture(kit: WidgetKit, t: WidgetTable, w: Int, h: Int, at: LocalDateTime, today: Int, of: Int) = WidgetScenes(kit, t, of).wide(w, h, at, today) }
class MoonWidget : PictureWidget() { override val w = 166; override fun picture(kit: WidgetKit, t: WidgetTable, w: Int, h: Int, at: LocalDateTime, today: Int, of: Int) = WidgetArt(kit, t, of).moon(w, h, at, t.days[today]) }
class WeekWidget : PictureWidget() { override val h = 84; override fun picture(kit: WidgetKit, t: WidgetTable, w: Int, h: Int, at: LocalDateTime, today: Int, of: Int) = WidgetScenes(kit, t, of).week(w, h, today) }
class HolidayWidget : PictureWidget() { override val w = 166; override fun picture(kit: WidgetKit, t: WidgetTable, w: Int, h: Int, at: LocalDateTime, today: Int, of: Int) = WidgetArt(kit, t, of).holiday(w, h, today) }
class TimesWidget : PictureWidget() { override val h = 84; override fun picture(kit: WidgetKit, t: WidgetTable, w: Int, h: Int, at: LocalDateTime, today: Int, of: Int) = WidgetArt(kit, t, of).times(w, h, at, t.days[today]) }
class DatesWidget : PictureWidget() { override val w = 166; override fun picture(kit: WidgetKit, t: WidgetTable, w: Int, h: Int, at: LocalDateTime, today: Int, of: Int) = WidgetArt(kit, t, of).dates(w, h, at, t.days[today]) }
/** The month with today, the sun and what comes next under it. It draws as [MonthWidget] does, and starts out tall enough for all of it. */
class FullWidget : PictureWidget() { override val h = 500; override fun picture(kit: WidgetKit, t: WidgetTable, w: Int, h: Int, at: LocalDateTime, today: Int, of: Int) = WidgetScenes(kit, t, of).month(w, h, at, today) }
class DayWidget : PictureWidget() { override val w = 166; override fun picture(kit: WidgetKit, t: WidgetTable, w: Int, h: Int, at: LocalDateTime, today: Int, of: Int) = WidgetScenes(kit, t, of).today(w, h, at, today) }
class HijriWidget : PictureWidget() { override val w = 166; override fun picture(kit: WidgetKit, t: WidgetTable, w: Int, h: Int, at: LocalDateTime, today: Int, of: Int) = WidgetScenes(kit, t, of).hijri(w, h, at, today) }
