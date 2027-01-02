package com.anaskhan.celestialcalendar

import android.Manifest.permission.READ_CALENDAR
import android.Manifest.permission.WRITE_CALENDAR
import android.content.ContentUris
import android.content.ContentValues
import android.content.Context
import android.content.pm.ApplicationInfo
import android.content.pm.PackageManager
import android.database.Cursor
import android.net.Uri
import android.provider.CalendarContract.Attendees
import android.provider.CalendarContract.Calendars
import android.provider.CalendarContract.Colors
import android.provider.CalendarContract.Events
import android.provider.CalendarContract.Instances
import org.json.JSONArray
import org.json.JSONObject
import java.time.Instant
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.LocalTime
import java.time.ZoneId
import java.time.ZoneOffset
import java.time.format.DateTimeFormatter

/**
 * The calendars of the Google accounts on this phone, read and written through Android. Google's own sync carries
 * what is written here to the account and brings back what changes there, so this app needs no network of its own.
 */
object PhoneCalendar {
    private const val GOOGLE = "com.google"
    private val STAMP = DateTimeFormatter.ofPattern("yyyyMMdd'T'HHmmss'Z'")

    fun allowed(c: Context) = listOf(READ_CALENDAR, WRITE_CALENDAR).all { c.checkSelfPermission(it) == PackageManager.PERMISSION_GRANTED }

    /** A test build also takes calendars that belong to no account, as a virtual phone has no Google account. */
    private fun accounts(c: Context) = if (c.applicationInfo.flags and ApplicationInfo.FLAG_DEBUGGABLE != 0) listOf(GOOGLE, "LOCAL") else listOf(GOOGLE)

    private fun <T> Cursor?.all(read: (Cursor) -> T): List<T> = this?.use { val out = ArrayList<T>(it.count); while (it.moveToNext()) out += read(it); out } ?: emptyList()
    private fun marks(n: Int) = List(n) { "?" }.joinToString(",")
    private fun hex(color: Int) = String.format("#%06x", color and 0xFFFFFF)

    /** Everything the page may ask for. What goes wrong is told as {"error": ...}, and nothing is half done. */
    fun answer(c: Context, what: String, o: JSONObject): JSONObject = try {
        if (!allowed(c)) JSONObject().put("error", "not allowed")
        else when (what) {
            "calendars" -> calendars(c)
            "read" -> read(c, o)
            "made" -> made(c, o)
            "add" -> add(c, o)
            "change" -> change(c, o)
            "remove" -> remove(c, o)
            else -> JSONObject().put("error", "unknown")
        }
    } catch (e: Exception) {
        JSONObject().put("error", e.message ?: e.javaClass.simpleName)
    }

    /* ---------- reading ---------- */

    private fun calendars(c: Context): JSONObject {
        val types = accounts(c)
        val list = c.contentResolver.query(
            Calendars.CONTENT_URI,
            arrayOf(Calendars._ID, Calendars.ACCOUNT_NAME, Calendars.CALENDAR_DISPLAY_NAME, Calendars.CALENDAR_COLOR, Calendars.CALENDAR_ACCESS_LEVEL, Calendars.VISIBLE, Calendars.OWNER_ACCOUNT),
            "${Calendars.ACCOUNT_TYPE} IN (${marks(types.size)}) AND ${Calendars.SYNC_EVENTS}=1", types.toTypedArray(), "${Calendars.ACCOUNT_NAME}, ${Calendars._ID}",
        ).all {
            JSONObject().put("id", it.getLong(0)).put("account", it.getString(1).orEmpty()).put("name", it.getString(2).orEmpty()).put("color", hex(it.getInt(3)))
                .put("write", it.getInt(4) >= Calendars.CAL_ACCESS_CONTRIBUTOR).put("visible", it.getInt(5) == 1).put("owner", it.getString(6).orEmpty())
        }
        val colors = c.contentResolver.query(
            Colors.CONTENT_URI, arrayOf(Colors.ACCOUNT_NAME, Colors.COLOR_KEY, Colors.COLOR),
            "${Colors.COLOR_TYPE}=${Colors.TYPE_EVENT} AND ${Colors.ACCOUNT_TYPE} IN (${marks(types.size)})", types.toTypedArray(), null,
        ).all { JSONObject().put("account", it.getString(0)).put("key", it.getString(1)).put("color", hex(it.getInt(2))) }
        return JSONObject().put("calendars", JSONArray(list)).put("colors", JSONArray(colors))
    }

    private val SEEN = arrayOf(
        Instances.EVENT_ID, Instances.BEGIN, Instances.END, Instances.ALL_DAY, Instances.TITLE, Instances.DESCRIPTION, Instances.EVENT_LOCATION, Instances.DISPLAY_COLOR,
        Instances.CALENDAR_ID, Instances.RRULE, Instances.RDATE, Events._SYNC_ID, Events.CUSTOM_APP_PACKAGE, Events.CUSTOM_APP_URI, Instances.HAS_ALARM, Instances.SELF_ATTENDEE_STATUS, Events.ORIGINAL_ID,
    )

    /** Every occurrence between two moments in the chosen calendars, except what was declined. */
    private fun read(c: Context, o: JSONObject): JSONObject {
        val ids = o.getJSONArray("calendars").let { a -> List(a.length()) { a.getLong(it) } }
        if (ids.isEmpty()) return JSONObject().put("events", JSONArray())
        val uri = Instances.CONTENT_URI.buildUpon().also { ContentUris.appendId(it, o.getLong("from")); ContentUris.appendId(it, o.getLong("to")) }.build()
        val guests = HashMap<Long, Int>()
        c.contentResolver.query(Attendees.CONTENT_URI, arrayOf(Attendees.EVENT_ID), null, null, null).all { guests.merge(it.getLong(0), 1, Int::plus) }
        val list = c.contentResolver.query(uri, SEEN, "${Instances.CALENDAR_ID} IN (${ids.joinToString(",")})", null, "${Instances.BEGIN}, ${Instances.EVENT_ID}").all {
            if (it.getInt(15) == Attendees.ATTENDEE_STATUS_DECLINED) return@all null
            JSONObject().put("event", it.getLong(0)).put("begin", it.getLong(1)).put("end", it.getLong(2)).put("allDay", it.getInt(3) == 1).put("title", it.getString(4).orEmpty())
                .put("color", hex(it.getInt(7))).put("calendar", it.getLong(8)).apply {
                    fun say(key: String, text: String?) { if (!text.isNullOrBlank()) put(key, text) }
                    say("note", it.getString(5)); say("where", it.getString(6)); say("rule", it.getString(9)); say("dates", it.getString(10)); say("sync", it.getString(11))
                    if (it.getString(12) == c.packageName) say("mine", it.getString(13)?.removePrefix(MINE))
                    if (it.getInt(14) == 1) put("alerted", true)
                    if ((guests[it.getLong(0)] ?: 0) > 1) put("guests", true)
                    if (!it.isNull(16)) put("changed", true)
                }
        }.filterNotNull()
        return JSONObject().put("events", JSONArray(list))
    }

    /** What this app once put into Google, whole events and not their occurrences, wherever they are in time. */
    private fun made(c: Context, o: JSONObject): JSONObject {
        val ids = o.optJSONArray("events")?.let { a -> List(a.length()) { a.getLong(it) } }.orEmpty()
        val also = if (ids.isEmpty()) "" else " OR ${Events._ID} IN (${ids.joinToString(",")})"
        val list = c.contentResolver.query(
            Events.CONTENT_URI, arrayOf(Events._ID, Events.TITLE, Events.DESCRIPTION, Events.DTSTART, Events.ALL_DAY, Events.RRULE, Events.RDATE, Events.CUSTOM_APP_URI, Events.CUSTOM_APP_PACKAGE, Events.CALENDAR_ID),
            "(${Events.CUSTOM_APP_PACKAGE}=?$also) AND ${Events.DELETED}=0 AND ${Events.ORIGINAL_ID} IS NULL", arrayOf(c.packageName), null,
        ).all {
            JSONObject().put("event", it.getLong(0)).put("title", it.getString(1).orEmpty()).put("note", it.getString(2).orEmpty()).put("begin", it.getLong(3)).put("allDay", it.getInt(4) == 1)
                .put("rule", it.getString(5).orEmpty()).put("dates", it.getString(6).orEmpty()).put("mine", if (it.getString(8) == c.packageName) it.getString(7).orEmpty().removePrefix(MINE) else "").put("calendar", it.getLong(9))
        }
        return JSONObject().put("events", JSONArray(list))
    }

    /* ---------- writing ---------- */

    private const val MINE = "celestialcalendar://event/"
    private const val HOUR = 3_600_000L
    private const val DAY = 24 * HOUR

    /** All-day events begin at midnight in UTC, whatever the phone's own zone: that is how calendars keep them. */
    private fun moment(date: String, time: String?): Long = LocalDate.parse(date).let { d ->
        if (time.isNullOrEmpty()) d.atStartOfDay().toInstant(ZoneOffset.UTC).toEpochMilli() else LocalDateTime.of(d, LocalTime.parse(time)).atZone(ZoneId.systemDefault()).toInstant().toEpochMilli()
    }
    private fun stamp(ms: Long) = STAMP.format(Instant.ofEpochMilli(ms).atZone(ZoneOffset.UTC))
    private fun stamps(dates: JSONArray, time: String?) = List(dates.length()) { stamp(moment(dates.getString(it), time)) }.joinToString(",")
    private fun length(ms: Long) = if (ms % DAY == 0L && ms > 0) "P${ms / DAY}D" else "P${ms / 1000}S"
    /** "P1D", "P3600S", "PT1H30M", "P1W" in milliseconds. */
    fun lengthOf(text: String?): Long? = text?.let { Regex("(\\d+)([WDHMS])").findAll(it).sumOf { m -> m.groupValues[1].toLong() * mapOf("W" to 7 * DAY, "D" to DAY, "H" to HOUR, "M" to 60_000L, "S" to 1000L)[m.groupValues[2]]!! } }?.takeIf { it > 0 }
    private fun JSONObject.text(key: String) = if (isNull(key)) null else getString(key)

    /** When it is, in the columns that Android wants: an event that repeats has a length, any other an end. */
    private fun ContentValues.whenever(begin: Long, ms: Long, allDay: Boolean, rule: String?, dates: String?) {
        val again = !rule.isNullOrEmpty() || !dates.isNullOrEmpty()
        put(Events.DTSTART, begin); put(Events.ALL_DAY, if (allDay) 1 else 0); put(Events.EVENT_TIMEZONE, if (allDay) "UTC" else ZoneId.systemDefault().id)
        if (again) { put(Events.DURATION, length(ms)); putNull(Events.DTEND) } else { put(Events.DTEND, begin + ms); putNull(Events.DURATION) }
        if (rule.isNullOrEmpty()) putNull(Events.RRULE) else put(Events.RRULE, rule)
        if (dates.isNullOrEmpty()) putNull(Events.RDATE) else put(Events.RDATE, dates)
    }

    private fun add(c: Context, o: JSONObject): JSONObject {
        val time = o.text("time"); val allDay = time.isNullOrEmpty()
        val v = ContentValues().apply {
            put(Events.CALENDAR_ID, o.getLong("calendar")); put(Events.TITLE, o.getString("title")); put(Events.DESCRIPTION, o.text("note").orEmpty())
            whenever(moment(o.getString("date"), time), if (allDay) DAY else HOUR, allDay, o.text("rule"), o.optJSONArray("dates")?.let { stamps(it, time) })
            o.text("colorKey")?.let { put(Events.EVENT_COLOR_KEY, it) }
            put(Events.HAS_ALARM, 0); put(Events.CUSTOM_APP_PACKAGE, c.packageName); put(Events.CUSTOM_APP_URI, MINE + o.getString("mine"))
        }
        val id = c.contentResolver.insert(Events.CONTENT_URI, v)?.let(ContentUris::parseId) ?: return JSONObject().put("error", "not added")
        return JSONObject().put("event", id)
    }

    private class Whole(val begin: Long, val ms: Long, val allDay: Boolean, val rule: String?, val dates: String?, val calendar: Long, val without: String?, known: String?) {
        /**
         * Android sets one occurrence of a rule apart only once the event has been to Google and has a name there.
         * Before that, and out of a list of dates, the occurrence is taken out and a changed one put beside it.
         */
        val apart = !rule.isNullOrEmpty() && known != null
    }
    private fun whole(c: Context, id: Long): Whole? = c.contentResolver.query(
        ContentUris.withAppendedId(Events.CONTENT_URI, id), arrayOf(Events.DTSTART, Events.DTEND, Events.DURATION, Events.ALL_DAY, Events.RRULE, Events.RDATE, Events.CALENDAR_ID, Events.EXDATE, Events._SYNC_ID), "${Events.DELETED}=0", null, null,
    ).all { val b = it.getLong(0); val day = it.getInt(3) == 1; Whole(b, lengthOf(it.getString(2)) ?: (it.getLong(1) - b).takeIf { n -> n > 0 } ?: if (day) DAY else 0, day, it.getString(4), it.getString(5), it.getLong(6), it.getString(7), it.getString(8)) }.firstOrNull()

    /**
     * Changes an event. Only what is named is touched, so that nothing of Google's that this app does not know gets lost.
     * "one" changes a single occurrence and leaves the others, as Google Calendar does.
     */
    private fun change(c: Context, o: JSONObject): JSONObject {
        val id = o.getLong("event"); val was = whole(c, id) ?: return JSONObject().put("error", "gone")
        val again = !was.rule.isNullOrEmpty() || !was.dates.isNullOrEmpty(); val one = again && o.optString("only") == "one"
        val v = ContentValues().apply {
            if (o.has("title")) put(Events.TITLE, o.getString("title"))
            if (o.has("note")) put(Events.DESCRIPTION, o.getString("note"))
            if (o.has("colorKey")) if (o.isNull("colorKey")) { putNull(Events.EVENT_COLOR_KEY); putNull(Events.EVENT_COLOR) } else put(Events.EVENT_COLOR_KEY, o.getString("colorKey"))
        }
        if (one) return changeOne(c, o, id, was, v)
        if (o.has("date") || o.has("rule") || o.has("dates")) {
            val time = o.text("time"); val allDay = time.isNullOrEmpty(); val ms = if (allDay == was.allDay) was.ms else if (allDay) DAY else HOUR
            val dates = o.optJSONArray("dates")?.let { stamps(it, time) }
            // A rule of Google's own making stays as it is.
            // One that repeats is moved by as many days as the occurrence that was changed, so that its first day stays the first.
            val day = if (o.has("shift")) java.time.Instant.ofEpochMilli(was.begin).atZone(if (was.allDay) ZoneOffset.UTC else ZoneId.systemDefault()).toLocalDate().plusDays(o.getLong("shift")).toString() else o.getString("date")
            // The dates that were taken out move along with the others.
            if (!was.without.isNullOrBlank()) { val by = moment(day, time) - was.begin; runCatching { was.without.split(",").joinToString(",") { stamp(LocalDateTime.parse(it.trim(), STAMP).toInstant(ZoneOffset.UTC).toEpochMilli() + by) } }.onSuccess { v.put(Events.EXDATE, it) } }
            v.whenever(moment(day, time), ms, allDay, if (o.has("rule")) o.text("rule") else if (dates != null) null else was.rule, dates ?: if (o.has("rule")) null else was.dates)
        }
        if (v.size() > 0 && c.contentResolver.update(ContentUris.withAppendedId(Events.CONTENT_URI, id), v, null, null) < 1) return JSONObject().put("error", "not changed")
        return JSONObject().put("event", id)
    }

    private fun changeOne(c: Context, o: JSONObject, id: Long, was: Whole, v: ContentValues): JSONObject {
        val begin = o.getLong("begin"); val time = o.text("time"); val allDay = time.isNullOrEmpty(); val ms = if (allDay == was.allDay) was.ms else if (allDay) DAY else HOUR
        val at = moment(o.getString("date"), time)
        if (!was.apart) {
            v.put(Events.CALENDAR_ID, was.calendar); v.whenever(at, ms, allDay, null, null); v.put(Events.HAS_ALARM, 0)
            if (!v.containsKey(Events.TITLE)) v.put(Events.TITLE, o.getString("named")); if (!v.containsKey(Events.DESCRIPTION)) v.put(Events.DESCRIPTION, o.text("noted").orEmpty())
            val made = c.contentResolver.insert(Events.CONTENT_URI, v)?.let(ContentUris::parseId) ?: return JSONObject().put("error", "not added")
            drop(c, id, was, begin); return JSONObject().put("event", made)
        }
        v.put(Events.ORIGINAL_INSTANCE_TIME, begin); v.put(Events.DTSTART, at); v.put(Events.DURATION, length(ms)); v.put(Events.ALL_DAY, if (allDay) 1 else 0); v.put(Events.EVENT_TIMEZONE, if (allDay) "UTC" else ZoneId.systemDefault().id)
        val made = c.contentResolver.insert(ContentUris.withAppendedId(Events.CONTENT_EXCEPTION_URI, id), v)?.let(ContentUris::parseId) ?: return JSONObject().put("error", "not changed")
        return JSONObject().put("event", made)
    }

    /** Takes one date out of an event: of a list by leaving it away, of a rule by naming it. The last one of a list takes the event with it. */
    private fun drop(c: Context, id: Long, was: Whole, begin: Long) {
        if (!was.rule.isNullOrEmpty()) {
            val out = listOfNotNull(was.without?.takeIf { it.isNotBlank() }, stamp(begin)).joinToString(",")
            // Android lays the dates out again only if it is told when the event is.
            c.contentResolver.update(ContentUris.withAppendedId(Events.CONTENT_URI, id), ContentValues().apply { whenever(was.begin, was.ms, was.allDay, was.rule, was.dates); put(Events.EXDATE, out) }, null, null); return
        }
        val uri = ContentUris.withAppendedId(Events.CONTENT_URI, id); val left = was.dates!!.split(",").map { it.trim() }.filter { it.isNotEmpty() && it != stamp(begin) }
        if (left.isEmpty()) { c.contentResolver.delete(uri, null, null); return }
        val first = LocalDateTime.parse(left.min(), STAMP).toInstant(ZoneOffset.UTC).toEpochMilli()
        c.contentResolver.update(uri, ContentValues().apply { whenever(first, was.ms, was.allDay, null, left.joinToString(",")) }, null, null)
    }

    private fun remove(c: Context, o: JSONObject): JSONObject {
        val id = o.getLong("event"); val was = whole(c, id) ?: return JSONObject().put("event", id)
        if (o.optString("only") == "one" && was.apart) {
            val v = ContentValues().apply { put(Events.ORIGINAL_INSTANCE_TIME, o.getLong("begin")); put(Events.STATUS, Events.STATUS_CANCELED) }
            c.contentResolver.insert(ContentUris.withAppendedId(Events.CONTENT_EXCEPTION_URI, id), v) ?: return JSONObject().put("error", "not removed")
        } else if (o.optString("only") == "one" && !(was.rule.isNullOrEmpty() && was.dates.isNullOrEmpty())) drop(c, id, was, o.getLong("begin"))
        else if (c.contentResolver.delete(ContentUris.withAppendedId(Events.CONTENT_URI, id), null, null) < 1) return JSONObject().put("error", "not removed")
        return JSONObject().put("event", id)
    }

    /* ---------- while the app is closed ---------- */

    /** The occurrence an alert was set for, or where its event has moved to. Null when it is gone. */
    fun standing(c: Context, event: Long, begin: Long): Long? {
        if (!allowed(c)) return begin
        fun at(from: Long, to: Long) = c.contentResolver.query(
            Instances.CONTENT_URI.buildUpon().also { ContentUris.appendId(it, from); ContentUris.appendId(it, to) }.build(), arrayOf(Instances.BEGIN), "${Instances.EVENT_ID}=$event", null, Instances.BEGIN,
        ).all { it.getLong(0) }
        if (begin in at(begin - DAY, begin + DAY)) return begin
        val was = whole(c, event) ?: return null
        return if (was.rule.isNullOrEmpty() && was.dates.isNullOrEmpty()) was.begin else null
    }

    fun occurrences(c: Context, calendars: List<Long>, from: Long, to: Long): List<JSONObject> =
        read(c, JSONObject().put("calendars", JSONArray(calendars)).put("from", from).put("to", to)).getJSONArray("events").let { a -> List(a.length()) { a.getJSONObject(it) } }

    fun uri(event: Long): Uri = ContentUris.withAppendedId(Events.CONTENT_URI, event)
}
