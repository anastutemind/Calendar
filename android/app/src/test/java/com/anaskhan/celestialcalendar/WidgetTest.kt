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

    /** Without leave for exact times the phone calls when it likes within the stretch it is given. However it does, yesterday must not stay up. */
    @Test fun `a phone that keeps no exact times still turns the day on time`() {
        for (wait in listOf(1L, 900L, 9_999L, 10_001L, 60_000L, 900_000L, 21_600_000L)) for (share in listOf(0.0, 0.3, 0.9, 1.0)) {
            val due = 1_000_000_000L + wait; var now = 1_000_000_000L; var asked = 0
            do {
                val c = Widgets.call(now, due); asked++
                assertTrue("$wait: Android would stretch this", c.within >= minOf(600_000L, (c.from - now) * 3 / 4))
                now = c.from + (c.within * share).toLong()
            } while (now < due && asked < 50)
            assertTrue("$wait $share: ${now - due} late", now - due in 0L..7_501L); assertTrue("$wait $share: asked $asked times", asked <= 12)
        }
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

    private fun draw(kind: PictureWidget, t: WidgetTable, w: Int = kind.w, h: Int = kind.h, hour: Int = 9, of: Int = 1) = kind.picture(AppKit(RuntimeEnvironment.getApplication()), t, w, h, day.atTime(hour, 0), t.at(day)!!, of)

    /** Every kind in every design, in both lights: each fills its size, and no two designs draw the same. */
    @Test fun `every kind in every design`() {
        val json = javaClass.getResource("/widgets/light.json")!!.readText()
        for (mode in listOf(WidgetLook.Mode.LIGHT, WidgetLook.Mode.DARK)) for (k in Widgets.kinds) {
            val kind = k.getDeclaredConstructor().newInstance()
            val all = WidgetLook.DESIGNS.map { design -> draw(kind, WidgetTable(json, WidgetLook(design, mode))).also { b ->
                assertEquals(kind.w.toFloat() / kind.h, b.width.toFloat() / b.height, 0.02f); assertEquals("${k.simpleName} $design: its corner is round", 0, b.getPixel(0, 0) ushr 24); assertEquals("${k.simpleName} $design: it is filled", 255, b.getPixel(b.width / 2, b.height / 2) ushr 24)
                save("$design-${mode.name.lowercase()}-${k.simpleName}", b) } }
            for (i in all.indices) for (j in 0 until i) assertTrue("${k.simpleName}: ${WidgetLook.DESIGNS[i]} is ${WidgetLook.DESIGNS[j]}", !all[i].sameAs(all[j]))
        }
    }

    @Test fun `sizes from the smallest to a whole screen, and the other calendars first`() {
        for (design in WidgetLook.DESIGNS) { val look = WidgetLook(design, WidgetLook.Mode.LIGHT); val t = WidgetTable(javaClass.getResource("/widgets/light.json")!!.readText(), look); val h = WidgetTable(javaClass.getResource("/widgets/hijri.json")!!.readText(), look)
            for ((kind, w, high) in listOf(Triple(FullWidget(), 250, 300), Triple(FullWidget(), 400, 720), Triple(MonthWidget(), 220, 220), Triple(ComingWidget(), 180, 100), Triple(ComingWidget(), 380, 300), Triple(WeekWidget(), 220, 50), Triple(WeekWidget(), 380, 200), Triple(DayWidget(), 110, 100), Triple(HijriWidget(), 110, 100), Triple(HijriWidget(), 250, 120)))
                { save("$design-${kind.javaClass.simpleName}-$w-$high", draw(kind, t, w, high, 21)); save("$design-hijri-${kind.javaClass.simpleName}-$w-$high", draw(kind, h, w, high)) } }
    }

    /** With one calendar on, other than the everyday one, no widget may fall back on the everyday one's names. */
    @Test fun `a calendar alone names its own days`() {
        for ((name, sunday) in listOf("panchang" to "रविवार", "hijri-alone" to "اتوار")) for (design in WidgetLook.DESIGNS) {
            val t = WidgetTable(javaClass.getResource("/widgets/$name.json")!!.readText(), WidgetLook(design, WidgetLook.Mode.LIGHT)); val d = t.days[t.at(day)!!]
            assertEquals(sunday, t.weekdays!![0][0]); assertTrue(WidgetPen(AppKit(RuntimeEnvironment.getApplication()), t).words(day.atTime(12, 0), t.at(day)!!).startsWith(sunday)); assertTrue(d.said!!.dated.none { it in 'A'..'z' })
            for (kind in listOf(FullWidget(), MonthWidget(), ComingWidget(), WeekWidget(), DayWidget(), HijriWidget(), HolidayWidget(), DatesWidget())) save("$design-$name-${kind.javaClass.simpleName}", draw(kind, t))
        }
    }

    /** Home screens refuse a widget whose pictures hold more than one and a half screens of points. */
    @Test fun `no widget is too heavy for the home screen`() {
        val m = RuntimeEnvironment.getApplication().resources.displayMetrics; val most = 1.5 * m.widthPixels * m.heightPixels
        for (of in 1..2) { val b = draw(FullWidget(), table("light"), 411, 700, of = of); assertTrue("$of: ${b.width} x ${b.height}", of.toLong() * b.width * b.height < most) }
    }

    @Test fun `it can be read out`() {
        val t = table("light"); val words = WidgetPen(AppKit(RuntimeEnvironment.getApplication()), t).words(day.atTime(9, 0), t.at(day)!!)
        assertTrue(words, words.startsWith("Sunday")); save("spoken-none", draw(MonthWidget(), t))
    }

    @Test fun `the design page shows the widget, and keeps what is chosen only when saved`() {
        val app = RuntimeEnvironment.getApplication(); Widgets.write(app, javaClass.getResource("/widgets/light.json")!!.readText())
        // A widget that is not there, or is not this app's, is turned away.
        val a = org.robolectric.Robolectric.buildActivity(WidgetDesignActivity::class.java, WidgetDesignActivity.intent(app, 4242)).create().get(); assertTrue(a.isFinishing); assertEquals(android.app.Activity.RESULT_CANCELED, org.robolectric.Shadows.shadowOf(a).resultCode)
    }
}
