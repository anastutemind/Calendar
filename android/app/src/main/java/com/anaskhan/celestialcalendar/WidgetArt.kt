package com.anaskhan.celestialcalendar

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.BitmapShader
import android.graphics.BlurMaskFilter
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.DashPathEffect
import android.graphics.LinearGradient
import android.graphics.Paint
import android.graphics.Path
import android.graphics.PorterDuff
import android.graphics.PorterDuffXfermode
import android.graphics.RectF
import android.graphics.Shader
import android.graphics.Typeface
import org.json.JSONObject
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.format.TextStyle
import java.time.temporal.ChronoUnit
import java.util.Locale
import kotlin.math.abs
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
    private val first = days.first().date
    fun at(date: LocalDate): Int? = ChronoUnit.DAYS.between(first, date).toInt().takeIf { it in days.indices }

    class Reading(val from: Int, val number: String, val month: String)
    class Reads(val calendar: String, val language: String, val day: String, val at: List<Reading>) { fun now(minute: Int) = at.lastOrNull { it.from <= minute } ?: at.first() }
    class Event(val title: String, val at: Int, val color: Int?, val holiday: Boolean, val mine: Boolean, val icon: String)
    class Day(o: JSONObject, own: Boolean) {
        val date: LocalDate = LocalDate.parse(o.getString("date")); val weekday = o.getInt("weekday"); val first = o.getBoolean("first"); val title: String = o.getString("title"); val year: String = o.getString("year")
        val sunrise = o.getInt("sunrise"); val sunset = o.getInt("sunset"); val moonrise = o.getInt("moonrise"); val moonset = o.getInt("moonset"); val angle = o.getInt("angle"); val color = tint(o, own)
        val sun = o.getJSONArray("sun").let { a -> FloatArray(a.length()) { a.getDouble(it).toFloat() } }; val moon = o.getJSONArray("moon").let { a -> FloatArray(a.length()) { a.getDouble(it).toFloat() } }
        val reads = o.getJSONArray("reads").let { r -> List(r.length()) { i -> r.getJSONObject(i).let { x -> Reads(x.getString("calendar"), x.getString("language"), x.optString("day").ifEmpty { x.getJSONArray("at").getJSONObject(0).getString("number") }, x.getJSONArray("at").let { a -> List(a.length()) { k -> a.getJSONObject(k).let { Reading(it.getInt("from"), it.getString("number"), it.getString("month")) } } }) } } }
        val events = o.getJSONArray("events").let { e -> List(e.length()) { i -> e.getJSONObject(i).let { Event(it.getString("title"), it.getInt("at"), tint(it, own), it.optBoolean("holiday"), it.optBoolean("mine"), it.optString("icon")) } } }
        private fun tint(o: JSONObject, own: Boolean) = runCatching { Color.parseColor(if (own) o.getString("color") else o.optString("other").ifEmpty { o.getString("color") }) }.getOrNull()
    }
}

/** Draws each widget whole, in dp, in the app's own type and colours. */
class WidgetArt(private val c: Context, private val t: WidgetTable) {
    private fun face(id: Int): Typeface = runCatching { c.resources.getFont(id) }.getOrDefault(Typeface.DEFAULT)
    private val bold = face(R.font.schibsted_bold); private val medium = face(R.font.schibsted_medium)
    private val own by lazy { mapOf("urdu" to face(R.font.nastaliq), "arabic" to face(R.font.arabic), "hindi" to face(R.font.tiro)) }

    private val paper = if (t.light) 0xFFFAFBFC.toInt() else 0xFF10141C.toInt(); private val ink = if (t.light) 0xFF141A26.toInt() else 0xFFEEF1F6.toInt()
    private val soft = if (t.light) 0xFF5A667A.toInt() else 0xFFA6B0C1.toInt(); private val rule = if (t.light) 0xFFD5DBE4.toInt() else 0xFF2C3444.toInt()
    private val blue = if (t.light) 0xFF17589A.toInt() else 0xFF8FC1F5.toInt(); private val red = if (t.light) 0xFFB3202E.toInt() else 0xFFFF8F88.toInt()
    private fun tone(calendar: String) = when (calendar) { "hijri" -> if (t.light) 0xFF0B6B4F.toInt() else 0xFF7FD8B4.toInt(); "panchang" -> if (t.light) 0xFF7A3A9A.toInt() else 0xFFD3A8EC.toInt(); else -> blue }

    private fun card(w: Int, h: Int, draw: Canvas.() -> Unit): Bitmap {
        val d = minOf(c.resources.displayMetrics.density, 1100f / w, 1100f / h)
        val flat = Bitmap.createBitmap((w * d).toInt(), (h * d).toInt(), Bitmap.Config.ARGB_8888)
        Canvas(flat).apply { scale(d, d); draw() }
        val out = Bitmap.createBitmap(flat.width, flat.height, Bitmap.Config.ARGB_8888)
        Canvas(out).drawRoundRect(0f, 0f, out.width.toFloat(), out.height.toFloat(), 24 * d, 24 * d, Paint(Paint.ANTI_ALIAS_FLAG).apply { shader = BitmapShader(flat, Shader.TileMode.CLAMP, Shader.TileMode.CLAMP) })
        return out
    }

    private fun pen(size: Float, color: Int, strong: Boolean, language: String, align: Paint.Align) = Paint(Paint.ANTI_ALIAS_FLAG or Paint.SUBPIXEL_TEXT_FLAG).apply {
        typeface = own[language] ?: if (strong) bold else medium; textSize = if (language == "urdu") size * 0.86f else size; this.color = color; textAlign = align
        // The digits as they are written in Hindi today, the way the app shows them.
        if (language == "hindi") fontFeatureSettings = "ss04"
    }
    /** One line, smaller if it would not fit; says how wide it came out. */
    private fun Canvas.say(text: String, x: Float, y: Float, size: Float, color: Int, strong: Boolean = false, language: String = "english", align: Paint.Align = Paint.Align.LEFT, max: Float = 9999f, shade: Boolean = false): Float {
        val p = pen(size, color, strong, language, align); if (shade) p.setShadowLayer(3f, 0f, 0.6f, 0x80000000.toInt())
        val wide = p.measureText(text); if (wide > max) p.textSize *= max / wide
        drawText(text, x, y, p); return min(wide, max)
    }
    /** Cut with an ellipsis rather than shrunk. */
    private fun Canvas.line(text: String, x: Float, y: Float, size: Float, color: Int, strong: Boolean, max: Float) {
        val p = pen(size, color, strong, "english", Paint.Align.LEFT); var s = text
        if (p.measureText(s) > max) { while (s.length > 1 && p.measureText("$s…") > max) s = s.dropLast(1); s = s.trimEnd() + "…" }
        drawText(s, x, y, p)
    }

    private val photo by lazy { BitmapFactory.decodeResource(c.resources, R.drawable.alarm_moon) }
    private fun Canvas.moon(x: Float, y: Float, r: Float, angle: Float, glow: Boolean = false) {
        val a = ((angle % 360) + 360) % 360; val waxing = a < 180; val bulge = abs(cos(Math.toRadians(a.toDouble()))).toFloat() * r; val crescent = a < 90 || a > 270
        val fill = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG); val box = RectF(x - r, y - r, x + r, y + r)
        if (glow) { fill.color = 0x40DCE6FF; fill.maskFilter = BlurMaskFilter(r * 0.5f, BlurMaskFilter.Blur.NORMAL); drawCircle(x, y, r, fill); fill.maskFilter = null }
        fill.color = 0xFF151B28.toInt(); drawCircle(x, y, r, fill)
        save(); if (t.south) rotate(180f, x, y)
        saveLayer(box, null)
        val lit = Path().apply { moveTo(x, y - r); arcTo(box, -90f, 180f); arcTo(RectF(x - bulge, y - r, x + bulge, y + r), 90f, if (crescent) -180f else 180f); close() }
        // The edge of night is soft on the moon, because the ground there is lit from low down.
        fill.color = Color.WHITE; fill.maskFilter = BlurMaskFilter(max(0.4f, r * 0.05f), BlurMaskFilter.Blur.NORMAL)
        save(); if (!waxing) scale(-1f, 1f, x, y); drawPath(lit, fill); restore(); fill.maskFilter = null
        fill.xfermode = PorterDuffXfermode(PorterDuff.Mode.SRC_IN); drawBitmap(photo, null, box, fill); fill.xfermode = null
        restore()
        // A little earthlight on the dark side.
        fill.alpha = 34; saveLayer(box, null); drawCircle(x, y, r, Paint(Paint.ANTI_ALIAS_FLAG)); fill.xfermode = PorterDuffXfermode(PorterDuff.Mode.SRC_IN); drawBitmap(photo, null, box, fill); restore()
        restore()
    }

    private fun time(m: Int): String = LocalDateTime.of(2000, 1, 1, m / 60 % 24, m % 60).let { val h = it.hour % 12; "${if (h == 0) 12 else h}:${"%02d".format(Locale.US, it.minute)} ${if (it.hour < 12) "AM" else "PM"}" }
    private fun minute(at: LocalDateTime) = at.hour * 60 + at.minute
    /** Between two hours along a smooth curve, not a straight line. */
    private fun FloatArray.at(m: Float): Float {
        val h = (m / 60).coerceIn(0f, 23.999f); val i = h.toInt(); val f = h - i; val b = this[i]; val c = this[i + 1]
        val a = if (i > 0) this[i - 1] else 2 * b - c; val d = if (i + 2 < size) this[i + 2] else 2 * c - b
        return b + 0.5f * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)))
    }
    /** An event's own colour, lightened or darkened only as far as it needs to be read. */
    private fun legible(color: Int): Int {
        var c = color; val to = if (t.light) Color.BLACK else Color.WHITE
        fun apart(x: Int): Double { val a = Color.luminance(x) + 0.05; val b = Color.luminance(paper) + 0.05; return if (a > b) a / b.toDouble() else b / a.toDouble() }
        for (i in 0 until 12) { if (apart(c) >= 4.5) break; c = mix(c, to, 0.12f) }
        return c
    }
    private fun mix(a: Int, b: Int, k: Float) = Color.rgb((Color.red(a) + (Color.red(b) - Color.red(a)) * k).toInt(), (Color.green(a) + (Color.green(b) - Color.green(a)) * k).toInt(), (Color.blue(a) + (Color.blue(b) - Color.blue(a)) * k).toInt())

    /** Today: the sky over the place, coloured by the height of the sun, with sun and moon on their real paths. */
    fun sky(w: Int, h: Int, at: LocalDateTime, d: WidgetTable.Day, tomorrow: WidgetTable.Day?): Bitmap = card(w, h) {
        val W = w.toFloat(); val H = h.toFloat(); val now = minute(at); val high = d.sun.at(now.toFloat()); val base = H - 34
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
        if (mh > -2) moon(nx, y(mh), 11f, d.angle.toFloat(), glow = dark > 0.3f)
        if (high > -2) { p.color = 0x59FFE2A0; p.maskFilter = BlurMaskFilter(14f, BlurMaskFilter.Blur.NORMAL); drawCircle(nx, y(high), 18f, p); p.maskFilter = null; p.color = 0xFFFFE9A8.toInt(); drawCircle(nx, y(high), 10f, p) }
        restore()
        drawRect(0f, 0f, W, base, Paint().apply { shader = LinearGradient(0f, 0f, 0f, base * 0.8f, 0x4D000000, 0, Shader.TileMode.CLAMP) })
        p.color = paper; drawRect(0f, base, W, H, p)
        // Now, on the ground.
        p.color = Color.WHITE; drawRect(nx - 0.7f, base - 9, nx + 0.7f, base, p)

        val mine = d.reads.first().now(now); val lang = d.reads.first().language; val room = W - 36
        val big = say(mine.number, 18f, 58f, 52f, Color.WHITE, true, lang, shade = true); val left = 18 + big + 12
        say(d.date.dayOfWeek.getDisplayName(TextStyle.FULL, Locale.ENGLISH), left, 32f, 15f, Color.WHITE, true, shade = true); say(mine.month, left, 53f, 15f, 0xE6FFFFFF.toInt(), language = lang, max = room * 0.36f, shade = true)
        d.reads.drop(1).take(2).forEachIndexed { i, r -> val v = r.now(now); say("${v.number} ${v.month}", W - 18, 32f + i * 22, 15f, Color.WHITE, true, r.language, Paint.Align.RIGHT, room * 0.4f, true) }
        val next = d.events.firstOrNull { it.mine && it.at > now } ?: d.events.firstOrNull { it.mine && it.at < 0 } ?: d.events.firstOrNull { it.holiday || !it.mine }
        if (next != null) line(listOf(next.icon, next.title, if (next.at >= 0) "at ${time(next.at)}" else "").filter { it.isNotEmpty() }.joinToString(" "), 18f, H - 12, 13.5f, ink, true, W - 36)
        else {
            val sets = listOf("Sunrise" to d.sunrise, "Sunset" to d.sunset, "Moonrise" to d.moonrise, "Moonset" to d.moonset).filter { it.second > now }.sortedBy { it.second }.toMutableList()
            // After the last of them, what tomorrow starts with.
            if (sets.size < 2 && tomorrow != null && tomorrow.sunrise >= 0) sets += "Sunrise tomorrow" to tomorrow.sunrise
            if (sets.isNotEmpty()) say("${sets[0].first} ${time(sets[0].second)}", 18f, H - 12, 13.5f, ink, true); if (sets.size > 1) say("${sets[1].first} ${time(sets[1].second)}", W - 18, H - 12, 13.5f, soft, align = Paint.Align.RIGHT)
        }
    }

    /** The main calendar's month, as in the app. */
    fun month(w: Int, h: Int, today: Int): Bitmap = card(w, h) {
        val W = w.toFloat(); val H = h.toFloat(); val days = t.days
        val from = (today downTo 0).first { days[it].first }; val to = ((today + 1)..days.lastIndex).firstOrNull { days[it].first } ?: days.size
        val lead = (days[from].weekday - t.week + 7) % 7; val rows = (lead + to - from + 6) / 7
        val head = 62f; val cw = (W - 20) / 7; val rh = (H - head - 8) / rows; val p = Paint(Paint.ANTI_ALIAS_FLAG); val lang = days[today].reads.first().language
        drawColor(paper)
        val named = say(days[today].title, 18f, 31f, 19f, ink, true, lang, max = W * 0.6f); say(days[today].year, 18 + named + 7, 31f, 19f, soft, language = lang, max = W * 0.25f)
        moon(W - 30, 25f, 12f, days[today].angle.toFloat())
        for (i in 0..6) { val x = 10 + cw * (i + 0.5f); say(java.time.DayOfWeek.of((t.week + i + 6) % 7 + 1).getDisplayName(TextStyle.SHORT, Locale.ENGLISH), x, 54f, 11f, soft, align = Paint.Align.CENTER) }
        val number = min(18f, rh * 0.42f); val others = days[today].reads.size > 1 && rh > 30
        for (i in from until to) {
            val d = days[i]; val n = lead + i - from; val x = 10 + cw * (n % 7 + 0.5f); val y = head + rh * (n / 7); val holiday = d.events.firstOrNull { it.holiday }
            val box = RectF(x - cw / 2 + 2, y + 1, x + cw / 2 - 2, y + rh - 1.5f); val planned = d.events.firstOrNull { it.mine }
            if (i == today) { p.color = blue; drawRoundRect(box, 8f, 8f, p) }
            else if (planned != null) { p.color = (if (holiday != null) red else planned.color ?: blue) and 0x00FFFFFF or 0x2B000000; drawRoundRect(box, 8f, 8f, p) }
            val on = i == today; val fill = if (on) (if (t.light) Color.WHITE else 0xFF0D1B2C.toInt()) else if (holiday != null) red else d.color ?: ink
            val r = d.reads.first(); val base = y + if (others) rh * 0.46f else rh / 2 + number * 0.36f
            say(r.day, x, base, number, fill, true, r.language, Paint.Align.CENTER, cw - 6)
            if (others) { val rest = d.reads.drop(1).take(2); rest.forEachIndexed { k, o -> say(o.day, x + (k - (rest.size - 1) / 2f) * cw * 0.4f, y + rh * 0.8f, min(11f, rh * 0.26f), if (on) fill else tone(o.calendar), true, o.language, Paint.Align.CENTER) } }
            // Festivals and public days: a dot beside the number.
            if (planned == null && d.events.isNotEmpty()) { p.color = if (on) fill else soft; drawCircle(box.right - 5, box.top + 5.5f, 1.7f, p) }
        }
    }

    /** What comes next, soonest first. */
    fun coming(w: Int, h: Int, at: LocalDateTime, today: Int): Bitmap = card(w, h) {
        val W = w.toFloat(); val H = h.toFloat(); val now = minute(at); val p = Paint(Paint.ANTI_ALIAS_FLAG); drawColor(paper)
        val row = 44f; val most = ((H - 12) / row).toInt().coerceIn(1, 8)
        val list = sequence { for (i in today..t.days.lastIndex) for (e in t.days[i].events) if (i > today || e.at < 0 || e.at >= now) yield(i to e) }.take(most).toList()
        if (list.isEmpty()) { say("Nothing coming up", W / 2, H / 2 + 5, 15f, soft, align = Paint.Align.CENTER); return@card }
        val step = min(row + 8, (H - 12) / list.size); val start = (H - step * list.size) / 2
        list.forEachIndexed { n, (i, e) ->
            val d = t.days[i]; val y = start + step * n; val mid = y + step / 2; val color = if (e.holiday) red else e.color?.let(::legible) ?: if (e.mine) blue else soft
            if (n > 0) { p.color = rule; drawRect(66f, y - 0.5f, W - 16, y + 0.5f, p) }
            // The day as a small leaf from the calendar.
            say(d.date.dayOfMonth.toString(), 36f, mid + 5, 23f, color, true, align = Paint.Align.CENTER); say(d.date.month.getDisplayName(TextStyle.SHORT, Locale.ENGLISH), 36f, mid + 17, 11f, soft, align = Paint.Align.CENTER)
            line(listOf(e.icon, e.title).filter { it.isNotEmpty() }.joinToString(" "), 66f, mid - 1, 15f, ink, true, W - 82)
            val gap = i - today; val away = when (gap) { 0 -> "Today"; 1 -> "Tomorrow"; else -> "${d.date.dayOfWeek.getDisplayName(TextStyle.FULL, Locale.ENGLISH)}, in $gap days" }
            line(if (e.at >= 0) "$away at ${time(e.at)}" else away, 66f, mid + 15, 12.5f, soft, false, W - 82)
        }
    }

    fun moon(w: Int, h: Int, at: LocalDateTime, d: WidgetTable.Day): Bitmap = card(w, h) {
        val W = w.toFloat(); val H = h.toFloat(); val now = minute(at); val p = Paint(Paint.ANTI_ALIAS_FLAG)
        drawRect(0f, 0f, W, H, Paint().apply { shader = LinearGradient(0f, 0f, W * 0.3f, H, 0xFF14213F.toInt(), 0xFF060913.toInt(), Shader.TileMode.CLAMP) })
        for (i in 0 until 44) { p.color = Color.argb(60 + i * 37 % 150, 255, 255, 255); drawCircle((i * 97.3f) % W, (i * 53.9f) % (H - 50), 0.35f + i % 4 * 0.16f, p) }
        val r = (min(W - 40, H - 72) / 2).coerceAtLeast(20f); moon(W / 2, 16 + r, r, d.angle.toFloat(), glow = true)
        val a = d.angle % 360; val lit = ((1 - cos(Math.toRadians(a.toDouble()))) / 2 * 100).toInt()
        val name = when { lit <= 1 -> "New moon"; lit >= 99 -> "Full moon"; else -> (if (a < 180) "Growing" else "Shrinking") + ", $lit% lit" }
        say(name, W / 2, H - 31, 14.5f, Color.WHITE, true, align = Paint.Align.CENTER, max = W - 20)
        val next = listOf("Rises" to d.moonrise, "Sets" to d.moonset).filter { it.second > now }.minByOrNull { it.second }
        val other = d.reads.firstOrNull { it.calendar != "gregorian" }
        if (next != null) say("${next.first} at ${time(next.second)}", W / 2, H - 13, 12.5f, 0xFFC5CEDE.toInt(), align = Paint.Align.CENTER, max = W - 20)
        else if (other != null) other.now(now).let { say("${it.number} ${it.month}", W / 2, H - 13, 13f, 0xFFC5CEDE.toInt(), language = other.language, align = Paint.Align.CENTER, max = W - 20) }
    }

    /** Seven days side by side, today filled in. */
    fun week(w: Int, h: Int, today: Int): Bitmap = card(w, h) {
        val W = w.toFloat(); val H = h.toFloat(); val p = Paint(Paint.ANTI_ALIAS_FLAG); drawColor(paper)
        val top = if (h >= 112) 38f else 4f; val now = t.days[today]
        if (top > 10) { val lang = now.reads.first().language; val named = say(now.title, 18f, 28f, 17f, ink, true, lang, max = W * 0.6f); say(now.year, 18 + named + 6, 28f, 17f, soft, language = lang, max = W * 0.25f); moon(W - 28, 22f, 10f, now.angle.toFloat()) }
        val from = (today - (now.weekday - t.week + 7) % 7).coerceAtLeast(0); val cw = (W - 16) / 7; val tall = min(H - top - 4, 96f); val y = top + (H - top - 4 - tall) / 2
        for (n in 0..6) {
            val d = t.days.getOrNull(from + n) ?: break; val x = 8 + cw * (n + 0.5f); val on = from + n == today; val holiday = d.events.any { it.holiday }; val box = RectF(x - cw / 2 + 2, y, x + cw / 2 - 2, y + tall)
            val planned = d.events.firstOrNull { it.mine && !it.holiday }
            if (on) { p.color = blue; drawRoundRect(box, 10f, 10f, p) } else if (holiday) { p.color = red and 0x00FFFFFF or 0x24000000; drawRoundRect(box, 10f, 10f, p) }
            val fill = if (on) (if (t.light) Color.WHITE else 0xFF0D1B2C.toInt()) else if (holiday) red else d.color ?: ink; val r = d.reads.first(); val rest = d.reads.drop(1).take(2)
            say(d.date.dayOfWeek.getDisplayName(TextStyle.SHORT, Locale.ENGLISH), x, y + tall * 0.25f, min(12f, tall * 0.19f), if (on) fill else soft, align = Paint.Align.CENTER, max = cw - 6)
            say(r.day, x, y + tall * 0.6f, min(23f, tall * 0.36f), fill, true, r.language, Paint.Align.CENTER, cw - 8)
            rest.forEachIndexed { i, o -> say(o.day, x + (i - (rest.size - 1) / 2f) * cw * 0.4f, y + tall * 0.84f, min(12f, tall * 0.2f), if (on) fill else tone(o.calendar), true, o.language, Paint.Align.CENTER) }
            if (planned != null) { p.color = if (on) fill else planned.color ?: blue; drawRoundRect(x - 7, y + tall - 4.5f, x + 7, y + tall - 2f, 1.3f, 1.3f, p) }
        }
    }

    /** Days left to the next of the person's own holidays. */
    fun holiday(w: Int, h: Int, today: Int): Bitmap = card(w, h) {
        val W = w.toFloat(); val H = h.toFloat(); drawColor(paper); val mid = W / 2
        drawRect(0f, 0f, W, 30f, Paint().apply { color = if (t.light) red else 0xFFB3202E.toInt() }); say("Next holiday", mid, 20.5f, 13.5f, Color.WHITE, true, align = Paint.Align.CENTER, max = W - 20)
        val i = (today..t.days.lastIndex).firstOrNull { n -> t.days[n].events.any { it.holiday } }
        if (i == null) { say("None added", mid, H / 2 + 12, 16f, ink, true, align = Paint.Align.CENTER); say("Add them in Settings", mid, H / 2 + 31, 12.5f, soft, align = Paint.Align.CENTER, max = W - 20); return@card }
        val d = t.days[i]; val gap = i - today; val size = min(54f, H - 104)
        when (gap) { 0 -> say("Today", mid, 34 + (H - 80) / 2 + 12, min(34f, size), red, true, align = Paint.Align.CENTER, max = W - 24); 1 -> say("Tomorrow", mid, 34 + (H - 80) / 2 + 9, min(28f, size), red, true, align = Paint.Align.CENTER, max = W - 24)
            else -> { val y = 30 + (H - 78 + size * 0.72f - 14) / 2; say("$gap", mid, y, size, red, true, align = Paint.Align.CENTER); say("days", mid, y + 15, 13f, soft, align = Paint.Align.CENTER) } }
        say(d.events.first { it.holiday }.title, mid, H - 28, 14.5f, ink, true, align = Paint.Align.CENTER, max = W - 20)
        say("${d.date.dayOfWeek.getDisplayName(TextStyle.SHORT, Locale.ENGLISH)}, ${d.date.dayOfMonth} ${d.date.month.getDisplayName(TextStyle.FULL, Locale.ENGLISH)}", mid, H - 11, 12.5f, soft, align = Paint.Align.CENTER, max = W - 20)
    }

    /** The four risings and settings of today; the one that comes next stands out. */
    fun times(w: Int, h: Int, at: LocalDateTime, d: WidgetTable.Day): Bitmap = card(w, h) {
        val W = w.toFloat(); val H = h.toFloat(); drawColor(paper); val now = minute(at); val p = Paint(Paint.ANTI_ALIAS_FLAG)
        val all = listOf("Sunrise" to d.sunrise, "Sunset" to d.sunset, "Moonrise" to d.moonrise, "Moonset" to d.moonset); val next = all.filter { it.second > now }.minByOrNull { it.second }?.first
        val across = if (w >= 230) 4 else 2; val cw = (W - 12) / across; val ch = (H - 8) / (4 / across); val sun = if (t.light) 0xFF9A5B00.toInt() else 0xFFF3C56B.toInt()
        all.forEachIndexed { n, (name, m) ->
            val x = 6 + cw * (n % across + 0.5f); val y = 4 + ch * (n / across + 0.5f); val color = if (n < 2) sun else blue; val icon = ch >= 78
            if (name == next) { p.color = color and 0x00FFFFFF or 0x24000000; drawRoundRect(x - cw / 2 + 3, y - ch / 2 + 3, x + cw / 2 - 3, y + ch / 2 - 3, 12f, 12f, p) }
            val low = if (icon) 14f else 0f
            if (icon) {
                // A disc half over the horizon, and which way it goes.
                val iy = y - 20; val up = n % 2 == 0; p.color = color; save(); clipRect(x - 20, iy - 20, x + 20, iy); drawCircle(x - 5, iy, 7.5f, p); restore()
                p.style = Paint.Style.STROKE; p.strokeWidth = 1.7f; p.strokeCap = Paint.Cap.ROUND; p.strokeJoin = Paint.Join.ROUND; drawLine(x - 17, iy + 2.6f, x + 7, iy + 2.6f, p)
                val a = if (up) iy - 9 else iy - 1; val k = if (up) 3.2f else -3.2f; drawLine(x + 13, iy - 9, x + 13, iy - 1, p); drawPath(Path().apply { moveTo(x + 13 - 3.2f, a + k); lineTo(x + 13, a); lineTo(x + 13 + 3.2f, a + k) }, p); p.style = Paint.Style.FILL
            }
            say(name, x, y - 5 + low, 12.5f, soft, align = Paint.Align.CENTER, max = cw - 12)
            say(if (m < 0) "Not today" else time(m), x, y + 13 + low, if (m < 0) 13f else 16f, if (m < 0) soft else ink, true, align = Paint.Align.CENTER, max = cw - 12)
        }
    }

    /** Today in each calendar, one under the other. */
    fun dates(w: Int, h: Int, at: LocalDateTime, d: WidgetTable.Day): Bitmap = card(w, h) {
        val W = w.toFloat(); val H = h.toFloat(); drawColor(paper); val now = minute(at); val p = Paint(Paint.ANTI_ALIAS_FLAG); val reads = d.reads.take(3); val head = 32f
        say(d.date.dayOfWeek.getDisplayName(TextStyle.FULL, Locale.ENGLISH), 16f, 24f, 15f, ink, true, max = W - 60); moon(W - 24, 19f, 9f, d.angle.toFloat())
        val row = (H - head - 6) / reads.size; val size = min(28f, row * 0.62f); val wide = reads.maxOf { r -> pen(size, 0, true, r.language, Paint.Align.LEFT).measureText(r.now(now).number) }.coerceAtMost(W * 0.36f)
        reads.forEachIndexed { i, r ->
            val v = r.now(now); val y = head + row * i; val base = y + row / 2 + size * 0.36f; val color = tone(r.calendar)
            p.color = rule; drawRect(16f, y - 0.4f, W - 16, y + 0.4f, p)
            say(v.number, 16 + wide / 2, base, size, color, true, r.language, Paint.Align.CENTER, wide)
            say(v.month, 16 + wide + 10, y + row / 2 + 5, min(15f, row * 0.42f), ink, language = r.language, max = W - wide - 40)
        }
    }

    /** For a screen reader, which cannot read a picture. */
    fun words(at: LocalDateTime, today: Int): String {
        val d = t.days[today]; val now = minute(at)
        return (listOf(d.date.dayOfWeek.getDisplayName(TextStyle.FULL, Locale.ENGLISH)) + d.reads.map { r -> r.now(now).let { "${it.number} ${it.month}" } } + d.events.map { it.title }).joinToString(", ")
    }
}
