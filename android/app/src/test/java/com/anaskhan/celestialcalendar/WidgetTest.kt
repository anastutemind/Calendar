package com.anaskhan.celestialcalendar

import android.graphics.Bitmap
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.RuntimeEnvironment
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode
import java.io.File
import java.time.LocalDate

/** The tables come from tests/widgetData.test.ts, so both halves are held to the same thing. */
@RunWith(RobolectricTestRunner::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
@Config(sdk = [34], qualifiers = "w411dp-h731dp-xxhdpi")
class WidgetTest {
    private fun table(name: String) = WidgetTable(javaClass.getResource("/widgets/$name.json")!!.readText())
    private val day = LocalDate.of(2026, 12, 27)
    private fun save(name: String, b: Bitmap) = File("build/screenshots").apply { mkdirs() }.resolve("w-$name.png").outputStream().use { b.compress(Bitmap.CompressFormat.PNG, 100, it) }

    @Test fun `days are found, and none is made up past the end`() {
        val t = table("light"); val i = t.at(day)!!
        assertEquals(day, t.days[i].date); assertNull(t.at(t.days.last().date.plusDays(1))); assertNull(t.at(t.days.first().date.minusDays(1)))
    }

    @Test fun `the Hijri date turns at sunset`() {
        val d = table("light").let { it.days[it.at(day)!!] }; val h = d.reads.first { it.calendar == "hijri" }
        assertEquals(h.at[0].number, h.now(d.sunset - 1).number); assertEquals(h.at[1].number, h.now(d.sunset).number)
    }

    @Test fun `a widget can wear a design and a light of its own`() {
        val json = javaClass.getResource("/widgets/light.json")!!.readText(); val app = WidgetTable(json)
        val own = WidgetTable(json, WidgetLook("tide", WidgetLook.Mode.DARK))
        assertTrue(app.light); assertTrue(!own.light); assertEquals("tide", own.design)
        assertTrue(WidgetTable(json, WidgetLook("wall", WidgetLook.Mode.PHONE)).light); assertTrue(!WidgetTable(json, WidgetLook("wall", WidgetLook.Mode.PHONE), night = true).light)
        // A table from before there were designs still opens, in the design the app gives those who had it then.
        assertEquals("matter", WidgetTable(org.json.JSONObject(json).apply { remove("design") }.toString()).design)
    }

    @Test fun `a widget keeps what was chosen for it, and goes with the app until something is`() {
        val context = RuntimeEnvironment.getApplication(); val looks = WidgetLooks(context, MonthWidget::class.java)
        val tide = WidgetLook("tide", WidgetLook.Mode.DARK); val wall = WidgetLook("wall", WidgetLook.Mode.PHONE)
        assertNull(looks.of(7)); looks.keep(7, tide); looks.keep(8, wall)
        // A new phone hands out the numbers again: what was 8 is now 7.
        looks.move(intArrayOf(7, 8), intArrayOf(9, 7)); assertEquals(tide, looks.of(9)); assertEquals(wall, looks.of(7)); assertNull(looks.of(8))
        assertNull(WidgetLooks(context, WeekWidget::class.java).of(7))
        looks.keep(9, null); looks.forget(intArrayOf(7)); assertNull(looks.of(9)); assertNull(looks.of(7))
    }

    @Test fun pictures() {
        val app = RuntimeEnvironment.getApplication()
        for (theme in listOf("light", "dark", "hijri")) {
            val t = table(theme); val art = WidgetArt(app, t); val i = t.at(day)!!
            for ((n, m) in listOf("dawn" to 425, "noon" to 740, "dusk" to 1060, "night" to 1290)) save("$theme-sky-$n", art.sky(340, 170, day.atStartOfDay().plusMinutes(m.toLong()), t.days[i], t.days[i + 1]))
            save("$theme-month", art.month(340, 340, i)); save("$theme-month-small", art.month(260, 240, i))
            save("$theme-coming", art.coming(340, 170, day.atTime(9, 0), i)); save("$theme-moon", art.moon(165, 170, day.atTime(21, 0), t.days[i]))
            save("$theme-week", art.week(340, 170, i)); save("$theme-week-low", art.week(300, 70, i)); save("$theme-holiday", art.holiday(165, 170, i))
            save("$theme-times", art.times(340, 90, day.atTime(9, 0), t.days[i])); save("$theme-times-low", art.times(300, 62, day.atTime(9, 0), t.days[i])); save("$theme-times-square", art.times(165, 170, day.atTime(20, 0), t.days[i]))
            save("$theme-dates", art.dates(165, 170, day.atTime(9, 0), t.days[i]))
            assertTrue(art.words(day.atTime(9, 0), i).startsWith("Sunday"))
        }
    }
}
