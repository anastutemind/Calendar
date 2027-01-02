package com.anaskhan.celestialcalendar

import android.graphics.Bitmap
import android.graphics.BlurMaskFilter
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.DashPathEffect
import android.graphics.LinearGradient
import android.graphics.Paint
import android.graphics.Path
import android.graphics.Shader
import org.json.JSONObject
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.temporal.ChronoUnit
import kotlin.math.cos
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin

/** The table the page worked out, read a day at a time, for a widget that goes with the app or wears a [look] of its own. */
class WidgetTable(json: String, look: WidgetLook? = null, night: Boolean = false) {
    private val all = JSONObject(json)
    private val app = all.optBoolean("light")
    val light = when (look?.mode) { null -> app; WidgetLook.Mode.PHONE -> !night; WidgetLook.Mode.LIGHT -> true; WidgetLook.Mode.DARK -> false }
    /** A table written before there were designs names none. */
    val design: String = look?.design ?: all.optString("design").takeIf { it in WidgetLook.DESIGNS } ?: "matter"
    val south = all.optBoolean("south"); val place: String = all.optString("place"); val week = all.optInt("week")
    val sky = all.getJSONArray("sky").let { s -> List(s.length()) { i -> s.getJSONArray(i).let { Color.parseColor(it.getString(0)) to Color.parseColor(it.getString(1)) } } }
    val days = all.getJSONArray("days").let { d -> List(d.length()) { Day(d.getJSONObject(it), light == app) } }
    /** The names of the weekdays from Sunday on, where the only calendar there is has names of its own, and the language they are in. */
    val weekdays = all.optJSONObject("weekdays")?.let { o -> listOf("full", "short").map { k -> o.getJSONArray(k).let { a -> List(a.length()) { a.getString(it) } } } }
    val weekdaysIn: String = if (weekdays == null) "english" else days.first().reads.first().language
    private val first = days.first().date
    fun at(date: LocalDate): Int? = ChronoUnit.DAYS.between(first, date).toInt().takeIf { it in days.indices }

    class Reading(val from: Int, val number: String, val month: String, val year: String)
    class Reads(val calendar: String, val language: String, val day: String, val at: List<Reading>) { fun now(minute: Int) = at.lastOrNull { it.from <= minute } ?: at.first() }
    class Event(val title: String, val at: Int, val color: Int?, val holiday: Boolean, val mine: Boolean, val icon: String, val calendar: String)
    /** A day in the main calendar's own words: "पौष शुक्ल ७", the same with its year, and only its month and year. */
    class Said(val date: String, val dated: String, val under: String)
    class Day(o: JSONObject, own: Boolean) {
        /** Null where the main calendar is the Gregorian one, whose dates are worked out here. */
        val said = o.optJSONObject("said")?.let { Said(it.getString("date"), it.getString("dated"), it.getString("under")) }
        val date: LocalDate = LocalDate.parse(o.getString("date")); val weekday = o.getInt("weekday"); val first = o.getBoolean("first"); val title: String = o.getString("title"); val year: String = o.getString("year")
        val sunrise = o.getInt("sunrise"); val sunset = o.getInt("sunset"); val moonrise = o.getInt("moonrise"); val moonset = o.getInt("moonset"); val angle = o.getInt("angle"); val color = tint(o, own)
        val sun = o.getJSONArray("sun").let { a -> FloatArray(a.length()) { a.getDouble(it).toFloat() } }; val moon = o.getJSONArray("moon").let { a -> FloatArray(a.length()) { a.getDouble(it).toFloat() } }
        val reads = o.getJSONArray("reads").let { r -> List(r.length()) { i -> r.getJSONObject(i).let { x -> Reads(x.getString("calendar"), x.getString("language"), x.optString("day").ifEmpty { x.getJSONArray("at").getJSONObject(0).getString("number") }, x.getJSONArray("at").let { a -> List(a.length()) { k -> a.getJSONObject(k).let { Reading(it.getInt("from"), it.getString("number"), it.getString("month"), it.optString("year")) } } }) } } }
        val events = o.getJSONArray("events").let { e -> List(e.length()) { i -> e.getJSONObject(i).let { Event(it.getString("title"), it.getInt("at"), tint(it, own), it.optBoolean("holiday"), it.optBoolean("mine"), it.optString("icon"), it.optString("calendar")) } } }
        private fun tint(o: JSONObject, own: Boolean) = runCatching { Color.parseColor(if (own) o.getString("color") else o.optString("other").ifEmpty { o.getString("color") }) }.getOrNull()
    }
}

/** The sky, the moon, the next holiday and the day's times, in the design's own type and colours. The days themselves are in [WidgetScenes]. */
class WidgetArt(kit: WidgetKit, t: WidgetTable, of: Int = 1) : WidgetPen(kit, t, of) {
    private val scenes = WidgetScenes(kit, t, of); private val blue = if (light) 0xFF17589A.toInt() else 0xFF8FC1F5.toInt()
    /** Between two hours along a smooth curve, not a straight line. */
    private fun FloatArray.at(m: Float): Float {
        val h = (m / 60).coerceIn(0f, 23.999f); val i = h.toInt(); val f = h - i; val b = this[i]; val c = this[i + 1]
        val a = if (i > 0) this[i - 1] else 2 * b - c; val d = if (i + 2 < size) this[i + 2] else 2 * c - b
        return b + 0.5f * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)))
    }
    /** Today: the sky over the place, coloured by the height of the sun, with sun and moon on their real paths. */
    fun sky(w: Int, h: Int, at: LocalDateTime, d: WidgetTable.Day, tomorrow: WidgetTable.Day?): Bitmap = card(w, h) { W, H ->
        val now = minute(at); val high = d.sun.at(now.toFloat()); val base = H - 34
        val k = ((high + 20) / 2).coerceIn(0f, 44.99f); val (top, low) = t.sky[k.toInt()]
        drawRect(0f, 0f, W, H, Paint().apply { shader = LinearGradient(0f, 0f, 0f, base, top, low, Shader.TileMode.CLAMP) })
        val p = Paint(Paint.ANTI_ALIAS_FLAG); val dark = ((-high - 3) / 11).coerceIn(0f, 1f)
        if (dark > 0) for (i in 0 until 54) { p.color = Color.argb(((70 + i * 41 % 150) * dark).toInt(), 255, 255, 255); drawCircle((i * 61.8f + 7) % 100 / 100 * W, (i * 37.7f + 11) % 83 / 100 * H, 0.4f + i % 5 * 0.16f, p) }
        // The two paths, as high as the taller of them allows.
        val lift = { a: Float -> sin(Math.toRadians(a.toDouble())).toFloat() }; val peak = max(0.25f, (d.sun + d.moon).maxOf(lift)); val reach = (base - 76).coerceIn(20f, H * 0.5f)
        fun x(m: Float) = m / 1440 * W
        fun y(a: Float) = base - lift(a) / peak * reach
        fun way(a: FloatArray) = Path().apply { for (i in 0..96) { val m = i * 15f; if (i == 0) moveTo(x(m), y(a.at(m))) else lineTo(x(m), y(a.at(m))) } }
        save(); clipRect(0f, 0f, W, base)
        p.style = Paint.Style.STROKE; p.strokeWidth = 1.4f; p.color = 0xA6FFFFFF.toInt(); drawPath(way(d.sun), p)
        p.pathEffect = DashPathEffect(floatArrayOf(1.5f, 4f), 0f); p.color = 0x8CFFFFFF.toInt(); drawPath(way(d.moon), p); p.pathEffect = null; p.style = Paint.Style.FILL
        val mh = d.moon.at(now.toFloat()); val nx = x(now.toFloat())
        if (mh > -2) moon(nx, y(mh), 11f, d.angle.toFloat(), glow = dark > 0.3f, bright = 1f)
        if (high > -2) { p.color = 0x59FFE2A0; p.maskFilter = BlurMaskFilter(14f, BlurMaskFilter.Blur.NORMAL); drawCircle(nx, y(high), 18f, p); p.maskFilter = null; p.color = 0xFFFFE9A8.toInt(); drawCircle(nx, y(high), 10f, p) }
        restore()
        drawRect(0f, 0f, W, base, Paint().apply { shader = LinearGradient(0f, 0f, 0f, base * 0.8f, 0x4D000000, 0, Shader.TileMode.CLAMP) })
        p.color = dress.page; drawRect(0f, base, W, H, p)
        // Now, on the ground.
        p.color = Color.WHITE; drawRect(nx - 0.7f, base - 9, nx + 0.7f, base, p)

        val mine = d.reads.first().now(now); val lang = d.reads.first().language; val room = W - 36
        val big = say(mine.number, 18f, 58f, 52f, Color.WHITE, dress.title, lang, shade = true); val left = 18 + big + 12
        say(weekday(d.date), left, 32f, 15f, Color.WHITE, dress.strong, shade = true); say(mine.month, left, 53f, 15f, 0xE6FFFFFF.toInt(), language = lang, max = room * 0.36f, shade = true)
        d.reads.drop(1).take(2).forEachIndexed { i, r -> val v = r.now(now); say("${v.number} ${v.month}", W - 18, 32f + i * 22, 15f, Color.WHITE, dress.strong, r.language, At.RIGHT, room * 0.4f, shade = true) }
        val next = d.events.firstOrNull { it.mine && it.at > now } ?: d.events.firstOrNull { it.mine && it.at < 0 } ?: d.events.firstOrNull { it.holiday || !it.mine }
        if (next != null) cut(listOf(next.icon, next.title, if (next.at >= 0) "at ${time(next.at)}" else "").filter { it.isNotEmpty() }.joinToString(" "), 18f, H - 12, 13.5f, dress.ink, dress.strong, W - 36)
        else {
            val sets = listOf("Sunrise" to d.sunrise, "Sunset" to d.sunset, "Moonrise" to d.moonrise, "Moonset" to d.moonset).filter { it.second > now }.sortedBy { it.second }.toMutableList()
            // After the last of them, what tomorrow starts with.
            if (sets.size < 2 && tomorrow != null && tomorrow.sunrise >= 0) sets += "Sunrise tomorrow" to tomorrow.sunrise
            if (sets.isNotEmpty()) say("${sets[0].first} ${time(sets[0].second)}", 18f, H - 12, 13.5f, dress.ink, dress.strong); if (sets.size > 1) say("${sets[1].first} ${time(sets[1].second)}", W - 18, H - 12, 13.5f, dress.soft, at = At.RIGHT)
        }
    }

    /** The moon as it is lit tonight, and when it next rises or sets. */
    fun moon(w: Int, h: Int, at: LocalDateTime, d: WidgetTable.Day): Bitmap = card(w, h) { W, H ->
        val now = minute(at); scenes.stand(this, W, H, 0.5f); val r = (min(W - 40, H - 70) / 2).coerceAtLeast(20f); val x = W / 2; val y = 15 + r
        if (t.design == "marble" || t.design == "poster" || t.design == "tide" || light) drawCircle(x + r * 0.10f, y + r * 0.13f, r, Paint(Paint.ANTI_ALIAS_FLAG).apply { color = if (light) 0x38201810 else 0x73000000; maskFilter = BlurMaskFilter(r * 0.16f, BlurMaskFilter.Blur.NORMAL) })
        moon(x, y, r, d.angle.toFloat(), if (light) 0xFF26282D.toInt() else 0xFF0B0C0F.toInt(), glow = !light && t.design == "matter", bright = 1.15f, earth = 0.16f)
        val a = d.angle % 360; val lit = ((1 - cos(Math.toRadians(a.toDouble()))) / 2 * 100).toInt(); val name = when { lit <= 1 -> "New moon"; lit >= 99 -> "Full moon"; else -> (if (a < 180) "Growing" else "Shrinking") + ", $lit% lit" }
        say(name, x, H - 31, 15f, dress.ink, dress.strong, at = At.MIDDLE, max = W - 20)
        val next = listOf("Rises" to d.moonrise, "Sets" to d.moonset).filter { it.second > now }.minByOrNull { it.second }; val other = d.reads.firstOrNull { it.calendar != "gregorian" }
        if (next != null) say("${next.first} at ${time(next.second)}", x, H - 13, 12.5f, dress.soft, at = At.MIDDLE, max = W - 20)
        else if (other != null) other.now(now).let { say("${it.number} ${it.month}", x, H - 13, 13f, dress.tone(other.calendar), language = other.language, at = At.MIDDLE, max = W - 20) }
    }

    /** Days left to the next of the person's own holidays. */
    fun holiday(w: Int, h: Int, today: Int): Bitmap = card(w, h) { W, H ->
        scenes.stand(this, W, H, 0.5f); val mid = W / 2; val bar = Color.rgb(0xB3, 0x20, 0x2E).let { if (t.design == "marble") 0xFF8F3B29.toInt() else if (t.design == "wall") dress.main else if (t.design == "tide") 0xFFC93610.toInt() else it }
        drawRect(0f, 0f, W, 32f, fill(bar)); say("Next holiday", mid, 21.5f, 13.5f, Color.WHITE, dress.strong, at = At.MIDDLE, max = W - 24)
        val i = (today..t.days.lastIndex).firstOrNull { n -> t.days[n].events.any { it.holiday } }
        if (i == null) { say("None added", mid, H / 2 + 12, 16f, dress.ink, dress.strong, at = At.MIDDLE); say("Add them in Settings", mid, H / 2 + 31, 12.5f, dress.soft, at = At.MIDDLE, max = W - 20); return@card }
        val d = t.days[i]; val gap = i - today; val size = min(58f, H - 100); val word = when (gap) { 0 -> "Today"; 1 -> "Tomorrow"; else -> null }
        if (word != null) say(word, mid, 34 + (H - 80) / 2 + 10, min(30f, size), dress.holiday, dress.title, at = At.MIDDLE, max = W - 24)
        else { val y = 32 + (H - 80 + size * 0.72f - 15) / 2; say("$gap", mid, y, size, dress.holiday, dress.title, at = At.MIDDLE); say("days", mid, y + 16, 13f, dress.soft, at = At.MIDDLE) }
        say(d.events.first { it.holiday }.title, mid, H - 29, 14.5f, dress.ink, dress.strong, at = At.MIDDLE, max = W - 20); dated(d, false, mid, H - 12, 12.5f, dress.soft, at = At.MIDDLE, max = W - 20)
    }

    /** The four risings and settings of today; the one that comes next stands out. */
    fun times(w: Int, h: Int, at: LocalDateTime, d: WidgetTable.Day): Bitmap = card(w, h) { W, H ->
        scenes.stand(this, W, H, 0.4f); val now = minute(at); val p = Paint(Paint.ANTI_ALIAS_FLAG)
        val all = listOf("Sunrise" to d.sunrise, "Sunset" to d.sunset, "Moonrise" to d.moonrise, "Moonset" to d.moonset); val next = all.filter { it.second > now }.minByOrNull { it.second }?.first
        val across = if (W >= 230) 4 else 2; val cw = (W - 12) / across; val ch = (H - 8) / (4 / across); val sun = if (light) 0xFF9A5B00.toInt() else 0xFFF3C56B.toInt()
        all.forEachIndexed { n, (name, m) ->
            val x = 6 + cw * (n % across + 0.5f); val y = 4 + ch * (n / across + 0.5f); val color = if (n < 2) sun else blue; val icon = ch >= 78
            if (name == next) { p.color = color and 0x00FFFFFF or 0x26000000; drawRoundRect(x - cw / 2 + 3, y - ch / 2 + 3, x + cw / 2 - 3, y + ch / 2 - 3, 15f, 15f, p) }
            val low = if (icon) 14f else 0f
            if (icon) {
                // A disc half over the horizon, and which way it goes.
                val iy = y - 20; val up = n % 2 == 0; p.color = color; save(); clipRect(x - 20, iy - 20, x + 20, iy); drawCircle(x - 5, iy, 7.5f, p); restore()
                p.style = Paint.Style.STROKE; p.strokeWidth = 1.7f; p.strokeCap = Paint.Cap.ROUND; p.strokeJoin = Paint.Join.ROUND; drawLine(x - 17, iy + 2.6f, x + 7, iy + 2.6f, p)
                val a = if (up) iy - 9 else iy - 1; val k = if (up) 3.2f else -3.2f; drawLine(x + 13, iy - 9, x + 13, iy - 1, p); drawPath(Path().apply { moveTo(x + 13 - 3.2f, a + k); lineTo(x + 13, a); lineTo(x + 13 + 3.2f, a + k) }, p); p.style = Paint.Style.FILL
            }
            say(name, x, y - 5 + low, 12.5f, dress.soft, at = At.MIDDLE, max = cw - 12); say(if (m < 0) "Not today" else time(m), x, y + 13 + low, if (m < 0) 13f else 16f, if (m < 0) dress.soft else dress.ink, dress.strong, at = At.MIDDLE, max = cw - 12)
        }
    }

    /** Today in each calendar, one under the other. */
    fun dates(w: Int, h: Int, at: LocalDateTime, d: WidgetTable.Day): Bitmap = card(w, h) { W, H ->
        scenes.stand(this, W, H, 0.7f); val now = minute(at); val reads = d.reads.take(3); val head = 34f
        say(weekday(d.date), 16f, 25f, 15.5f, dress.ink, dress.strong, max = W - 60); moon(W - 25, 20f, 9f, d.angle.toFloat(), if (light) 0xFF3E3E43.toInt() else 0xFF1F1F23.toInt())
        val row = (H - head - 6) / reads.size; val size = min(28f, row * 0.62f); val wide = reads.maxOf { r -> wide(r.now(now).number, size, dress.strong, r.language) }.coerceAtMost(W * 0.36f)
        reads.forEachIndexed { i, r -> val v = r.now(now); val y = head + row * i; rule(16f, y, W - 16, y, 0.8f, dress.rule)
            say(v.number, 16 + wide / 2, y + row / 2 + size * 0.36f, size, dress.tone(r.calendar), dress.strong, r.language, At.MIDDLE, wide); say(v.month, 16 + wide + 10, y + row / 2 + 5, min(15f, row * 0.42f), dress.ink, language = r.language, max = W - wide - 40) }
    }
}
