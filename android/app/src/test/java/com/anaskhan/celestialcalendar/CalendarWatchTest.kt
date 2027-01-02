package com.anaskhan.celestialcalendar

import org.json.JSONArray
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.ZoneId
import java.time.ZoneOffset

/** What happens to the widgets and the words of an alert while the app is closed and Google Calendar changes. */
@RunWith(RobolectricTestRunner::class)
@Config(sdk = [34])
class CalendarWatchTest {
    private val zone = ZoneId.of("Asia/Kolkata")
    private fun day(date: String, vararg events: JSONObject) = JSONObject().put("date", date).put("events", JSONArray(events.toList()))
    private fun own(title: String, at: Int = -1, mine: Boolean = true) = JSONObject().put("title", title).put("at", at).put("mine", mine)
    private fun google(id: Long, title: String, at: Int) = own(title, at).put("google", id).put("color", "#123456")
    private fun seen(id: Long, title: String, from: String, hours: Long) = LocalDateTime.parse(from).atZone(zone).toInstant().toEpochMilli().let { JSONObject().put("event", id).put("title", title).put("begin", it).put("end", it + hours * 3_600_000).put("allDay", false).put("calendar", 1L) }
    private fun allDay(id: Long, title: String, from: String, days: Long) = LocalDate.parse(from).atStartOfDay(ZoneOffset.UTC).toInstant().toEpochMilli().let { JSONObject().put("event", id).put("title", title).put("begin", it).put("end", it + days * 86_400_000).put("allDay", true).put("calendar", 1L) }
    private fun JSONArray.names(i: Int) = getJSONObject(i).getJSONArray("events").let { e -> List(e.length()) { e.getJSONObject(it).getString("title") } }

    @Test fun `an event moved in Google moves in the widgets, and the rest stays`() {
        val days = JSONArray(listOf(day("2027-01-04", own("Dentist", 600), google(7, "Review", 660), own("Public day", mine = false)), day("2027-01-05")))
        CalendarWatch.merge(days, listOf(seen(7, "Review", "2027-01-05T09:30", 1)), mapOf(1L to "#2b6fb3"), zone)
        assertEquals(listOf("Dentist", "Public day"), days.names(0)); assertEquals(listOf("Review"), days.names(1))
        val e = days.getJSONObject(1).getJSONArray("events").getJSONObject(0); assertEquals(570, e.getInt("at")); assertEquals("#123456", e.getString("color"))
    }

    @Test fun `several days, an emoji and a deleted event`() {
        val days = JSONArray(listOf(day("2027-01-22", google(3, "Gone", 60)), day("2027-01-23"), day("2027-01-24")))
        CalendarWatch.merge(days, listOf(allDay(8, "🎈 Goa trip", "2027-01-22", 2)), mapOf(1L to "#2b6fb3"), zone)
        assertEquals(listOf("Goa trip"), days.names(0)); assertEquals(listOf("Goa trip"), days.names(1)); assertEquals(emptyList<String>(), days.names(2))
        assertEquals("🎈", days.getJSONObject(0).getJSONArray("events").getJSONObject(0).getString("icon"))
    }

    @Test fun `names with and without a picture`() {
        assertEquals("🎂" to "Dad", CalendarWatch.named("🎂 Dad")); assertEquals("❤️" to "Us", CalendarWatch.named("❤️ Us")); assertEquals("👨‍👩‍👧" to "Family", CalendarWatch.named("👨‍👩‍👧 Family"))
        assertEquals("" to "2 pizzas", CalendarWatch.named("2 pizzas")); assertEquals("" to "Lunch", CalendarWatch.named("Lunch"))
    }

    @Test fun `an alert that moved says when in the words of the page`() {
        val t = { s: String -> LocalDateTime.parse(s) }
        assertEquals("In 1 hour, at 3:00 PM", Alerts.wording(t("2027-01-04T15:00"), t("2027-01-04T14:00"), false)); assertEquals("Tomorrow at 3:00 PM", Alerts.wording(t("2027-01-04T15:00"), t("2027-01-03T15:00"), false))
        assertEquals("Now, 3:00 PM", Alerts.wording(t("2027-01-04T15:00"), t("2027-01-04T15:00"), false)); assertEquals("Thursday, January 7, in 3 days", Alerts.wording(t("2027-01-07T00:00"), t("2027-01-04T09:00"), true))
    }

    @Test fun `lengths as calendars write them`() {
        assertEquals(86_400_000L, PhoneCalendar.lengthOf("P1D")); assertEquals(3_600_000L, PhoneCalendar.lengthOf("P3600S")); assertEquals(5_400_000L, PhoneCalendar.lengthOf("PT1H30M")); assertEquals(null, PhoneCalendar.lengthOf(null))
    }
}
