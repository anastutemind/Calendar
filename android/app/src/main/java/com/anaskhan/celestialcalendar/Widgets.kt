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
    private val worker = Executors.newSingleThreadExecutor()
    private val kinds = listOf(SkyWidget::class.java, MonthWidget::class.java, ComingWidget::class.java, MoonWidget::class.java, WeekWidget::class.java, HolidayWidget::class.java, TimesWidget::class.java, DatesWidget::class.java)
    private fun file(c: Context) = File(c.filesDir, "widgets.json")
    private fun ids(c: Context, m: AppWidgetManager, k: Class<out PictureWidget>) = m.getAppWidgetIds(ComponentName(c, k))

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
        val pi = PendingIntent.getBroadcast(c, 7, Intent(c, SkyWidget::class.java).setAction(TURN), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        // Not worth waking the phone for: it is done when the screen is next on.
        c.getSystemService(AlarmManager::class.java).set(AlarmManager.RTC, at, pi)
    }
}

abstract class PictureWidget : AppWidgetProvider() {
    /** Null when the table does not reach today any more. */
    protected abstract fun picture(c: Context, t: WidgetTable, w: Int, h: Int, at: LocalDateTime, today: Int): Bitmap

    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == Widgets.TURN) wait { Widgets.drawAll(context.applicationContext) } else super.onReceive(context, intent)
    }
    override fun onUpdate(context: Context, manager: AppWidgetManager, ids: IntArray) = wait { Widgets.drawAll(context.applicationContext) }
    override fun onAppWidgetOptionsChanged(context: Context, manager: AppWidgetManager, id: Int, options: Bundle) =
        wait { show(context.applicationContext, manager, intArrayOf(id), Widgets.Tables(context)) }

    override fun onDeleted(context: Context, ids: IntArray) = WidgetLooks(context, javaClass).forget(ids)
    override fun onRestored(context: Context, old: IntArray, new: IntArray) = WidgetLooks(context, javaClass).move(old, new)

    private fun wait(work: () -> Unit) { val p = goAsync(); Widgets.later({ p?.finish() }, work) }

    fun show(c: Context, m: AppWidgetManager, ids: IntArray, tables: Widgets.Tables) {
        val at = LocalDateTime.now(); val looks = WidgetLooks(c, javaClass)
        for (id in ids) runCatching {
            val o = m.getAppWidgetOptions(id); val w = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH).takeIf { it > 0 } ?: 320; val h = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT).takeIf { it > 0 } ?: 160
            val look = looks.of(id); val t = tables.of(look); val today = t?.at(at.toLocalDate())
            fun art(mode: WidgetLook.Mode) = Icon.createWithBitmap(tables.of(look!!.copy(mode = mode))!!.let { picture(c, it, w, h, at, today!!) })
            val v = if (t == null || today == null) RemoteViews(c.packageName, R.layout.widget_empty)
            else RemoteViews(c.packageName, R.layout.widget).apply {
                // The home screen is given both and turns with the phone by itself; before Android 12 it can only be given one.
                if (look?.mode == WidgetLook.Mode.PHONE && Build.VERSION.SDK_INT >= 31) setIcon(R.id.widget_art, "setImageIcon", art(WidgetLook.Mode.LIGHT), art(WidgetLook.Mode.DARK))
                else setImageViewBitmap(R.id.widget_art, picture(c, t, w, h, at, today))
                setContentDescription(R.id.widget_art, WidgetArt(c, t).words(at, today))
            }
            v.setOnClickPendingIntent(R.id.widget_art, PendingIntent.getActivity(c, 8, Intent(c, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE))
            m.updateAppWidget(id, v)
        }
    }
}

class SkyWidget : PictureWidget() { override fun picture(c: Context, t: WidgetTable, w: Int, h: Int, at: LocalDateTime, today: Int) = WidgetArt(c, t).sky(w, h, at, t.days[today], t.days.getOrNull(today + 1)) }
class MonthWidget : PictureWidget() { override fun picture(c: Context, t: WidgetTable, w: Int, h: Int, at: LocalDateTime, today: Int) = WidgetArt(c, t).month(w, h, today) }
class ComingWidget : PictureWidget() { override fun picture(c: Context, t: WidgetTable, w: Int, h: Int, at: LocalDateTime, today: Int) = WidgetArt(c, t).coming(w, h, at, today) }
class MoonWidget : PictureWidget() { override fun picture(c: Context, t: WidgetTable, w: Int, h: Int, at: LocalDateTime, today: Int) = WidgetArt(c, t).moon(w, h, at, t.days[today]) }
class WeekWidget : PictureWidget() { override fun picture(c: Context, t: WidgetTable, w: Int, h: Int, at: LocalDateTime, today: Int) = WidgetArt(c, t).week(w, h, today) }
class HolidayWidget : PictureWidget() { override fun picture(c: Context, t: WidgetTable, w: Int, h: Int, at: LocalDateTime, today: Int) = WidgetArt(c, t).holiday(w, h, today) }
class TimesWidget : PictureWidget() { override fun picture(c: Context, t: WidgetTable, w: Int, h: Int, at: LocalDateTime, today: Int) = WidgetArt(c, t).times(w, h, at, t.days[today]) }
class DatesWidget : PictureWidget() { override fun picture(c: Context, t: WidgetTable, w: Int, h: Int, at: LocalDateTime, today: Int) = WidgetArt(c, t).dates(w, h, at, t.days[today]) }
