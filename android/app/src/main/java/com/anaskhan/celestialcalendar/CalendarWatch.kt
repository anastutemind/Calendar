package com.anaskhan.celestialcalendar

import android.app.job.JobInfo
import android.app.job.JobParameters
import android.app.job.JobScheduler
import android.app.job.JobService
import android.content.ComponentName
import android.content.Context
import android.provider.CalendarContract
import org.json.JSONArray
import org.json.JSONObject
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import java.time.ZoneOffset

/**
 * Google Calendar can change while this app is closed. Android wakes it a moment after that, and the alerts and the
 * widgets follow. Nothing runs in between, and nothing at all unless the sync is on.
 */
class CalendarWatch : JobService() {
    override fun onStartJob(job: JobParameters): Boolean {
        val c = applicationContext
        Widgets.later({ start(c, again = true); jobFinished(job, false) }) { runCatching { Alerts.follow(c) }; runCatching { widgets(c) } }
        return true
    }
    override fun onStopJob(job: JobParameters) = true

    companion object {
        private const val FILE = "google"
        private const val JOB = 21
        private fun prefs(c: Context) = c.getSharedPreferences(FILE, Context.MODE_PRIVATE)
        private fun chosen(c: Context): JSONArray = runCatching { JSONObject(prefs(c).getString("watch", "{}")!!).optJSONArray("calendars") }.getOrNull() ?: JSONArray()

        /** {"calendars": [{"id", "color"}]}: the calendars on show, each with its colour as the app shows it. None when the sync is off. */
        fun keep(c: Context, json: String) { prefs(c).edit().putString("watch", json).apply(); start(c, again = true) }

        fun start(c: Context, again: Boolean = false) {
            val jobs = c.getSystemService(JobScheduler::class.java)
            if (chosen(c).length() == 0 || !PhoneCalendar.allowed(c)) { jobs.cancel(JOB); return }
            if (!again && jobs.getPendingJob(JOB) != null) return
            jobs.schedule(
                JobInfo.Builder(JOB, ComponentName(c, CalendarWatch::class.java))
                    .addTriggerContentUri(JobInfo.TriggerContentUri(CalendarContract.CONTENT_URI, JobInfo.TriggerContentUri.FLAG_NOTIFY_FOR_DESCENDANTS))
                    .setTriggerContentUpdateDelay(5_000).setTriggerContentMaxDelay(60_000).build(),
            )
        }

        /** Puts the events as they stand now into the table that the page made, and leaves everything else in it alone. */
        private fun widgets(c: Context) {
            val calendars = chosen(c).let { a -> List(a.length()) { a.getJSONObject(it) } }.associate { it.getLong("id") to it.optString("color") }
            if (calendars.isEmpty()) return
            val table = Widgets.raw(c) ?: return; val days = table.getJSONArray("days"); if (days.length() == 0) return
            val zone = ZoneId.systemDefault(); val first = LocalDate.parse(days.getJSONObject(0).getString("date")); val end = first.plusDays(days.length().toLong())
            val seen = PhoneCalendar.occurrences(c, calendars.keys.toList(), first.atStartOfDay(zone).toInstant().toEpochMilli(), end.atStartOfDay(zone).toInstant().toEpochMilli())
            merge(days, seen, calendars, zone); Widgets.write(c, table.toString()); Widgets.drawAll(c)
        }

        /** Apart from the phone, so that it can be tested. */
        fun merge(days: JSONArray, seen: List<JSONObject>, colors: Map<Long, String>, zone: ZoneId) {
            val known = HashMap<Long, JSONObject>(); val byDay = HashMap<String, MutableList<JSONObject>>()
            for (i in 0 until days.length()) days.getJSONObject(i).getJSONArray("events").let { e -> for (k in 0 until e.length()) e.getJSONObject(k).let { if (it.has("google")) known.putIfAbsent(it.getLong("google"), it) } }
            for (s in seen) {
                val day = s.getBoolean("allDay"); val from = if (day) ZoneOffset.UTC else zone; val id = s.getLong("event"); val old = known[id]
                val start = Instant.ofEpochMilli(s.getLong("begin")).atZone(from).toLocalDateTime(); val last = Instant.ofEpochMilli(maxOf(s.getLong("begin"), s.getLong("end") - 1)).atZone(from).toLocalDate()
                val (icon, title) = named(s.getString("title"))
                var d = start.toLocalDate(); var n = 0
                while (!d.isAfter(last) && n < 62) {
                    byDay.getOrPut(d.toString()) { mutableListOf() } += JSONObject().put("title", title).put("at", if (day || n > 0) -1 else start.hour * 60 + start.minute)
                        .put("color", old?.optString("color") ?: colors[s.getLong("calendar")].orEmpty()).put("holiday", old?.optBoolean("holiday") ?: false).put("mine", true).put("icon", icon).put("google", id)
                    d = d.plusDays(1); n++
                }
            }
            for (i in 0 until days.length()) {
                val d = days.getJSONObject(i); val old = d.getJSONArray("events").let { e -> List(e.length()) { e.getJSONObject(it) } }; val now = byDay[d.getString("date")].orEmpty()
                if (now.isEmpty() && old.none { it.has("google") }) continue
                val (mine, others) = old.filterNot { it.has("google") }.partition { it.optBoolean("mine") }
                d.put("events", JSONArray((mine + now).sortedBy { it.getInt("at") } + others))
            }
        }

        /** An emoji in front of a name is the event's picture, here as on the page. */
        fun named(title: String): Pair<String, String> {
            val m = Regex("^((?:[\\x{1F1E6}-\\x{1F1FF}]{2}|[\\x{1F300}-\\x{1FAFF}\\x{2600}-\\x{27BF}\\x{2B00}-\\x{2BFF}])[\\x{FE0F}\\x{1F3FB}-\\x{1F3FF}]?(?:\\x{200D}[\\x{1F300}-\\x{1FAFF}\\x{2600}-\\x{27BF}]\\x{FE0F}?)*)\\s+(\\S.*)$").find(title) ?: return "" to title
            return m.groupValues[1] to m.groupValues[2]
        }
    }
}
