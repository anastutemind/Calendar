package com.anaskhan.celestialcalendar

import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.ColorMatrixColorFilter
import android.graphics.LinearGradient
import android.graphics.Matrix
import android.graphics.Paint
import android.graphics.Path
import android.graphics.PorterDuff
import android.graphics.PorterDuffXfermode
import android.graphics.RadialGradient
import android.graphics.Rect
import android.graphics.RectF
import android.graphics.Shader
import java.time.LocalDateTime
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.acos
import kotlin.math.cos
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin
import kotlin.math.sqrt

/**
 * The day, the week and the month in each of the app's six designs: stones on a track, water coming in, a poster, the moon
 * in its halo, a wall calendar, and coloured tiles. Each fills whatever size it is given and leaves out what has no room.
 */
class WidgetScenes(kit: WidgetKit, t: WidgetTable, of: Int = 1) : WidgetPen(kit, t, of) {
    private val design = t.design; private val white = Color.WHITE

    // ---------- the widgets ----------

    /** A whole month, and under it, where there is room, today in words and what comes next. */
    fun month(w: Int, h: Int, at: LocalDateTime, now: Int): Bitmap = card(w, h) { W, H -> val p = Page(now); when (design) {
        "marble" -> marbles(W, H, p, at); "tide" -> tide(W, H, p, at); "poster" -> poster(W, H, p, at); "wall" -> wall(W, H, p, at); "tiles" -> tiles(W, H, p, at); else -> matter(W, H, p, at) } }

    /** Today by itself, as the design's own object. */
    fun today(w: Int, h: Int, at: LocalDateTime, now: Int): Bitmap = card(w, h) { W, H -> ground(W, H, 0.3f); face(W, H, now, minute(at), other = true) }

    /** Today at the left, what comes next at the right. */
    fun wide(w: Int, h: Int, at: LocalDateTime, now: Int): Bitmap = card(w, h) { W, H ->
        ground(W, H, 0.5f); val m = minute(at); val d = t.days[now]
        // On a narrow or a low widget the words need all the room there is.
        val left = if (W < 290 || H < 96) 0f else min(122f, W * 0.37f)
        if (left > 0) { save(); clipRect(0f, 0f, left, H); face(left, H, now, m, other = false); restore() }
        val x = if (left > 0) left + 16 else 18f; val X = W - 18; val beside = other(now); val read = beside?.now(m); val lang = beside?.language ?: "english"; var y = 0f
        if (H >= 96) {
            if (left > 0 && read != null) say("${read.number} ${read.month} ${read.year}".trim(), x, 33f, 16.5f, tint(beside), dress.strong, lang, max = X - x)
            else if (left > 0) say(d.said?.dated ?: "${d.date.dayOfMonth} ${month(d.date)} ${d.date.year}", x, 33f, 16f, dress.ink, dress.strong, if (d.said == null) "english" else d.reads.first().language, max = X - x)
            else { val r = if (read != null) say("${read.number} ${read.month}", X, 31f, 15f, tint(beside), dress.strong, lang, At.RIGHT, (X - x) * 0.45f) else 0f; dated(d, false, x, 31f, 16f, dress.ink, dress.strong, max = X - x - r - 8) }
            y = 44f
            if (H >= 140 && d.sunrise >= 0 && d.sunset >= 0) { val half = (X - x) / 2 - 4; say("Sunrise ${time(d.sunrise)}", x, 54f, 11.5f, dress.soft, max = half); say("Sunset ${time(d.sunset)}", X, 54f, 11.5f, dress.soft, at = At.RIGHT, max = half); y = 65f }
            rule(x, y, X, y, 0.7f, dress.rule)
        }
        val room = H - y - 8; val list = coming(now, m, (room / 25).toInt().coerceIn(1, 9)); if (list.isEmpty()) { say("Nothing coming up", x, y + room / 2 + 9, 14f, dress.soft); return@card }
        val step = min(31f, room / list.size); entries(list, x, X, 13.5f) { i -> y + 4 + step * (i + 0.5f) + (room - step * list.size) / 2 * (if (y == 0f) 1f else 0f) }
    }

    /** Seven days side by side. */
    fun week(w: Int, h: Int, now: Int): Bitmap = card(w, h) { W, H ->
        val days = weekOf(now); val top = if (H >= 124) 44f else 0f
        when (design) { "marble" -> marbleWeek(W, H, days, top); "tide" -> tideWeek(W, H, days, top); else -> plainWeek(W, H, days, top) }
        if (top > 0) {
            val p = t.days[now]; val ink = if (design == "tide") white else dress.ink; val r = other(now)?.let { o -> say("${o.at.first().month} ${o.at.first().year}", W - 18, 30f, 14f, if (design == "tide") FOAM else tint(o), dress.strong, o.language, At.RIGHT, W * 0.42f) } ?: 0f
            say("${p.title} ${p.year}", 18f, 30f, 19f, ink, dress.title, p.reads.first().language, max = W - 48 - r, spacing = -0.3f)
        }
    }

    /** The Hijri date, large. Where that calendar is off, the next one that is on. */
    fun hijri(w: Int, h: Int, at: LocalDateTime, now: Int): Bitmap = card(w, h) { W, H ->
        val d = t.days[now]; val r = lunar(now) ?: d.reads.first(); val v = r.now(minute(at)); val m = W / 2; val k = min(W, H) / 166f
        val (big, mid, small) = when (design) {
            "tide" -> { drawColor(dress.main); Triple(white, FOAM, white) }
            "wall" -> { drawColor(dress.page); drawRect(0f, 0f, W, 34 * k, fill(dress.main)); Triple(dress.ink, dress.hijri, dress.soft) }
            "tiles" -> { drawColor(if (light) TINT else TINT_DARK); Triple(dress.ink, dress.hijri, dress.soft) }
            else -> { ground(W, H, 0.6f); Triple(if (design == "poster") dress.hijri else dress.ink, dress.hijri, dress.soft) }
        }
        val top = if (design == "wall") 34 * k else 0f; val foot = H - 43 * k
        if (design == "wall") say(weekday(d.date), m, 23 * k, 15 * k, white, dress.strong, at = At.MIDDLE, max = W - 24)
        val low = foot - 15 * k; val size = min(20 * k, 24f); say("${v.month} ${v.year}".trim(), m, low, size, mid, dress.strong, r.language, At.MIDDLE, W - 24)
        number(v.number, r.language, m, top + (if (design == "wall") 12 else 20) * k, low - size * (if (r.language == "english") 1.05f else 1.3f), W * 0.6f, big, dress.title)
        rule(18 * k, foot, W - 18 * k, foot, 0.7f, if (design == "tide") 0x59FFFFFF else if (design == "tiles") dress.hijri and 0x40FFFFFF else dress.rule)
        // Under it the main calendar's date. Where that is the large one already, the everyday date, or the weekday alone.
        val y = H - 18 * k; val z = 13.5f * k; val o = other(now).takeIf { d.said != null && r.calendar == d.reads.first().calendar }; val own = d.reads.first().language
        if (d.said == null || r.calendar != d.reads.first().calendar) { if (design == "wall") say(d.said?.dated ?: "${d.date.dayOfMonth} ${month(d.date)} ${d.date.year}", m, y, z, small, dress.plain, if (d.said == null) "english" else own, At.MIDDLE, W - 24) else dated(d, false, m, y, z, small, dress.plain, At.MIDDLE, W - 24) }
        else if (o != null) o.now(minute(at)).let { say("${it.number} ${it.month}", m, y, z, small, dress.plain, o.language, At.MIDDLE, W - 24) } else if (design != "wall") say(weekday(d.date), m, y, z, small, dress.plain, at = At.MIDDLE, max = W - 24)
    }

    // ---------- parts they share ----------

    /** What a widget of this design stands on. */
    fun stand(c: Canvas, W: Float, H: Float, low: Float) = c.ground(W, H, low)
    private fun Canvas.ground(W: Float, H: Float, low: Float) { if (design == "marble") cover(image(if (light) R.drawable.marble_wall_l else R.drawable.marble_wall_d, W), 0f, 0f, W, H, low) else drawColor(dress.page) }

    /** A number set as large as its place allows, in the middle of it by what is seen of it. */
    private fun Canvas.number(text: String, language: String, x: Float, top: Float, foot: Float, most: Float, color: Int, face: Int, shade: Boolean = false) {
        val p = pen(100f, color, face, language, digits = true); val b = Path().also { p.getTextPath(text, 0, text.length, 0f, 0f, it) }.let { RectF().also { r -> it.computeBounds(r, true) } }
        val k = min((foot - top) / b.height(), most / b.width()); p.textSize = 100 * k; if (shade) p.setShadowLayer(3f, 0f, 1f, 0x66000000)
        drawText(text, x - b.centerX() * k, (top + foot) / 2 - b.centerY() * k, p)
    }

    private fun entryColor(n: Next) = when (n.what) { What.HOLIDAY -> dress.holiday; What.PLAN -> n.color?.let { legible(it, dress.page, 3.0) } ?: dress.soft; What.MARK -> n.color ?: dress.hijri }
    /** Things to come, one under the other: a bar in its colour, its name, and when. [at] is the middle of each line. */
    private fun Canvas.entries(all: List<Next>, x: Float, X: Float, size: Float, square: Boolean = false, at: (Int) -> Float) {
        val from = x + if (square) 16 else 11; val small = 0.91f
        fun whole(n: Next, far: String, language: String = "english") = wide(n.title, size, dress.strong) + wide(far, size * small, language = language) + 10
        // Where the names need the room, the weekday goes first. If that is not enough every line says the date in place of the days to it, and then all of it is set a little smaller.
        val brief = all.any { whole(it, it.far.substringAfter(", ")) > X - from }; val k = if (!brief) 1f else ((X - from) / all.maxOf { whole(it, it.date, it.dateIn) }).coerceIn(0.88f, 1f); val z = size * k
        all.forEachIndexed { i, n ->
            val mid = at(i); val c = entryColor(n); if (square) box(x, mid - 4.4f, 8.8f, 8.8f, if (n.what == What.MARK) 4.4f else 2.4f, c) else box(x, mid - size * 0.46f, 3f, size * 0.92f, 1.5f, c)
            val far = say(if (brief) n.date else if (whole(n, n.far) > X - from) n.far.substringAfter(", ") else n.far, X, mid + z * 0.34f, z * small, dress.soft, language = if (brief) n.dateIn else "english", at = At.RIGHT, max = (X - x) * 0.45f)
            cut(n.title + if (n.what == What.HOLIDAY && X - x > 250) ", day off" else "", from, mid + z * 0.34f, z, if (n.what == What.HOLIDAY) dress.holiday else dress.ink, dress.strong, X - far - 8 - from)
        }
    }
    /** How much of the foot there is room for: lines of what comes next, 0 for today in words alone, or -1 for none of it. */
    private fun lines(H: Float, top: Float, rows: Float, least: Float, most: Int, high: (Int) -> Float): Int = (most downTo 0).firstOrNull { (H - top - high(it)) / rows >= least } ?: -1
    /** A tall card gives what its rows leave over to more of what comes next. */
    private fun more(n: Int, over: Float, step: Float) = if (n < 3) n else n + (over / step).toInt().coerceIn(0, 4)
    private fun high(n: Int, step: Float) = if (n < 0) 10f else if (n == 0) 50f else 55 + step * n
    /** Today in words, the sun, and what comes next. [y] is the top of it. */
    private fun Canvas.foot(W: Float, y: Float, now: Int, at: LocalDateTime, n: Int, step: Float, size: Float = 15.5f, side: Float = 18f) {
        if (n < 0) return; val d = t.days[now]; val m = minute(at); val X = W - side; val r = other(now); val v = r?.now(m)
        val wide = if (v != null) say("${v.number} ${v.month}", X, y + 19, size, tint(r), dress.strong, r.language, At.RIGHT, W * 0.36f) else 0f
        dated(d, true, side, y + 19, size, dress.ink, dress.strong, max = X - side - wide - 10, spacing = -0.1f)
        sun(d, side, X, y + 37); if (n == 0) return
        rule(side, y + 45.5f, X, y + 45.5f, 0.7f, dress.rule); list(now, m, n, side, X, y + 46.5f, step)
    }
    private fun Canvas.sun(d: WidgetTable.Day, x: Float, X: Float, y: Float) { if (d.sunrise >= 0) say("Sunrise ${time(d.sunrise)}", x, y, 12f, dress.soft, max = (X - x) / 2 - 4); if (d.sunset >= 0) say("Sunset ${time(d.sunset)}", X, y, 12f, dress.soft, at = At.RIGHT, max = (X - x) / 2 - 4) }
    private fun Canvas.list(now: Int, m: Int, n: Int, x: Float, X: Float, y: Float, step: Float, square: Boolean = false, without: String? = null) {
        val all = coming(now, m, n + 1).filter { it.title != without }.take(n); if (all.isEmpty()) say("Nothing coming up", x, y + step / 2 + 5, 13f, dress.soft)
        entries(all, x, X, 13.5f, square) { i -> y + step * (i + 0.5f) }
    }
    /** The names of the weekdays over their columns. */
    private fun Canvas.names(x0: Float, cw: Float, y: Float, size: Float, color: Int, face: Int, sunday: Int, upper: Boolean = false) = week.forEachIndexed { i, n -> say(short(n).let { if (upper) it.uppercase() else it }, x0 + cw * (i + 0.5f), y, size, if (n == 0) sunday else color, face, at = At.MIDDLE, max = cw - 3) }
    /** The other calendars' months, one after the other at the right edge. Says how wide they came out. */
    private fun Canvas.others(p: Page, X: Float, y: Float, size: Float, most: Float, hijri: Int = dress.hijri, face: Int = dress.plain, step: Float = size * 1.35f): Float {
        var wide = 0f; p.others.forEachIndexed { i, (name, lang, cal) -> wide = max(wide, say(name, X, y + step * i, if (i == 0) size else size * 0.92f, if (cal == "panchang") (if (hijri == dress.hijri) dress.panchang else hijri) else hijri, face, lang, At.RIGHT, most)) }; return wide
    }
    private fun Canvas.year(p: Page, X: Float, y: Float, size: Float, color: Int, face: Int) = say(p.year, X, y, size, color, face, p.language, At.RIGHT)
    /** The year and the other calendars' months at the right of a tall title, closer together when there are two of those. */
    private fun Canvas.corner(p: Page, X: Float, y: Float, size: Float, most: Float, ink: Int, face: Int, hijri: Int = dress.hijri, other: Int = dress.plain): Float =
        if (p.others.size > 1) max(year(p, X, y - 7, 11.5f, ink, face), others(p, X, y + 8, 11.5f, most, hijri, other, 13.5f)) else max(year(p, X, y, size, ink, face), others(p, X, y + 17.5f, size, most, hijri, other))
    private fun ink(c: Cell, on: Int = dress.page): Int = if (c.holiday) dress.holiday else c.d.color?.let { legible(it, on) } ?: dress.ink
    /** The same day in the other calendars, under its number: one in the middle, or two beside each other. */
    private fun Canvas.rest(c: Cell, x: Float, y: Float, size: Float, cw: Float, alpha: Float = 1f, face: Int = dress.plain, color: (String) -> Int) {
        val n = c.rest.size; c.rest.forEachIndexed { i, r -> say(r.day, x + (i - (n - 1) / 2f) * cw * 0.42f, y, size * if (n > 1) 0.92f else 1f, color(r.calendar), face, r.language, At.MIDDLE, if (n > 1) cw * 0.4f else cw - 6, alpha = alpha) }
    }

    // ---------- today by itself ----------

    private fun Canvas.face(W: Float, H: Float, now: Int, minute: Int, other: Boolean) {
        val c = Cell(now, true, now); val d = c.d; val r = d.reads.first(); val m = W / 2; val k = (min(W / (if (other) 166f else 122f), H / 166f)).coerceIn(0.6f, 2.2f); val name = weekday(d.date)
        val v = if (other && d.said == null) other(now)?.let { it to it.now(minute) } else null; val word = v?.let { (_, x) -> "${x.number} ${x.month}" } ?: d.said?.under ?: "${month(d.date)} ${d.date.year}"; val lang = v?.first?.language ?: if (d.said == null) "english" else r.language
        when (design) {
            "marble" -> {
                val rail = H * 0.59f; val R = min(W * 0.34f, rail * 0.43f).coerceAtMost(rail / 2 - 6); val y = rail - R * 0.985f
                rail(W, rail, 0.58f * k, fade = !other); shadow(m, y, R * 0.95f); stone(m, y, R, c, plain = true)
                say(name, m, H - 30 * k, 15.5f * k, dress.ink, dress.strong, at = At.MIDDLE, max = W - 14); say(word, m, H - 13 * k, (if (other) 13.5f else 11.5f) * k, if (v != null) dress.hijri else dress.soft, language = lang, at = At.MIDDLE, max = W - 14)
            }
            "tide" -> {
                // The water as it stands on the page: up to the day on its left, over the top of it, and still out on its right.
                val foot = H - 54 * k; val wide = min(W * 0.54f, 88 * k); val tall = wide * 0.9f; val s = Shore(m - wide * 1.5f, wide, foot - tall, tall, snap(1.6f), 15 * k); sea(W, s, 0, 1)
                number(r.day, r.language, m, foot - tall + 17 * k, foot - 15 * k, wide * 0.66f, white, dress.title)
                say(name, m, H - 31 * k, 16 * k, dress.ink, dress.title, at = At.MIDDLE, max = W - 14, spacing = -0.2f); say(word, m, H - 13 * k, (if (other) 13.5f else 11.5f) * k, if (v != null) dress.hijri else dress.soft, language = lang, at = At.MIDDLE, max = W - 14)
            }
            "poster" -> {
                say(name, m, 27 * k, 15.5f * k, dress.ink, dress.strong, at = At.MIDDLE, max = W - 14, spacing = -0.2f); number(r.day, r.language, m, 38 * k, H - 38 * k, W * 0.66f, dress.main, if (r.language == "english") R.font.bodoni_500 else dress.title)
                say(word, m, H - 15 * k, (if (other) 14f else 12f) * k, if (v != null) dress.hijri else dress.soft, language = lang, at = At.MIDDLE, max = W - 14)
            }
            "wall" -> {
                val bar = 34 * k; drawRect(0f, 0f, W, bar, fill(dress.main)); say(name, m, bar * 0.68f, 15 * k, white, dress.strong, at = At.MIDDLE, max = W - 16); val h = holes(W, bar)
                number(r.day, r.language, m, bar + 15 * k, H - 40 * k, W * 0.62f, if (c.holiday) dress.holiday else dress.ink, dress.title); say(word, m, H - 16 * k, (if (other) 14f else 12f) * k, if (v != null) dress.hijri else dress.soft, language = lang, at = At.MIDDLE, max = W - 14); h
            }
            "tiles" -> {
                val g = 8 * k; box(g, g, W - 2 * g, H - 2 * g - 32 * k, 17f, dress.main); say(if (other) name else weekdayShort(d.date), g + 11 * k, g + 23 * k, 14.5f * k, white, dress.strong, max = W - 2 * g - 44 * k); moon(W - g - 17 * k, g + 18 * k, 9.5f * k, d.angle.toFloat(), 0xFF17142E.toInt())
                number(r.day, r.language, m, g + 36 * k, H - g - 45 * k, W * 0.56f, white, dress.title); say(word, m, H - 14 * k, (if (other) 14f else 12f) * k, if (v != null) dress.hijri else dress.soft, dress.strong, lang, At.MIDDLE, W - 16)
            }
            else -> {
                val far = 24 * k; val x = W - far * 1.5f; halo(x, far * 1.55f, far, W, H, 1.1f, H * 0.62f, if (other) 0.18f else 0f); moon(x, far * 1.55f, far, d.angle.toFloat(), if (light) 0xFF2B2B2E.toInt() else 0xFF0C0C0E.toInt(), earth = 0.14f)
                val left = 14 * k; val p = pen(66 * k, 0, R.font.sora_200, r.language, true); val w = p.measureText(r.day); val z = if (w > W * 0.62f) 66 * k * W * 0.62f / w else 66 * k
                say(r.day, left - z * 0.05f, H - 50 * k, z, if (c.holiday) dress.holiday else dress.ink, if (r.language == "english") R.font.sora_200 else dress.plain, r.language, spacing = -z * 0.03f); say(name, left, H - 30 * k, 15 * k, dress.ink, dress.strong, max = W - 2 * left, spacing = -0.3f); say(word, left, H - 12 * k, (if (other) 13.5f else 11.5f) * k, if (v != null) dress.hijri else dress.soft, language = lang, max = W - 2 * left)
            }
        }
    }
    /** Where the leaf was torn from its pad. */
    private fun Canvas.holes(W: Float, y: Float) { val n = (W / 11).toInt(); val p = fill(dress.page); for (i in 0..n) drawCircle(W * (i + 0.5f) / (n + 1), y, 1.9f, p) }

    // ---------- marbles ----------

    private companion object {
        const val FOAM = 0xFFA9D8C4.toInt(); const val PALE = 0xFFFFB39D.toInt(); const val CORAL = 0xFFFF6A45.toInt(); const val TINT = 0xFFC9F2E2.toInt(); const val TINT_DARK = 0xFF17443C.toInt()
        // The track, in the measure of the model it was rendered from: see src/designs/stone.ts.
        const val A = 2.86; const val B = 1.45; const val P = 1.5; val TILT = Math.toRadians(7.6); const val UNIT = 66f; const val STEP = 0.845f; const val TOP = 0.55f; const val RAIL = 0.062f; const val HALF = 0.2f
        val PITCH = (P * cos(TILT)).toFloat(); val MONTH_INK = intArrayOf(0x8AB6FF, 0xFF9EC2, 0xFFB700, 0x2EC4B0, 0xFF9166, 0xF2D14B, 0x6FC3E8, 0x9DB7FF, 0xC9A2FF, 0xFF8A5C, 0x7ED08A, 0xFF7F7F)
        val HEADS = intArrayOf(R.drawable.wall_head_01, R.drawable.wall_head_02, R.drawable.wall_head_03, R.drawable.wall_head_04, R.drawable.wall_head_05, R.drawable.wall_head_06, R.drawable.wall_head_07, R.drawable.wall_head_08, R.drawable.wall_head_09, R.drawable.wall_head_10, R.drawable.wall_head_11, R.drawable.wall_head_12)
    }
    private class Stone(val color: Int, val grain: Int, val ink: Int, val sub: Int)
    private val stones = mapOf("past" to Stone(0xFF565753.toInt(), R.drawable.stone_d, 0xFFF4F0E7.toInt(), 0xFFDCEBD8.toInt()), "ahead" to Stone(0xFFF0E9DA.toInt(), R.drawable.stone_l, 0xFF24241F.toInt(), 0xFF1F5233.toInt()), "today" to Stone(0xFFDEA04A.toInt(), R.drawable.stone_p, 0xFF2C1A08.toInt(), 0xFF3A230B.toInt()),
        "holiday" to Stone(0xFFA6503F.toInt(), R.drawable.stone_p, 0xFFF8F1E6.toInt(), 0xFFF8F1E6.toInt()), "other" to Stone(0xFFDDD6C7.toInt(), R.drawable.stone_l, 0xFF77736A.toInt(), 0xFF77736A.toInt()))

    /** One stone with its print and the light on it. Days of another month are pale; [plain] leaves out the small dots. */
    private fun Canvas.stone(x: Float, y: Float, r: Float, c: Cell, plain: Boolean = false, rest: Boolean = true) {
        val kind = if (c.today) "today" else if (!c.inside) "other" else if (c.holiday) "holiday" else if (c.past) "past" else "ahead"; val s = stones.getValue(kind); val main = c.d.reads.first()
        save(); translate(x, y); save(); clipPath(Path().apply { addCircle(0f, 0f, r - 0.25f, Path.Direction.CW) }); drawColor(s.color)
        val grain = image(s.grain, 2 * r); val turn = ((c.d.date.toEpochDay() % 97) * 137.5f)
        // Android's MULTIPLY multiplies how solid things are too, so a faint grain is laid on as a solid one that is nearly white.
        fun grained(a: Float) { val w = 255 * (1 - a); val p = fill(Color.BLACK).apply { xfermode = PorterDuffXfermode(PorterDuff.Mode.MULTIPLY); colorFilter = ColorMatrixColorFilter(floatArrayOf(a, 0f, 0f, 0f, w, 0f, a, 0f, 0f, w, 0f, 0f, a, 0f, w, 0f, 0f, 0f, 1f, 0f)) }; save(); rotate(turn); drawBitmap(grain, null as Rect?, RectF(-r * 1.02f, -r * 1.02f, r * 1.02f, r * 1.02f), p); restore() }
        grained(1f)
        fun print(text: String, language: String, px: Float, py: Float, size: Float, face: Int, most: Float, color: Int) {
            val p = pen(size * (if (language == "english") 1f else 1.045f), color, face, language, text.all { it.isDigit() }); val b = Rect(); p.textSize *= 8; p.getTextBounds(text, 0, text.length, b); var k = 1f / 8; if (b.width() * k > most) k = most / b.width(); p.textSize *= k
            drawText(text, px - (b.left + b.right) / 2f * k, py - (b.top + b.bottom) / 2f * k, p)
        }
        // Weekdays in the person's own colours, as far as they can be read on the stone.
        val ink = if (kind == "ahead" || kind == "past") c.d.color?.let { legible(it, s.color, 4.2) } ?: s.ink else s.ink
        val subs = if (rest) c.rest else emptyList(); print(main.day, main.language, 0f, if (subs.isEmpty()) 0f else -0.235f * r, (if (subs.isEmpty()) 1f else 0.82f) * r, dress.plain, 1.36f * r, ink)
        subs.forEachIndexed { i, o -> if (subs.size == 1) print(o.day, o.language, 0f, 0.48f * r, 0.52f * r, dress.strong, 1.2f * r, s.sub) else print(o.day, o.language, (if (i == 0) -0.36f else 0.36f) * r, 0.425f * r, 0.51f * r, dress.strong, 0.62f * r, s.sub) }
        if (!plain && c.inside) { val dots = listOfNotNull(c.plan?.let { if (kind == "ahead") it.color?.let { q -> legible(q, s.color, 3.0) } ?: s.ink else s.ink }, c.mark?.let { if (kind == "ahead") 0xFF2F7048.toInt() else if (kind == "today") s.sub else 0xFF8FD0A4.toInt() }); dots.forEachIndexed { i, q -> val a = PI * (-0.5 + (i - (dots.size - 1) / 2.0) * 0.1); dot((cos(a) * 0.77 * r).toFloat(), (sin(a) * 0.77 * r).toFloat(), 0.092f * r, q) } }
        grained(0.18f); restore(); val l = r * 714 / 712; put(image(R.drawable.stone_light, 2 * r), -l, -l, 2 * l, 2 * l, if (c.inside || c.today) 1f else 0.9f); restore()
    }
    private fun Canvas.shadow(x: Float, y: Float, r: Float) { val p = fill(Color.BLACK); save(); translate(x + r * 0.34f, y + r * 0.42f); p.shader = RadialGradient(0f, 0f, r * 1.25f, intArrayOf(if (light) 0x6B281F14 else 0x8C0A0805.toInt(), if (light) 0x6B281F14 else 0x8C0A0805.toInt(), 0x00281F14), floatArrayOf(0f, 0.4f, 1f), Shader.TileMode.CLAMP); drawCircle(0f, 0f, r * 1.3f, p); restore() }
    /** A straight piece of the track; stones stand on [y]. With [fade] it ends in the wall at the right. */
    private fun Canvas.rail(W: Float, y: Float, k: Float, fade: Boolean = false) {
        val b = image(R.drawable.rail_1, 412 * k); val w = 412 * k; val h = w * b.height / b.width; if (fade) saveLayer(RectF(0f, y - 27 * k, W, y - 27 * k + h), null)
        var x = 0f; while (x < W) { put(b, x, y - 27 * k, w, h); x += w }
        if (fade) { drawRect(0f, y - 27 * k, W, y - 27 * k + h, Paint().apply { shader = LinearGradient(W * 0.72f, 0f, W, 0f, Color.BLACK, 0, Shader.TileMode.CLAMP); xfermode = PorterDuffXfermode(PorterDuff.Mode.DST_IN) }); restore() }
    }
    private fun Canvas.marbleWeek(W: Float, H: Float, days: List<Cell>, top: Float) {
        ground(W, H, 0.2f); val cw = (W - 12) / 7; val r = min(cw * 0.445f, (H - top - 34) / 2).coerceAtMost(34f); val stand = top + (H - top) / 2 + r + 5; rail(W, stand, r / 42)
        days.forEachIndexed { i, c -> val q = if (c.today) r * 1.1f else r; shadow(6 + cw * (i + 0.5f), stand - q * 0.985f, q * 0.86f) }
        days.forEachIndexed { i, c -> val q = if (c.today) r * 1.1f else r; val x = 6 + cw * (i + 0.5f); stone(x, stand - q * 0.985f, q, c); say(weekdayShort(c.d.date), x, stand - 2.2f * r - 5, min(12f, r * 0.56f), if (c.today) dress.ink else if (c.d.weekday == 0) dress.holiday else dress.soft, if (c.today) dress.strong else dress.plain, at = At.MIDDLE, max = cw - 3) }
    }
    private fun Canvas.marbles(W: Float, H: Float, p: Page, at: LocalDateTime) {
        ground(W, H, 0f); val units = W / 412 * UNIT; val tail = 1.24f; val step = 19.5f; val most = 66f * W / 344; val n = lines(H, 46f, p.rows + tail, 46f * (W / 344).coerceAtMost(1f) * (if (p.rows > 5) 0.92f else 1f), 3) { high(it, step) - if (it < 0) 8 else 0 }.let { more(it, H - 60 - high(it, step) - most * (p.rows + tail), step) }; val foot = high(n, step) - if (n < 0) 8 else 0
        val row = ((H - 46 - foot) / (p.rows + tail)).coerceAtMost(most * 1.12f); val spare = (H - 46 - foot - row * (p.rows + tail)).coerceAtLeast(0f); val scale = min(W / 412, row / 74)
        val wide = corner(p, W - 18, 25f, 12.5f, W * 0.5f, dress.ink, dress.plain); say(p.name, 18f, 38f, 27f, dress.ink, dress.title, p.language, max = W - 52 - wide, spacing = -0.8f)
        val kx = units; val ky = row / PITCH; val first = 0.93f * kx - 0.2f * ky + 3; val x = { c: Int -> W / 2 + (c - 3) * STEP * kx }; week.forEachIndexed { i, d -> say(short(d), x(i), 61f, 11f, if (d == 0) dress.holiday else dress.soft, at = At.MIDDLE) }
        // Where the track is under a place across the page. It goes straight on past its ends.
        fun rail(at: Float, w: Int): Float { val far = 2.62; val u = ((at - W / 2) / kx).toDouble(); fun f(v: Double): Double { val th = acos(-v / A); return B * sin(th) * sin(TILT) + P * th / (2 * PI) * cos(TILT) }; val down = if (u < -far) f(-far) + (u + far) * 0.12 else if (u > far) f(far) + (u - far) * 0.12 else f(u); return first + ((w * PITCH + down) * ky).toFloat() }
        val set = p.cells.mapIndexedNotNull { i, c -> c?.let { val R = if (c.today) 0.455f else if (c.inside) 0.385f else 0.255f; val cx = x(i % 7); val lift = sqrt((R + RAIL) * (R + RAIL) - HALF * HALF) * UNIT * scale; Triple(c, cx to rail(cx, i / 7) - lift, R * UNIT * scale) } }
        // Its first stones stay clear of the weekdays.
        val low = max(45 + spare * 0.4f, 67 - set.minOf { (_, q, r) -> q.second - r })
        save(); translate(0f, low); val rows = p.rows.coerceIn(4, 6); val y0 = first - TOP * ky; val high = ((p.rows * P + 1.3) * cos(TILT)).toFloat() * ky
        put(image(intArrayOf(R.drawable.rail_4_shadow, R.drawable.rail_5_shadow, R.drawable.rail_6_shadow)[rows - 4], W), 0f, y0, W, high, if (light) 1f else 0.9f); put(image(intArrayOf(R.drawable.rail_4, R.drawable.rail_5, R.drawable.rail_6)[rows - 4], W), 0f, y0, W, high)
        val drop = image(R.drawable.stone_drop, 90f); set.forEach { (_, q, r) -> val s = r / 0.16288f; put(drop, q.first - s / 2, q.second - s / 2, s, s) }; set.forEach { (c, q, r) -> stone(q.first, q.second, r, c, rest = c.inside) }
        restore(); foot(W, H - foot, p.now, at, n, step)
    }

    // ---------- tide ----------

    private class Shore(val x0: Float, val cw: Float, val top: Float, val row: Float, val half: Float, val r: Float)
    private fun shore(W: Float, top: Float, row: Float): Shore { val cw = (W - 16) / 7; return Shore(8f, cw, top, row, max(1f, Math.round(row * 0.0225f * px(100f) / 100f).toFloat()) * 100f / px(100f), snap(min(20f, min(row * 0.26f, cw * 0.36f)))) }
    /** The water up to today and the day it stops at, one geometry for both: see src/designs/sea.ts. */
    private fun Canvas.sea(W: Float, s: Shore, row: Int, column: Int) {
        val a = snap(s.x0 + column * s.cw); val b = snap(s.x0 + (column + 1) * s.cw); val y = snap(s.top + row * s.row) - s.half; val foot = snap(s.top + (row + 1) * s.row) - s.half; val x = a - s.half; val w = Path()
        if (column == 0) w.addRect(0f, 0f, W, y, Path.Direction.CW) else {
            val out = min(s.r, x / 2); val room = min(1f, (W - x) / (2 * s.r + 2 * s.half)); val into = (s.r + 2 * s.half) * room; val outer = s.r * room
            w.moveTo(0f, 0f); w.lineTo(W, 0f); w.lineTo(W, y - outer); w.arcTo(RectF(W - 2 * outer, y - 2 * outer, W, y), 0f, 90f); w.lineTo(x + into, y); w.arcTo(RectF(x, y, x + 2 * into, y + 2 * into), -90f, -90f); w.lineTo(x, foot - out); w.arcTo(RectF(x - 2 * out, foot - 2 * out, x, foot), 0f, 90f); w.lineTo(0f, foot); w.close()
        }
        drawPath(w, fill(dress.main)); drawRoundRect(a + s.half, y + 2 * s.half, b - s.half, foot, s.r, s.r, fill(CORAL))
    }
    private fun Canvas.tideCell(c: Cell, x: Float, y: Float, row: Float, cw: Float, wet: Boolean, size: Float, alpha: Float, rest: Boolean) {
        val on = c.today; val color = if (on) white else if (wet) (if (c.holiday) PALE else c.d.color?.let { legible(it, dress.main) } ?: white) else ink(c); val under = rest && c.rest.isNotEmpty(); val z = min(size, row * 0.43f)
        say(c.first.day, x, y + row * (if (under) 0.47f else 0.6f), z * if (on) 1.08f else 1f, color, if (on) dress.title else dress.strong, c.first.language, At.MIDDLE, cw - 6, spacing = -0.4f, alpha = alpha)
        if (under) rest(c, x, y + row * 0.74f, min(12.5f, row * 0.27f), cw, alpha) { if (on) white else if (wet) (if (it == "panchang") 0xFFD9CBEF.toInt() else FOAM) else dress.tone(it) }
        if (!c.inside) return; val low = y + row * 0.86f; if (c.holiday || on) box(x - 6, low - 1.5f, 12f, 3f, 1.5f, if (on) white else if (wet) PALE else dress.holiday) else c.dot(if (wet) dress.main else dress.page)?.let { dot(x, low, 2.1f, if (wet && c.plan == null) FOAM else it) }
    }
    private fun Canvas.tideWeek(W: Float, H: Float, days: List<Cell>, top: Float) {
        drawColor(dress.page); val names = min(24f, (H - top) * 0.29f); val y = top + names; val s = shore(W, y, min(H - y - 5, 74f)); val now = days.indexOfFirst { it.today }; sea(W, s, 0, now)
        week.forEachIndexed { i, n -> say(short(n), s.x0 + s.cw * (i + 0.5f), y - names * 0.27f, min(11.5f, names * 0.48f), if (n == 0) PALE else FOAM, if (i == now) dress.strong else dress.plain, at = At.MIDDLE, max = s.cw - 3) }
        days.forEachIndexed { i, c -> tideCell(c, s.x0 + s.cw * (i + 0.5f), s.top, s.row, s.cw, i < now, 21f, if (c.inside) 1f else 0.72f, true) }
    }
    private fun Canvas.tide(W: Float, H: Float, p: Page, at: LocalDateTime) {
        drawColor(dress.page); val tall = H >= 420; val top = if (tall) 78f else 64f; val step = 20f; val n = lines(H, top, p.rows.toFloat(), 42f, 3) { high(it, step) }.let { more(it, H - top - high(it, step) - 2 - 72 * p.rows, step) }; val s = shore(W, top, min((H - top - high(n, step) - 2) / p.rows, 88f))
        sea(W, s, p.row, p.column); val y = if (tall) 42f else 33f
        val wide = if (tall) corner(p, W - 18, 25f, 13f, W * 0.46f, white, dress.plain, FOAM) else others(p, W - 18, if (p.others.size > 1) 23f else 32f, 13f, W * 0.46f, FOAM, step = 15f)
        say(if (tall) p.name else "${p.name} ${p.year}", 18f, y, if (tall) 33f else 23f, white, dress.title, p.language, max = W - 50 - wide, spacing = if (tall) -1.1f else -0.6f); names(s.x0, s.cw, top - 11, 11.5f, FOAM, dress.plain, PALE)
        p.cells.forEachIndexed { i, c -> if (c != null) tideCell(c, s.x0 + s.cw * (i % 7 + 0.5f), top + s.row * (i / 7), s.row, s.cw, i < p.at, 19.5f, if (c.inside) 1f else 0.42f, c.inside) }
        foot(W, H - high(n, step), p.now, at, n, step)
    }

    // ---------- poster ----------

    private fun Canvas.posterCell(c: Cell, x: Float, y: Float, cw: Float, row: Float, size: Float, alpha: Float, rest: Boolean) {
        val under = rest && c.rest.isNotEmpty(); say(c.first.day, x, y + row * (if (under) 0.42f else 0.52f), size, ink(c), dress.plain, c.first.language, At.MIDDLE, cw - 6, spacing = -0.3f, alpha = alpha); if (under) rest(c, x, y + row * 0.735f, size * 0.7f, cw, alpha) { dress.tone(it) }
        if (!c.inside) return; if (c.holiday) { val low = y + row * (if (c.rest.size > 1) 0.88f else 0.84f); drawRect(x - 5, low, x + 5, low + 2.4f, fill(dress.holiday)) } else c.dot()?.let { dot(x, y + row * 0.865f, 1.8f, it) }
    }
    /** Today where there is no room to set it huge: red, in the line of the others. */
    private fun Canvas.posterToday(c: Cell, x: Float, y: Float, cw: Float, row: Float, size: Float) { box(x - min(cw / 2 - 2, 21f), y + 1, min(cw - 4, 42f), row - 3, 0f, dress.main); say(c.first.day, x, y + row * (if (c.rest.isEmpty()) 0.6f else 0.44f), size * 1.06f, white, dress.strong, c.first.language, At.MIDDLE, cw - 8); rest(c, x, y + row * 0.76f, size * 0.7f, cw - 4) { white } }
    private fun Canvas.poster(W: Float, H: Float, p: Page, at: LocalDateTime) {
        drawColor(dress.page); val wide = others(p, W - 18, if (p.others.size > 1) 23f else 33f, 13.5f, W * 0.5f, step = 16f); say("${p.name} ${p.year}", 18f, 33f, 18f, dress.ink, dress.title, p.language, max = W - 50 - wide, spacing = -0.4f)
        val x0 = 12f; val cw = (W - 24) / 7; val top = 62f; names(x0, cw, 55f, 11f, dress.soft, dress.plain, dress.holiday); val step = 22f; val foot = { n: Int -> if (n <= 0) 4f else 13 + step * n }; var row = 38f
        var n = (3 downTo 0).firstOrNull { H - top - row * p.rows - foot(it) - 9 >= (if (it > 0) 104 else 74) } ?: -1; n = more(n, H - top - foot(3) - 9 - 46 * p.rows - W * 0.46f, step); val big = if (n >= 0) min(H - top - row * p.rows - foot(n) - 9, W * 0.46f) else 0f
        if (n < 0) { n = (3 downTo 0).first { it == 0 || (H - top - foot(it)) / p.rows >= 37 }; row = (H - top - foot(n)) / p.rows } else row = min(58f, (H - top - foot(n) - 9 - big) / p.rows); val size = min(17f, row * 0.435f)
        var y = top
        for (w in 0 until p.rows) {
            for (i in 0..6) { val c = p.cells[w * 7 + i] ?: continue; val x = x0 + cw * (i + 0.5f); if (c.today) { if (big <= 0) posterToday(c, x, y, cw, row, size) } else posterCell(c, x, y, cw, row, size, if (c.inside) 1f else 0.3f, c.inside) }
            if (w == p.row && big > 0) { huge(W, y + row * 0.5f, big + row * 0.42f, x0 + cw * (p.column + 0.5f), p, at, y + row); y += big; if (w < p.rows - 1) rule(18f, y + row + 1, W - 18, y + row + 1, 0.7f, dress.rule); y += 4 }
            y += row
        }
        if (n > 0) { val f = H - foot(n); rule(18f, f, W - 18, f, 0.7f, dress.rule); list(p.now, minute(at), n, 18f, W - 18, f + 5, step) }
    }
    /** Today's number as large as the room allows, hung by a line from its place in the week. */
    private fun Canvas.huge(W: Float, y: Float, H: Float, from: Float, p: Page, at: LocalDateTime, clear: Float) {
        val r = t.days[p.now].reads.first(); val pen = pen(100f, dress.main, if (r.language == "english") R.font.bodoni_500 else dress.title, r.language, true); val path = Path(); pen.letterSpacing = -0.02f; pen.getTextPath(r.day, 0, r.day.length, 0f, 0f, path); val b = RectF(); path.computeBounds(b, true)
        // How far down the first ink is, for every second hundredth across, so that the line lands on the top of a figure.
        val sky = Bitmap.createBitmap(max(2, (b.width() / 2).toInt()), 60, Bitmap.Config.ARGB_8888); Canvas(sky).apply { scale(sky.width / b.width(), 60 / b.height()); translate(-b.left, -b.top); drawPath(path, fill(Color.BLACK)) }
        val ink = (0 until sky.width).mapNotNull { x -> (0 until 60).firstOrNull { Color.alpha(sky.getPixel(x, it)) > 128 }?.let { (x + 0.5f) * b.width() / sky.width to it * b.height() / 60 } }
        // What it says beside the number keeps its own room on the wider side.
        val drop = max(14f, clear - y + 3); val most = min((H - drop) / b.height(), (W - 150) / b.width()); var best = Float.MAX_VALUE; var k = most; var left = 0f; var touch = 0f
        for (z in floatArrayOf(1f, 0.93f, 0.86f, 0.79f, 0.72f)) for ((px, py) in ink) { val s = most * z; val w = b.width() * s; val l = from - px * s; val over = max(0f, max(16 - l, l + w - W + 16)); val cost = max(0f, py - 7) * 8 + abs(l + w / 2 - W / 2) * 0.35f + over * 1000 + (1 - z) * 400; if (cost < best) { best = cost; k = s; left = l; touch = py * s } }
        val top = y + drop + (H - drop - b.height() * k) / 2; rule(from, y, from, top + touch + 1, 1.6f, dress.main); dot(from, y, 3.4f, dress.main)
        path.transform(Matrix().apply { setScale(k, k); postTranslate(left - b.left * k, top - b.top * k) }); drawPath(path, fill(dress.main))
        val wide = b.width() * k; val before = left; val after = W - left - wide; val atLeft = before >= after; val room = max(before, after) - 18 - 12; if (room < 56) return; val x = if (atLeft) 18f else W - 18; val side = if (atLeft) At.LEFT else At.RIGHT; val d = t.days[p.now]; val o = other(p.now); val v = o?.now(minute(at)); val base = clear + (y + H - clear) / 2
        say(weekday(d.date), x, base - 9, 18f, dress.ink, dress.title, at = side, max = room, spacing = -0.3f); if (v != null) say("${v.number} ${v.month}", x, base + 14, 16f, tint(o), dress.strong, o.language, side, room)
        if (y + H - clear > 84) { if (d.sunrise >= 0) say("Sunrise ${time(d.sunrise)}", x, base + 35, 11.5f, dress.soft, at = side, max = room); if (d.sunset >= 0) say("Sunset ${time(d.sunset)}", x, base + 50, 11.5f, dress.soft, at = side, max = room) }
    }

    // ---------- dark matter ----------

    private class Trail(val q: Double, val a: Double, val len: Double, val h: Double, val w: Int, val f: Double); private class Speck(val q: Double, val a: Double, val h: Double, val z: Double, val f: Double)
    private val sown by lazy {
        var seed = 7919L; fun rnd(): Double { seed = seed * 48271 % 2147483647; return seed / 2147483647.0 }; fun pow(a: Double, b: Double) = Math.pow(a, b)
        val trails = List(1500) { val q = 1.16 + 3.3 * pow(rnd(), 1.25); val band = 0.35 + 0.65 * (0.5 + 0.5 * sin(q * 7.3 + sin(q * 17) * 1.4)); val a = rnd() * 2 * PI; val len = (0.14 + 1.15 * pow(rnd(), 2.4)) * pow(1.5 / q, 0.35); val h = (rnd() - 0.5) * 0.1 * q; val w = (rnd() * 4).toInt(); val f = band * (0.25 + 0.75 * pow(rnd(), 1.6)); rnd(); Trail(q, a, len, h, w, f) }
        trails to List(1800) { val q = 1.13 + 3.1 * pow(rnd(), 1.45); val loose = rnd() < 0.3; val arm = (rnd() * 4).toInt(); val a = arm * 1.5708 + Math.log(q) * 2.6 + (rnd() + rnd() + rnd() - 1.5) * (if (loose) 3.0 else 0.62); val h = (rnd() + rnd() + rnd() - 1.5) * (if (loose) 1.1 else 0.2) * q * 0.42; val z = rnd(); val f = (if (loose) 0.5 else 1.0) * (0.35 + 0.65 * rnd()); rnd(); Speck(q, a, h, z, f) }
    }
    /** The light that bends round the moon: see src/designs/trails.ts. It has faded out at [floor], and at [clear] of the width towards the left. */
    private fun Canvas.halo(x: Float, y: Float, r: Float, W: Float, H: Float, turn: Float, floor: Float, clear: Float) {
        val color = if (light) 0xFF2A2A2C.toInt() else 0xFFF3F1ED.toInt(); val strong = if (light) 0.8 else 0.95; val tilt = 0.42; val cs = cos(-20 / 57.2958); val sn = sin(-20 / 57.2958); var px = 0f; var py = 0f
        fun at(q: Double, a: Double, h: Double) { val u0 = q * cos(a); val z = q * sin(a); var u = u0; var v = -(z * tilt + h); if (z > 0) { val b = max(0.01, sqrt(u * u + v * v)); val m = (b + sqrt(b * b + 2 * z / q)) / 2 / b; u *= m; v *= m }; px = (x + r * (u * cs - v * sn)).toFloat(); py = (y + r * (u * sn + v * cs)).toFloat() }
        fun lit(q: Double, a: Double) = (1.12 - (q - 1.16) / 3.1).coerceIn(0.0, 1.0) * (0.42 + 0.58 * cos(a - 0.55).let { it * it }) * ((floor - py) / (r * 0.95)).coerceIn(0.0, 1.0) * strong
        saveLayer(RectF(0f, 0f, W, H), null); val p = fill(color).apply { style = Paint.Style.STROKE; strokeCap = Paint.Cap.ROUND; strokeJoin = Paint.Join.ROUND }; val (trails, dust) = sown; val sheets = arrayOfNulls<Path>(32)
        for (s in trails.take(1350)) { val a = s.a + turn / Math.pow(s.q, 0.9); at(s.q, a - s.len / 2, s.h); val l = s.f * lit(s.q, a - s.len / 2); if (l < 0.05) continue; val n = max(2, Math.ceil(s.len / 0.15).toInt()); val k = s.w * 8 + min(7, (l * 8).toInt()); val w = sheets[k] ?: Path().also { sheets[k] = it }; for (i in 0..n) { at(s.q, a - s.len * i / n, s.h); if (i == 0) w.moveTo(px, py) else w.lineTo(px, py) } }
        sheets.forEachIndexed { k, w -> if (w != null) { p.alpha = ((k % 8 + 1) / 8f * 0.85f * 255).toInt(); p.strokeWidth = (0.4f + k / 8 * 0.22f) * sqrt(r / 66); drawPath(w, p) } }
        p.style = Paint.Style.FILL; for (s in dust.take(1620)) { val a = s.a + turn / Math.pow(s.q, 0.9); at(s.q, a, s.h); val l = s.f * lit(s.q, a); if (l < 0.06) continue; p.alpha = (min(1.0, l) * 255).toInt(); val z = ((0.45 + s.z * s.z * 1.2) * Math.pow(r / 66.0, 0.4)).toFloat(); drawRect(px - z / 2, py - z / 2, px + z / 2, py + z / 2, p) }
        if (clear > 0) drawRect(0f, 0f, W, H, Paint().apply { shader = LinearGradient(W * clear, 0f, W * (clear + 0.32f), 0f, 0, Color.BLACK, Shader.TileMode.CLAMP); xfermode = PorterDuffXfermode(PorterDuff.Mode.DST_IN) }); restore()
    }
    private val night get() = if (light) 0xFF3E3E43.toInt() else 0xFF1F1F23.toInt()
    private fun Canvas.matterCell(c: Cell, x: Float, y: Float, cw: Float, row: Float, moons: Boolean) {
        val on = c.today; val alpha = if (c.inside) 1f else 0.38f; if (on) box(x - min(18f, cw / 2 - 1), y + 2.5f, min(36f, cw - 2), row - 4.5f, min(16f, row * 0.3f), dress.ink); val ink = if (on) dress.page.let { if (light) 0xFFF5F4F1.toInt() else 0xFF09090A.toInt() } else ink(c); val r = if (moons) min(8.2f, row * 0.155f) else 0f; val my = y + 5.5f + r
        if (moons) { if (alpha < 1) saveLayer(RectF(x - r - 3, my - r - 3, x + r + 3, my + r + 3), Paint().apply { this.alpha = (alpha * 255).toInt() }); moon(x, my, r, c.d.angle.toFloat(), if (on) (if (light) 0xFF3A3A3E.toInt() else 0xFF3C3C41.toInt()) else night, bright = 1.35f, earth = 0.1f); if (alpha < 1) restore(); if (c.holiday && c.inside) drawCircle(x, my, r + 1.8f, fill(dress.holiday).apply { style = Paint.Style.STROKE; strokeWidth = 1.1f }) }
        val under = c.rest.isNotEmpty(); val z = min(if (moons) 13.5f else 16f, row * 0.36f); val base = if (moons) (if (under) 0.705f else 0.80f) else if (under) 0.46f else 0.62f
        say(c.first.day, x, y + row * base, z, ink, if (on) dress.strong else dress.title, c.first.language, At.MIDDLE, cw - 6, spacing = -0.3f, alpha = alpha); val starts = c.begins.takeIf { c.inside && c.rest.size == 1 && row >= 40 && !on }; val low = y + row * if (moons) 0.905f else 0.79f
        if (starts != null) { val h = min(12f, row * 0.24f); val color = if (light) 0xFF00704B.toInt() else 0xFF0F7A55.toInt(); box(x - min(17f, cw / 2 - 2), low - h * 0.73f, min(34f, cw - 4), h, h / 2, color); say(starts, x, low + h * 0.03f, h * 0.7f, white, dress.strong, c.rest[0].language, At.MIDDLE, min(28f, cw - 9)) }
        else if (under) rest(c, x, low, min(10.8f, row * 0.25f), cw, alpha) { if (on) (if (it == "panchang") (if (light) 0xFFC9A6FF.toInt() else 0xFF6A2FC0.toInt()) else if (light) 0xFF6FE3B4.toInt() else 0xFF00704B.toInt()) else dress.tone(it) }
        if (c.inside && !c.holiday) c.dot(if (on) dress.ink else dress.page)?.let { if (moons) dot(x + r + 4.2f, y + 8, 1.7f, if (on && c.plan == null) ink else it) else dot(x + min(14f, cw / 2 - 5), y + 7.5f, 1.7f, if (on && c.plan == null) ink else it) }
    }
    private fun Canvas.matter(W: Float, H: Float, p: Page, at: LocalDateTime) {
        drawColor(dress.page); val d = t.days[p.now]; val x0 = 12f; val cw = (W - 24) / 7; val tall = H >= 430; val dark = if (light) 0xFF2B2B2E.toInt() else 0xFF0C0C0E.toInt(); val step = 23f; val top = if (tall) 137f else 64f
        if (tall) {
            val mx = W - 74; halo(mx, 58f, 37f, W, H, 0.6f, 118f, 0.30f); moon(mx, 58f, 37f, d.angle.toFloat(), dark, earth = if (light) 0.16f else 0.12f); val r = d.reads.first(); val v = other(p.now)
            val thin = if (r.language == "english") R.font.sora_200 else dress.plain; val wide = say(r.day, 17f, 66f, 62f, dress.ink, thin, r.language, spacing = -2f); val x = 17 + wide + 11; say(weekday(d.date), x, 38f, 15f, dress.ink, dress.strong, max = mx - 50 - x, spacing = -0.3f); v?.now(minute(at))?.let { say("${it.number} ${it.month}", x, 62f, 15f, tint(v), dress.strong, v.language, max = mx - 50 - x) }
            say("${p.name} ${p.year}", 18f, 90f, 13.5f, dress.ink, dress.title, p.language, max = W * 0.5f, spacing = -0.2f); var ox = 18f; val two = p.others.size > 1; p.others.forEach { (n, l, c) -> ox += say(n, ox, 107f, if (two) 11f else 12f, dress.tone(c), language = l, max = W * if (two) 0.34f else 0.5f) + 9 }
        } else { val wide = others(p, W - 18, if (p.others.size > 1) 23f else 33f, 13f, W * 0.48f, step = 15f); say("${p.name} ${p.year}", 18f, 33f, 17f, dress.ink, dress.title, p.language, max = W - 50 - wide, spacing = -0.4f) }
        names(x0, cw, top - 7, 10.5f, dress.soft, dress.plain, dress.holiday); val foot = { n: Int -> if (n <= 0) 8f else 11 + step * n }; val n = (3 downTo 0).first { it == 0 || (H - top - foot(it)) / p.rows >= 46 }; val row = (H - top - foot(n)) / p.rows
        p.cells.forEachIndexed { i, c -> val y = top + row * (i / 7); if (i % 7 == 0) rule(x0, y, W - x0, y, 0.6f, dress.rule); if (c != null) matterCell(c, x0 + cw * (i % 7 + 0.5f), y, cw, row, row >= 42) }
        if (n > 0) { val y = H - foot(n); rule(x0, y, W - x0, y, 0.6f, dress.rule); list(p.now, minute(at), n, 18f, W - 18, y + 5, step) }
    }

    // ---------- wall calendar ----------

    /** A name over two short lines, or null where it cannot be read at that size. */
    private fun folded(name: String, room: Float, size: Float): List<String>? {
        val words = name.substringBefore(" (").replace("-", "- ").split(' ').filter { it.isNotEmpty() }; if (words.isEmpty()) return null; fun fits(s: String) = wide(s, size, dress.strong) <= room
        val lines = mutableListOf(""); for (w in words) { val now = lines.last(); val longer = if (now.isEmpty()) w else if (now.endsWith("-")) now + w else "$now $w"; if (fits(longer)) lines[lines.lastIndex] = longer else if (now.isEmpty()) return null else if (lines.size == 2) return null else lines += w }
        return lines.takeIf { it.all(::fits) }
    }
    private fun Canvas.wallCell(c: Cell, x: Float, y: Float, cw: Float, row: Float, size: Float) {
        val on = c.today; val m = x + cw / 2; val alpha = if (c.inside) 1f else 0.34f; if (on) drawRect(snap(x), snap(y), snap(x + cw), snap(y + row), fill(dress.main)); val under = c.rest.isNotEmpty()
        val event = (c.d.events.firstOrNull { it.holiday } ?: c.mark ?: c.plan).takeIf { c.inside && !on && row >= 46 && cw >= 40 }; val starts = c.begins.takeIf { c.inside && row >= 46 && !on }; val fold = if (starts != null || event == null) null else folded(event.title, cw - 5, 7.6f); val up = starts != null || fold != null
        say(c.first.day, m, y + row * (if (under || up) 0.44f else 0.64f), size, if (on) white else ink(c), dress.title, c.first.language, At.MIDDLE, cw - 6, spacing = -0.5f, alpha = alpha); if (under) rest(c, m, y + row * (if (up) 0.655f else 0.75f), if (up) 10.8f else min(12.8f, row * 0.26f), cw, alpha) { if (on) white else dress.tone(it) }
        if (starts != null) { say(starts, m, y + row * 0.655f + 12.4f, 8.6f, dress.hijri, dress.strong, c.rest.first { it.calendar == "hijri" }.language, At.MIDDLE, cw - 7); drawRect(x + 0.35f, y + 0.5f, x + 3, y + row - 0.5f, fill(dress.hijri)) }
        fold?.forEachIndexed { i, s -> say(s, m, y + row * 0.655f + (if (fold.size == 1) 11.5f else 8.6f) + i * 7.4f, 7.6f, if (c.holiday) dress.holiday else if (c.mark != null) c.dot() ?: dress.hijri else dress.soft, dress.strong, at = At.MIDDLE) }
        if (!up && c.inside) c.dot(if (on) dress.main else dress.page)?.let { dot(x + cw - if (cw < 40) 4f else 6f, y + if (cw < 40) 4.5f else 6.5f, 1.9f, if (on) white else if (c.holiday) dress.holiday else it) }
    }
    private fun Canvas.wall(W: Float, H: Float, p: Page, at: LocalDateTime) {
        drawColor(dress.page); val tall = H >= 430; val hh = if (tall) 88f else 46f; val m = t.days[p.now].date.monthValue - 1; cover(image(HEADS[m], W), 0f, 0f, W, hh + 1, 0.6f)
        drawRect(0f, 0f, W, hh + 1, Paint().apply { shader = LinearGradient(0f, 0f, 0f, hh, 0x52141846, 0xB8141846.toInt(), Shader.TileMode.CLAMP) }); val tone = mix(0xFF000000.toInt() or MONTH_INK[m], white, 0.25f)
        if (tall) { val y = say(p.year, W - 16, 50f, 24f, tone, dress.title, p.language, At.RIGHT); say(p.name, 16f, 50f, 40f, white, dress.title, p.language, max = W - 48 - y, spacing = -0.4f, shade = true); var x = 18f; p.others.forEach { (n, l, _) -> x += say(n, x, 75f, 14f, white, language = l, max = W * 0.5f, shade = true) + 16 } }
        else { val wide = others(p, W - 14, if (p.others.size > 1) 18f else 30f, 13.5f, W * 0.48f, white, step = 17f); say("${p.name} ${p.year}", 14f, 32f, 24f, white, dress.title, p.language, max = W - 40 - wide, shade = true) }
        val bar = if (light) dress.ink else 0xFF0B0E22.toInt(); val top = hh + 22; drawRect(0f, hh, W, top, fill(bar)); val cw = W / 7; names(0f, cw, hh + 15.5f, 11.5f, white, dress.strong, 0xFFFFB700.toInt(), upper = true); val step = 18.5f
        val n = lines(H, top, p.rows.toFloat(), 44f, 3) { high(it, step) }; val foot = if (n < 0) 0f else high(n, step) + 1; val row = (H - top - foot) / p.rows; p.cells.forEachIndexed { i, c -> if (c?.today == true) Unit else if (c != null) wallCell(c, cw * (i % 7), top + row * (i / 7), cw, row, min(26f, row * 0.5f)) }
        for (i in 1..6) rule(cw * i, top, cw * i, top + row * p.rows, 0.7f, dress.rule); for (i in 1 until p.rows) rule(0f, top + row * i, W, top + row * i, 0.7f, dress.rule); if (foot > 0) rule(0f, top + row * p.rows, W, top + row * p.rows, 1.6f, if (light) dress.ink else dress.soft)
        p.cells[p.at]?.let { wallCell(it, cw * p.column, top + row * p.row, cw, row, min(26f, row * 0.5f)) }; foot(W, H - foot + 1, p.now, at, n, step, 16.5f)
    }

    // ---------- colour tiles ----------

    private val tile get() = if (light) white else 0xFF221F3B.toInt()
    private fun Canvas.tileCell(c: Cell, x: Float, y: Float, w: Float, h: Float, tint: Boolean, joined: Boolean = false) {
        val on = c.today; val off = c.holiday && c.inside; val m = x + w / 2; val alpha = if (c.inside) 1f else 0.45f; val back = if (on) dress.main else if (off) (if (light) 0xFFD3330F.toInt() else 0xFFD93F22.toInt()) else if (tint && c.inside) (if (light) TINT else TINT_DARK) else tile; val r = min(11f, h * 0.26f)
        if (!joined) box(x, y, w, h, r, back, alpha); val pale = on || off; val under = c.rest.isNotEmpty(); val starts = c.begins.takeIf { c.inside && c.rest.size == 1 && h >= 40 && !on }
        say(c.first.day, m, y + h * (if (under) 0.465f else 0.63f), min(17f, h * 0.38f), if (pale) white else ink(c, back), dress.title, c.first.language, At.MIDDLE, w - 6, spacing = -0.3f, alpha = alpha)
        if (starts != null) { val k = min(14f, h * 0.3f); box(x + 3, y + h * 0.735f - k / 2, w - 6, k, k / 2, if (light) 0xFF067350.toInt() else 0xFF0A7A58.toInt()); say(starts, m, y + h * 0.735f + k * 0.2f, k * 0.66f, white, dress.strong, c.rest[0].language, At.MIDDLE, w - 13) }
        else if (under) rest(c, m, y + h * 0.805f, min(11.8f, h * 0.27f), w, alpha, dress.strong) { if (pale) white else dress.tone(it) }; if (c.inside && !off) c.dot(back)?.let { val e = if (w < 36) 4.6f else 6.5f; dot(x + w - e, y + e, if (w < 36) 1.7f else 2f, if (on) white else it) }
    }
    private fun Canvas.tiles(W: Float, H: Float, p: Page, at: LocalDateTime) {
        drawColor(dress.page); val tall = H >= 420; val X = W - 17; val x0 = 10f; val cw = (W - 20) / 7; val gap = 3f; val top = if (tall) 64f else 60f
        val wide = if (tall) corner(p, X, 23f, 12.5f, W * 0.48f, dress.ink, dress.strong, other = dress.strong) else others(p, X, if (p.others.size > 1) 21f else 32f, 13f, W * 0.48f, face = dress.strong, step = 15f)
        say(if (tall) p.name else "${p.name} ${p.year}", 17f, if (tall) 40f else 32f, if (tall) 31f else 21f, dress.ink, dress.title, p.language, max = W - 48 - wide, spacing = if (tall) -1f else -0.5f); names(x0, cw, top - 6, 10.5f, dress.soft, dress.plain, dress.soft)
        val foot = { n: Int -> if (n == 0) 8f else 11 + 21f * n }; val open = H >= 400 && (H - top - foot(0) - 98) / p.rows >= 38; val card = if (open) 98f else 0f; val n = (3 downTo 0).first { it == 0 || (H - top - foot(it) - card) / p.rows >= (if (open) 43 else 44) }.let { more(it, H - top - foot(it) - card - 62 * p.rows, 21f) }
        val row = min((H - top - foot(n) - card) / p.rows, 76f); val start = p.cells.firstOrNull { it?.inside == true }?.hijriMonth; val tinted = p.language == "english" || t.days[p.now].reads.first().calendar != "hijri"; val m = minute(at); val first = coming(p.now, m, 1).firstOrNull()
        p.cells.forEachIndexed { i, c -> if (c == null || (c.today && open)) return@forEachIndexed; tileCell(c, x0 + cw * (i % 7) + gap / 2, top + row * (i / 7) + if (i / 7 > p.row) card else 0f, cw - gap, row - gap, tinted && c.hijriMonth != start) }
        if (open) {
            // Today's tile runs down into an open card: one shape, with a round inner corner on either side.
            val y = top + row * p.row; val cy = y + row; val a = x0 + cw * p.column + gap / 2; val b = a + cw - gap; val L = x0 + gap / 2; val R = W - x0 - gap / 2; val q = 11f; val z = 16f; val edge = 7f; val foot2 = cy + card - gap; val l = a - L < z + edge; val r = R - b < z + edge
            drawPath(Path().apply { moveTo(a + q, y); lineTo(b - q, y); arcTo(RectF(b - 2 * q, y, b, y + 2 * q), -90f, 90f); if (r) lineTo(R, cy) else { lineTo(b, cy - edge); arcTo(RectF(b, cy - 2 * edge, b + 2 * edge, cy), 180f, -90f); lineTo(R - z, cy); arcTo(RectF(R - 2 * z, cy, R, cy + 2 * z), -90f, 90f) }
                lineTo(R, foot2 - z); arcTo(RectF(R - 2 * z, foot2 - 2 * z, R, foot2), 0f, 90f); lineTo(L + z, foot2); arcTo(RectF(L, foot2 - 2 * z, L + 2 * z, foot2), 90f, 90f); if (l) lineTo(L, cy) else { lineTo(L, cy + z); arcTo(RectF(L, cy, L + 2 * z, cy + 2 * z), 180f, 90f); lineTo(a - edge, cy); arcTo(RectF(a - 2 * edge, cy - 2 * edge, a, cy), 90f, -90f) }; lineTo(a, y + q); arcTo(RectF(a, y, a + 2 * q, y + 2 * q), 180f, 90f); close() }, fill(dress.main))
            val c = p.cells[p.at]!!; tileCell(c, a, y, cw - gap, row - gap, false, joined = true); val o = other(p.now); val v = o?.now(m); moon(R - 35, cy + 33, 21f, c.d.angle.toFloat(), 0xFF17142E.toInt()); say(weekday(c.d.date), L + 15, cy + 30, 22f, white, dress.title, max = R - 76 - L, spacing = -0.6f)
            if (v != null) say("${v.number} ${v.month}", L + 15, cy + 53, 16f, white, dress.strong, o.language, max = R - 76 - L) else say(c.d.said?.date ?: "${c.d.date.dayOfMonth} ${month(c.d.date)}", L + 15, cy + 51, 14f, white, language = if (c.d.said == null) "english" else c.first.language, max = R - 76 - L)
            box(L + 10, cy + 63, R - L - 20, 24f, 9f, white, 0.2f); val far = first?.let { say(it.far, R - 20, cy + 79.5f, 12.5f, white, at = At.RIGHT, max = 130f) } ?: 0f; cut(first?.title ?: "Nothing coming up", L + 20, cy + 79.5f, 12.5f, white, dress.strong, R - L - 50 - far)
        }
        if (n > 0) list(p.now, m, n, 18f, W - 18, H - foot(n) + 1, 21f, square = true, without = if (open) first?.title else null)
    }

    // ---------- a plain week, for the designs whose days are words on a page ----------

    private fun Canvas.plainWeek(W: Float, H: Float, days: List<Cell>, top: Float) {
        drawColor(if (design == "wall" && top == 0f) dress.page else dress.page); val side = if (design == "wall") 0f else 8f; val cw = (W - 2 * side) / 7; val names = if (design == "wall") min(22f, (H - top) * 0.27f) else min(21f, (H - top) * 0.26f); val y = top + names + if (design == "wall") 0f else 1f; val row = min(H - y - (if (design == "wall") 0f else 6f), if (design == "wall") 999f else 76f)
        if (design == "wall") drawRect(0f, top, W, top + names, fill(if (light) dress.ink else 0xFF0B0E22.toInt())); val size = min(11.5f, names * 0.55f); val sunday = if (design == "wall") 0xFFFFB700.toInt() else dress.holiday
        days.forEachIndexed { i, c -> say(weekdayShort(c.d.date).let { if (design == "wall") it.uppercase() else it }, side + cw * (i + 0.5f), top + names * (if (design == "wall") 0.7f else 0.76f), size, if (design == "wall") (if (c.d.weekday == 0) sunday else white) else if (c.today) dress.ink else if (c.d.weekday == 0 && design != "tiles") sunday else dress.soft, if (design == "wall" || c.today) dress.strong else dress.plain, at = At.MIDDLE, max = cw - 3) }
        if (design == "wall") { days.forEachIndexed { i, c -> wallCell(c, cw * i, y, cw, row, min(27f, row * 0.5f)) }; for (i in 1..6) if (!days.getOrNull(i - 1)!!.today && days.getOrNull(i)?.today != true) rule(cw * i, y, cw * i, y + row, 0.7f, dress.rule) }
        else days.forEachIndexed { i, c -> val x = side + cw * (i + 0.5f); when (design) {
            "poster" -> if (c.today) posterToday(c, x, y, cw, row, min(22f, row * 0.4f)) else posterCell(c, x, y, cw, row, min(21f, row * 0.38f), if (c.inside) 1f else 0.55f, true)
            "tiles" -> tileCell(c, x - cw / 2 + 1.5f, y, cw - 3, row, false)
            else -> matterCell(c, x, y, cw, row, row >= 42) } }
    }
}
