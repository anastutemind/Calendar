package com.anaskhan.celestialcalendar

import android.app.AlarmManager
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.media.AudioAttributes
import android.net.Uri
import android.os.Build
import org.json.JSONArray
import org.json.JSONObject
import java.time.LocalDateTime
import java.time.ZoneId

/**
 * Alerts for the user's own events. The page works out when each is due and hands over the list;
 * here it is kept, and only the next moment is ever armed. Whatever has come due since the last
 * look is then shown together, so two events at the same minute, or a phone that was off, lose nothing.
 */
object Alerts {
    private const val FILE = "alerts"
    private const val LIST = "list"
    private const val SEEN = "seen"
    private const val DAY = 86_400_000L
    private const val SNOOZE_MS = 10 * 60_000L
    private const val QUIET = "events"
    private const val LOUD = "event-alarms"
    const val RING_MS = 5 * 60_000L
    const val ALERT = "alert"
    const val DATE = "date"
    const val DUE = "com.anaskhan.celestialcalendar.DUE"
    const val SHOW = "com.anaskhan.celestialcalendar.SHOW"
    const val STOP = "com.anaskhan.celestialcalendar.STOP"
    const val SNOOZE = "com.anaskhan.celestialcalendar.SNOOZE"

    private const val FLAGS = PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE

    private fun prefs(c: Context) = c.getSharedPreferences(FILE, Context.MODE_PRIVATE)
    private fun manager(c: Context) = c.getSystemService(NotificationManager::class.java)

    /** Times are kept as the clock on the wall reads, so an event at nine stays at nine in another time zone. */
    private fun millis(a: JSONObject) = LocalDateTime.parse(a.getString("at")).atZone(ZoneId.systemDefault()).toInstant().toEpochMilli()

    private fun list(c: Context): List<JSONObject> = runCatching {
        JSONArray(prefs(c).getString(LIST, "[]")).let { all -> List(all.length()) { all.getJSONObject(it) } }
    }.getOrDefault(emptyList())

    @Synchronized
    fun replace(c: Context, json: String) {
        showDue(c)
        prefs(c).edit().putString(LIST, json).apply()
        arm(c)
    }

    /** Shows everything that has come due since the last time, then arms the next. */
    @Synchronized
    fun showDue(c: Context) {
        val now = System.currentTimeMillis()
        val seen = prefs(c).getLong(SEEN, now)
        prefs(c).edit().putLong(SEEN, now).commit()
        // After a day an alert has missed its point, and a clock set back must not repeat old ones.
        if (seen <= now) list(c).filter { millis(it) in (maxOf(seen, now - DAY) + 1)..now && stillThere(c, it) }.forEach { post(c, it, late = now - millis(it) > 10 * 60_000L) }
        arm(c)
    }

    /** An event of Google's can have been deleted or moved there since. */
    private fun stillThere(c: Context, a: JSONObject): Boolean {
        val g = a.optJSONObject("google") ?: return true
        return runCatching { PhoneCalendar.standing(c, g.getLong("event"), g.getLong("begin")) == g.getLong("begin") }.getOrDefault(true)
    }

    /** Alerts of events that were moved in Google Calendar move with them, and those of deleted ones go. */
    @Synchronized
    fun follow(c: Context) {
        val all = list(c); if (all.none { it.has("google") }) return
        val now = System.currentTimeMillis(); val zone = ZoneId.systemDefault()
        val next = all.mapNotNull { a ->
            val g = a.optJSONObject("google") ?: return@mapNotNull a
            if (millis(a) <= now) return@mapNotNull a
            val begin = g.getLong("begin"); val at = runCatching { PhoneCalendar.standing(c, g.getLong("event"), begin) }.getOrDefault(begin) ?: return@mapNotNull null
            if (at == begin) return@mapNotNull a
            // All-day events are kept in UTC, and both of their days turn at the same hour.
            val due = LocalDateTime.parse(a.getString("at")).plus(java.time.Duration.ofMillis(at - begin)); val from = if (g.optBoolean("allDay")) java.time.ZoneOffset.UTC else zone
            val start = java.time.Instant.ofEpochMilli(at).atZone(from).toLocalDateTime()
            JSONObject(a.toString()).put("at", due.toString().take(16)).put("date", start.toLocalDate().toString()).put("text", wording(start, due, g.optBoolean("allDay"), g.optBoolean("counted"))).put("google", JSONObject(g.toString()).put("begin", at))
        }.sortedBy { it.getString("at") }
        prefs(c).edit().putString(LIST, JSONArray(next).toString()).apply(); arm(c)
    }

    /** "Tomorrow at 7:00 PM", the same words the page gives it. [counted]: the dates are another calendar's, which only the page can write, so the days to it are counted. */
    fun wording(start: LocalDateTime, due: LocalDateTime, allDay: Boolean, counted: Boolean = false): String {
        val n = java.time.temporal.ChronoUnit.DAYS.between(due.toLocalDate(), start.toLocalDate()); val en = java.util.Locale.US
        val day = when (n) { 0L -> "Today"; 1L -> "Tomorrow"; else -> if (counted) "In $n days" else start.format(java.time.format.DateTimeFormatter.ofPattern("EEEE, MMMM d", en)) }
        if (allDay) return if (n > 1 && !counted) "$day, in $n days" else day
        val time = start.format(java.time.format.DateTimeFormatter.ofPattern("h:mm a", en)); val left = java.time.temporal.ChronoUnit.MINUTES.between(due, start)
        return when { left == 0L -> "Now, $time"; left in 1..59 -> "In $left minutes, at $time"; left == 60L -> "In 1 hour, at $time"; else -> "$day at $time" }
    }

    private fun arm(c: Context) {
        val now = System.currentTimeMillis()
        val pi = PendingIntent.getBroadcast(c, 1, Intent(c, AlertReceiver::class.java).setAction(DUE), FLAGS)
        val next = list(c).filter { millis(it) > now }.minByOrNull(::millis)
        if (next == null) c.getSystemService(AlarmManager::class.java).cancel(pi) else wake(c, millis(next), pi, next.optBoolean("ring"))
    }

    fun exact(c: Context) = Build.VERSION.SDK_INT < Build.VERSION_CODES.S || c.getSystemService(AlarmManager::class.java).canScheduleExactAlarms()

    private fun wake(c: Context, at: Long, pi: PendingIntent, ring: Boolean) {
        val am = c.getSystemService(AlarmManager::class.java)
        runCatching {
            when {
                !exact(c) -> am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi)
                // A true alarm: never delayed or batched, and shown beside the clock.
                ring -> am.setAlarmClock(AlarmManager.AlarmClockInfo(at, open(c, null)), pi)
                else -> am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi)
            }
        }
    }

    private fun idOf(a: JSONObject) = 1000 + (a.getString("id").hashCode() and 0xFFFFFF)

    private fun open(c: Context, date: String?): PendingIntent = PendingIntent.getActivity(
        c, date?.hashCode() ?: 0,
        Intent(c, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP).putExtra(DATE, date), FLAGS,
    )

    fun act(c: Context, action: String, a: JSONObject): PendingIntent = PendingIntent.getBroadcast(
        c, idOf(a), Intent(c, AlertReceiver::class.java).setAction(action).putExtra(ALERT, a.toString()), FLAGS,
    )

    /** One alert shortly from now: a snooze, or a try-out. */
    fun later(c: Context, a: JSONObject, ms: Long = SNOOZE_MS) =
        wake(c, System.currentTimeMillis() + ms, act(c, SHOW, a), a.optBoolean("ring"))

    fun stop(c: Context, a: JSONObject) = manager(c).cancel(idOf(a))

    private fun channels(c: Context) {
        manager(c).createNotificationChannel(NotificationChannel(QUIET, "Event reminders", NotificationManager.IMPORTANCE_HIGH).apply {
            description = "A notification before or at your events"
            enableVibration(true)
        })
        manager(c).createNotificationChannel(NotificationChannel(LOUD, "Event alarms", NotificationManager.IMPORTANCE_HIGH).apply {
            description = "Events that ring until you stop them"
            enableVibration(true)
            vibrationPattern = longArrayOf(0, 600, 500, 600, 1200)
            lockscreenVisibility = Notification.VISIBILITY_PUBLIC
            setSound(
                Uri.parse("android.resource://${c.packageName}/raw/event_chime"),
                AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build(),
            )
        })
    }

    fun post(c: Context, a: JSONObject, late: Boolean = false) {
        channels(c)
        // An alarm that was missed while the phone was off is told quietly, not rung hours later.
        val ring = a.optBoolean("ring") && !late
        val full = PendingIntent.getActivity(c, idOf(a), AlarmActivity.intent(c, a), FLAGS)
        val n = Notification.Builder(c, if (ring) LOUD else QUIET)
            .setSmallIcon(R.drawable.ic_stat_event)
            .setColor(0xFF17589A.toInt())
            .setContentTitle(a.getString("title"))
            .setContentText(a.optString("text"))
            .setStyle(Notification.BigTextStyle().bigText(listOf(a.optString("text"), a.optString("note")).filter { it.isNotEmpty() }.joinToString("\n")))
            .setCategory(if (ring) Notification.CATEGORY_ALARM else Notification.CATEGORY_EVENT)
            .setVisibility(Notification.VISIBILITY_PUBLIC)
            .setAutoCancel(!ring)
            .setContentIntent(if (ring) full else open(c, a.optString("date")))
            .apply {
                if (ring) {
                    setFullScreenIntent(full, true)
                    setOngoing(true)
                    setTimeoutAfter(RING_MS)
                    setDeleteIntent(act(c, STOP, a))
                    addAction(Notification.Action.Builder(null, "Stop", act(c, STOP, a)).build())
                }
                addAction(Notification.Action.Builder(null, "Remind in 10 minutes", act(c, SNOOZE, a)).build())
            }
            .build()
        if (ring) n.flags = n.flags or Notification.FLAG_INSISTENT
        runCatching { manager(c).notify(idOf(a), n) }
    }

    fun allowed(c: Context) = manager(c).areNotificationsEnabled()

    /** From Android 14 the user decides whether an app may cover the lock screen. */
    fun canFill(c: Context) = Build.VERSION.SDK_INT < Build.VERSION_CODES.UPSIDE_DOWN_CAKE || manager(c).canUseFullScreenIntent()
}

class AlertReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        val alert = intent.getStringExtra(Alerts.ALERT)?.let { runCatching { JSONObject(it) }.getOrNull() }
        when (intent.action) {
            Alerts.SHOW -> alert?.let { Alerts.post(context, it) }
            Alerts.STOP -> alert?.let { Alerts.stop(context, it); AlarmActivity.close(it) }
            Alerts.SNOOZE -> alert?.let { Alerts.stop(context, it); AlarmActivity.close(it); Alerts.later(context, it) }
            // The next alert is due, or a restart, an update or a changed clock dropped or moved it.
            Alerts.DUE, Intent.ACTION_BOOT_COMPLETED, Intent.ACTION_MY_PACKAGE_REPLACED, Intent.ACTION_TIME_CHANGED, Intent.ACTION_TIMEZONE_CHANGED,
            AlarmManager.ACTION_SCHEDULE_EXACT_ALARM_PERMISSION_STATE_CHANGED -> {
                Alerts.showDue(context); CalendarWatch.start(context)
                // The widgets show today too, so they follow a changed clock, a new time zone or a restart at once.
                if (intent.action != Alerts.DUE) { val wait = goAsync(); val app = context.applicationContext; Widgets.later({ wait?.finish() }) { Widgets.drawAll(app) } }
            }
        }
    }
}
