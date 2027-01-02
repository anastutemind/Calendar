package com.anaskhan.celestialcalendar

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.BitmapShader
import android.graphics.BlurMaskFilter
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.ColorMatrixColorFilter
import android.graphics.Paint
import android.graphics.Path
import android.graphics.PorterDuff
import android.graphics.PorterDuffXfermode
import android.graphics.Rect
import android.graphics.RectF
import android.graphics.Shader
import android.graphics.Typeface
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.format.TextStyle
import java.util.Locale
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sqrt

/** What the drawings take from the app: how sharp the screen is, its type and its pictures. */
interface WidgetKit {
    val density: Float
    /** The most pixels one widget's pictures may hold together. A home screen refuses more than one and a half screens of them. */
    val most: Float
    fun font(id: Int): Typeface
    /** A picture, read no larger than it is needed: about [px] wide. */
    fun image(id: Int, px: Int): Bitmap
}

class AppKit(private val c: Context) : WidgetKit {
    override val density = c.resources.displayMetrics.density
    override val most = c.resources.displayMetrics.let { 1.2f * it.widthPixels * it.heightPixels }
    private val fonts = HashMap<Int, Typeface>(); private val images = HashMap<Long, Bitmap>()
    override fun font(id: Int) = fonts.getOrPut(id) { runCatching { c.resources.getFont(id) }.getOrDefault(Typeface.DEFAULT) }
    override fun image(id: Int, px: Int): Bitmap {
        val o = BitmapFactory.Options().apply { inJustDecodeBounds = true; inScaled = false }; BitmapFactory.decodeResource(c.resources, id, o)
        var n = 1; while (o.outWidth / (n * 2) >= px) n *= 2
        return images.getOrPut(id.toLong() * 64 + n) { BitmapFactory.decodeResource(c.resources, id, BitmapFactory.Options().apply { inScaled = false; inSampleSize = n }) }
    }
}

/** What a design wears in one light: its colours, and its lettering from plain to the month's own name. */
class Dress(val page: Int, val ink: Int, val soft: Int, val hijri: Int, val panchang: Int, val holiday: Int, val rule: Int, val main: Int, val plain: Int, val strong: Int, val title: Int) {
    fun tone(calendar: String) = when (calendar) { "hijri" -> hijri; "panchang" -> panchang; else -> ink }
    companion object {
        private fun of(light: Boolean, a: List<Long>, b: List<Long>, plain: Int, strong: Int, title: Int) = (if (light) a else b).map { (it or 0xFF000000).toInt() }.let { Dress(it[0], it[1], it[2], it[3], it[4], it[5], it[6], it[7], plain, strong, title) }
        /** The app's own colours, from src/designs/palettes.ts, with the greens and reds a shade stronger where small print needs it. */
        fun of(design: String, light: Boolean): Dress = when (design) {
            "marble" -> of(light, listOf(0xE6DFD2, 0x24241F, 0x5C5A50, 0x2F5C3F, 0x694A73, 0x8F3B29, 0xC4BBAA, 0x8A5A1C), listOf(0x2B2926, 0xEFE9DC, 0xB3AB9D, 0xA9CBAB, 0xCEB6D8, 0xEDA28C, 0x4D4942, 0xD9A75C), R.font.geist_500, R.font.geist_600, R.font.geist_500)
            "tide" -> of(light, listOf(0xF3F5EF, 0x0C2F26, 0x4D6A5F, 0x2A7059, 0x6B3F94, 0xC93610, 0xD5DDD2, 0x0D5B47), listOf(0x0A1512, 0xEAF3EC, 0x96ADA2, 0x8FD3B6, 0xCBB3E6, 0xFF8A68, 0x21382F, 0x0F6B52), R.font.familjen_500, R.font.familjen_600, R.font.familjen_700)
            "poster" -> of(light, listOf(0xFFFFFF, 0x141414, 0x66645F, 0x1D7A4F, 0x7238A3, 0xCF2C0D, 0xDDDBD6, 0xF03A17), listOf(0x121212, 0xF5F3EE, 0xA19F99, 0x6FCF9B, 0xC8A5EE, 0xFF6A48, 0x333230, 0xFF4A24), R.font.instrument_500, R.font.instrument_600, R.font.instrument_600)
            "wall" -> of(light, listOf(0xFFFEF9, 0x1C2466, 0x5C6390, 0x08754A, 0x86278F, 0xD3230F, 0xC9CDE4, 0xC9281A), listOf(0x14172E, 0xF7F0DC, 0xAAB0D0, 0x5FD0A0, 0xD79AF0, 0xFF6A55, 0x333A66, 0xC9281A), R.font.anek_500, R.font.anek_700, R.font.rozha_400)
            "tiles" -> of(light, listOf(0xECEAF6, 0x17142E, 0x625E7D, 0x067350, 0x6A1FD0, 0xC42D0B, 0xDCD8ED, 0x3A4BFF), listOf(0x100E20, 0xF6F4FF, 0xAAA5CC, 0x7FF0CC, 0xC9A0FF, 0xFF7A5E, 0x3B3660, 0x4A59F5), R.font.bricolage_600, R.font.bricolage_700, R.font.bricolage_800)
            else -> of(light, listOf(0xE8E6E1, 0x121214, 0x5D5C62, 0x00704B, 0x6A2FC0, 0xBF290E, 0xCFCCC5, 0x121214), listOf(0x000000, 0xF3F1ED, 0xA2A1A6, 0x6FE3B4, 0xC9A6FF, 0xFF6A4D, 0x26262A, 0xF3F1ED), R.font.sora_400, R.font.sora_600, R.font.sora_500)
        }
    }
}

enum class At { LEFT, MIDDLE, RIGHT }

/** The tools every widget is drawn with. All lengths are in dp. */
open class WidgetPen(protected val kit: WidgetKit, protected val t: WidgetTable, /** How many pictures are handed over together. */ private val of: Int = 1) {
    protected val light = t.light; protected val dress = Dress.of(t.design, light)
    private var sharp = 1f

    /** One card with round corners, drawn as sharp as the home screen accepts. */
    fun card(w: Int, h: Int, draw: Canvas.(Float, Float) -> Unit): Bitmap {
        val d = minOf(kit.density, sqrt(kit.most / of / (w * h)), 2000f / max(w, h)); sharp = d
        val flat = Bitmap.createBitmap((w * d).toInt(), (h * d).toInt(), Bitmap.Config.ARGB_8888)
        Canvas(flat).apply { scale(d, d); draw(flat.width / d, flat.height / d) }
        val out = Bitmap.createBitmap(flat.width, flat.height, Bitmap.Config.ARGB_8888)
        Canvas(out).drawRoundRect(0f, 0f, out.width.toFloat(), out.height.toFloat(), 24 * d, 24 * d, Paint(Paint.ANTI_ALIAS_FLAG).apply { shader = BitmapShader(flat, Shader.TileMode.CLAMP, Shader.TileMode.CLAMP) })
        flat.recycle(); return out
    }
    protected fun px(dp: Float) = max(1, (dp * sharp).toInt())
    protected fun snap(x: Float) = Math.round(x * sharp) / sharp
    protected fun fill(color: Int) = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG).apply { this.color = color }
    protected fun image(id: Int, wide: Float) = kit.image(id, px(wide))

    // ---- words ----
    protected fun pen(size: Float, color: Int, face: Int, language: String = "english", digits: Boolean = false, spacing: Float = 0f) = Paint(Paint.ANTI_ALIAS_FLAG or Paint.SUBPIXEL_TEXT_FLAG).apply {
        val bold = face != dress.plain
        typeface = kit.font(when (language) {
            "urdu", "arabic" -> if (digits) (if (bold) R.font.urdu_digits_700 else R.font.urdu_digits_400) else if (language == "arabic") R.font.arabic else if (bold) R.font.nastaliq_700 else R.font.nastaliq_500
            "hindi" -> R.font.tiro; else -> face })
        textSize = size; this.color = color; if (language == "english" && spacing != 0f) letterSpacing = spacing / size
        // The digits as they are written in Hindi today, the way the app shows them.
        if (language == "hindi") fontFeatureSettings = "ss04"
    }
    private fun onlyDigits(s: String) = s.isNotEmpty() && s.all { it.isDigit() || it == '/' || it == ' ' }
    /** One line on a baseline, smaller if it would not fit; says how wide it came out. */
    protected fun Canvas.say(text: String, x: Float, y: Float, size: Float, color: Int, face: Int = dress.plain, language: String = "english", at: At = At.LEFT, max: Float = 9999f, spacing: Float = 0f, shade: Boolean = false, alpha: Float = 1f): Float {
        if (text.isEmpty()) return 0f
        val own = tongue(text, language); val p = pen(size, color, face, own, onlyDigits(text), spacing); if (alpha < 1) p.alpha = (p.alpha * alpha).toInt(); if (shade) p.setShadowLayer(3f, 0f, 0.6f, 0x80000000.toInt())
        // Nastaliq hangs lower than the English name that the place was made for, and reaches higher: at the very top of a widget it is set a little smaller instead.
        val hung = own != language && own == "urdu"; val edge = hung && y < 26f; if (edge) p.textSize *= 0.86f
        var wide = p.measureText(text); if (wide > max) { p.textSize *= max / wide; wide = p.measureText(text) }
        drawText(text, x - when (at) { At.LEFT -> 0f; At.MIDDLE -> wide / 2; At.RIGHT -> wide }, if (hung && !edge) y - p.textSize * 0.16f else y, p); return wide
    }
    /** The names of the weekdays can be in the calendar's language, wherever they stand. */
    private fun tongue(text: String, language: String) = if (language == "english" && t.weekdays?.any { text in it } == true) t.weekdaysIn else language
    /** A day with its weekday: "Fri, 15 January", or as the main calendar writes it. An English weekday beside another script keeps its own letters. */
    protected fun Canvas.dated(d: WidgetTable.Day, full: Boolean, x: Float, y: Float, size: Float, color: Int, face: Int = dress.plain, at: At = At.LEFT, max: Float = 9999f, spacing: Float = 0f): Float {
        val name = if (full) weekday(d.date) else weekdayShort(d.date); val said = d.said ?: return say("$name, ${d.date.dayOfMonth} ${month(d.date)}", x, y, size, color, face, at = at, max = max, spacing = spacing)
        val own = d.reads.first().language; if (own == "english") return say("$name, ${said.date}", x, y, size, color, face, at = at, max = max, spacing = spacing)
        if (t.weekdays != null) return say(name + (if (own == "hindi") ", " else "، ") + said.date, x, y, size, color, face, own, at, max)
        val a = wide("$name, ", size, face, spacing = spacing); val b = wide(said.date, size, face, own); val k = min(1f, max / (a + b)); val from = x - when (at) { At.LEFT -> 0f; At.MIDDLE -> (a + b) * k / 2; At.RIGHT -> (a + b) * k }
        say("$name, ", from, y, size * k, color, face, spacing = spacing); say(said.date, from + a * k, y, size * k, color, face, own); return (a + b) * k
    }
    protected fun wide(text: String, size: Float, face: Int = dress.plain, language: String = "english", spacing: Float = 0f) = if (text.isEmpty()) 0f else pen(size, 0, face, tongue(text, language), onlyDigits(text), spacing).measureText(text)
    /** Cut with an ellipsis rather than shrunk. */
    protected fun Canvas.cut(text: String, x: Float, y: Float, size: Float, color: Int, face: Int, max: Float, spacing: Float = 0f) {
        val p = pen(size, color, face, spacing = spacing); var s = text
        if (p.measureText(s) > max) { while (s.length > 1 && p.measureText("$s…") > max) s = s.dropLast(1); s = s.trimEnd() + "…" }
        drawText(s, x, y, p)
    }

    // ---- shapes ----
    protected fun Canvas.box(x: Float, y: Float, w: Float, h: Float, r: Float, color: Int, alpha: Float = 1f) = drawRoundRect(x, y, x + w, y + h, r, r, fill(color).apply { if (alpha < 1) this.alpha = (this.alpha * alpha).toInt() })
    protected fun Canvas.dot(x: Float, y: Float, r: Float, color: Int, alpha: Float = 1f) = drawCircle(x, y, r, fill(color).apply { if (alpha < 1) this.alpha = (this.alpha * alpha).toInt() })
    protected fun Canvas.rule(x: Float, y: Float, X: Float, Y: Float, w: Float, color: Int) = drawLine(x, y, X, Y, fill(color).apply { style = Paint.Style.STROKE; strokeWidth = w })
    protected fun Canvas.put(b: Bitmap, x: Float, y: Float, w: Float, h: Float, alpha: Float = 1f) = drawBitmap(b, null as Rect?, RectF(x, y, x + w, y + h), fill(Color.BLACK).apply { this.alpha = (255 * alpha).toInt() })
    /** A picture that fills its place without being stretched; [low] says which part of a taller one is shown. */
    protected fun Canvas.cover(b: Bitmap, x: Float, y: Float, w: Float, h: Float, low: Float = 0f) {
        val k = max(w / b.width, h / b.height); val sw = (w / k).toInt().coerceIn(1, b.width); val sh = (h / k).toInt().coerceIn(1, b.height); val l = (b.width - sw) / 2; val top = ((b.height - sh) * low).toInt()
        drawBitmap(b, Rect(l, top, l + sw, top + sh), RectF(x, y, x + w, y + h), fill(Color.BLACK))
    }
    protected fun mix(a: Int, b: Int, k: Float) = Color.rgb((Color.red(a) + (Color.red(b) - Color.red(a)) * k).toInt(), (Color.green(a) + (Color.green(b) - Color.green(a)) * k).toInt(), (Color.blue(a) + (Color.blue(b) - Color.blue(a)) * k).toInt())
    /** A colour of the person's own, lightened or darkened only as far as it needs to be read on [on]. */
    protected fun legible(color: Int, on: Int = dress.page, need: Double = 4.5): Int {
        fun apart(x: Int): Double { val a = Color.luminance(x) + 0.05; val b = Color.luminance(on) + 0.05; return if (a > b) a / b else b / a }
        var c = color; val to = if (Color.luminance(on) > 0.35f) Color.BLACK else Color.WHITE
        for (i in 0 until 14) { if (apart(c) >= need) break; c = mix(c, to, 0.12f) }
        return c
    }

    /** The moon as it is lit on a day. [night] is its dark side, where a little earthlight still falls. */
    protected fun Canvas.moon(x: Float, y: Float, r: Float, angle: Float, night: Int = 0xFF151B28.toInt(), glow: Boolean = false, bright: Float = 1.25f, earth: Float = 0.12f) {
        val a = ((angle % 360) + 360) % 360; val waxing = a < 180; val bulge = abs(cos(Math.toRadians(a.toDouble()))).toFloat() * r; val crescent = a < 90 || a > 270
        val photo = image(R.drawable.widget_moon, 2 * r); val ring = RectF(x - r, y - r, x + r, y + r); val p = fill(night)
        if (glow) { p.color = 0x40DCE6FF; p.maskFilter = BlurMaskFilter(r * 0.5f, BlurMaskFilter.Blur.NORMAL); drawCircle(x, y, r, p); p.maskFilter = null; p.color = night }
        drawCircle(x, y, r, p)
        save(); if (t.south) rotate(180f, x, y)
        save(); clipPath(Path().apply { addCircle(x, y, r, Path.Direction.CW) }); put(photo, x - r, y - r, 2 * r, 2 * r, earth); restore()
        val around = RectF(x - r - 2, y - r - 2, x + r + 2, y + r + 2); saveLayer(around, null)
        val lit = Path().apply { moveTo(x, y - r); arcTo(ring, -90f, 180f); arcTo(RectF(x - bulge, y - r, x + bulge, y + r), 90f, if (crescent) -180f else 180f); close() }
        // The edge of night is soft on the moon, because the ground there is lit from low down. Its outer edge stays sharp.
        clipPath(Path().apply { addCircle(x, y, r, Path.Direction.CW) })
        save(); if (!waxing) scale(-1f, 1f, x, y); drawPath(lit, fill(Color.WHITE).apply { maskFilter = BlurMaskFilter(max(0.35f, r * 0.05f), BlurMaskFilter.Blur.NORMAL) }); restore()
        drawBitmap(photo, null as Rect?, ring, fill(Color.BLACK).apply { xfermode = PorterDuffXfermode(PorterDuff.Mode.SRC_IN); if (bright != 1f) colorFilter = ColorMatrixColorFilter(floatArrayOf(bright, 0f, 0f, 0f, 0f, 0f, bright, 0f, 0f, 0f, 0f, 0f, bright, 0f, 0f, 0f, 0f, 0f, 1f, 0f)) })
        restore(); restore()
    }

    // ---- days ----
    protected fun time(m: Int): String = LocalDateTime.of(2000, 1, 1, m / 60 % 24, m % 60).let { val h = it.hour % 12; "${if (h == 0) 12 else h}:${"%02d".format(Locale.US, it.minute)} ${if (it.hour < 12) "AM" else "PM"}" }
    protected fun minute(at: LocalDateTime) = at.hour * 60 + at.minute
    protected fun weekday(d: LocalDate): String = t.weekdays?.get(0)?.get(d.dayOfWeek.value % 7) ?: d.dayOfWeek.getDisplayName(TextStyle.FULL, Locale.ENGLISH)
    protected fun weekdayShort(d: LocalDate): String = t.weekdays?.get(1)?.get(d.dayOfWeek.value % 7) ?: d.dayOfWeek.getDisplayName(TextStyle.SHORT, Locale.ENGLISH)
    protected fun month(d: LocalDate): String = d.month.getDisplayName(TextStyle.FULL, Locale.ENGLISH)
    /** The week's days by their short names, in the order the app starts them. 0 is Sunday. */
    protected val week = List(7) { (t.week + it) % 7 }
    protected fun short(weekday: Int): String = t.weekdays?.get(1)?.get(weekday) ?: java.time.DayOfWeek.of((weekday + 6) % 7 + 1).getDisplayName(TextStyle.SHORT, Locale.ENGLISH)

    /** One day on a page. */
    inner class Cell(val i: Int, val inside: Boolean, private val now: Int) {
        val d = t.days[i]; val today = i == now; val past = i < now; val first = d.reads.first(); val rest = d.reads.drop(1).take(2)
        val holiday = d.events.any { it.holiday }; val plan = d.events.firstOrNull { it.mine && !it.holiday }; val mark = d.events.firstOrNull { !it.mine && !it.holiday }
        /** The Hijri month that begins on this day, or null. */
        val begins: String? get() = rest.firstOrNull { it.calendar == "hijri" }?.let { h -> h.at.first().month.takeIf { m -> i > 0 && t.days[i - 1].reads.firstOrNull { it.calendar == "hijri" }?.at?.first()?.month != m } }
        val hijriMonth: String? get() = d.reads.firstOrNull { it.calendar == "hijri" }?.at?.first()?.month
        /** What its dot says: someone's own plan in its colour, or a day the calendars mark. */
        fun dot(on: Int = dress.page): Int? = plan?.let { it.color?.let { c -> legible(c, on, 3.0) } ?: dress.soft } ?: mark?.let { if (it.calendar == "panchang") dress.panchang else dress.hijri }
    }
    /** The main calendar's month around a day, in whole weeks. */
    protected inner class Page(val now: Int) {
        private val from = (now downTo 0).firstOrNull { t.days[it].first } ?: 0; private val to = ((now + 1)..t.days.lastIndex).firstOrNull { t.days[it].first } ?: t.days.size
        private val lead = (t.days[from].weekday - t.week + 7) % 7; val rows = (lead + to - from + 6) / 7
        val cells: List<Cell?> = List(rows * 7) { n -> (from - lead + n).takeIf { it in t.days.indices }?.let { Cell(it, it in from until to, now) } }
        val at = lead + now - from; val row = at / 7; val column = at % 7
        private val title = t.days[now]; val language = title.reads.first().language; val name = title.title; val year = title.year
        /** The months the other calendars are in meanwhile, the Hijri ones first. */
        val others: List<Triple<String, String, String>> = title.reads.drop(1).sortedBy { it.calendar != "hijri" }.take(2).map { r ->
            val all = (from until to).mapNotNull { i -> t.days[i].reads.firstOrNull { it.calendar == r.calendar }?.at?.first() }
            // The half of a lunar month is not part of its name.
            val months = all.map { if (r.calendar == "panchang") it.month.substringAfter(' ') else it.month }.distinct(); Triple(months.joinToString(" – ") + " " + all.map { it.year }.filter { it.isNotEmpty() }.distinct().joinToString(" – "), r.language, r.calendar)
        }
    }
    protected fun weekOf(now: Int): List<Cell> { val from = (now - (t.days[now].weekday - t.week + 7) % 7).coerceAtLeast(0); val month = t.days[now].title; return (from until from + 7).filter { it in t.days.indices }.map { Cell(it, t.days[it].title == month, now) } }

    enum class What { PLAN, HOLIDAY, MARK }
    protected class Next(val title: String, val far: String, val date: String, /** What the date is written in. */ val dateIn: String, val what: What, val color: Int?, val today: Boolean)
    /** What comes next, soonest first. What is over today is left out. */
    protected fun coming(now: Int, minute: Int, most: Int): List<Next> = sequence {
        for (i in now..t.days.lastIndex) for (e in t.days[i].events.sortedBy { it.at }) if (i > now || e.at < 0 || e.at >= minute) {
            val gap = i - now; val day = t.days[i].date; val clock = if (e.at >= 0) time(e.at) else ""; val said = t.days[i].said.takeIf { gap >= 2 }
            val far = when { gap == 0 -> clock.ifEmpty { "Today" }; gap == 1 -> "Tomorrow" + (if (clock.isEmpty()) "" else " $clock"); gap < 7 && t.weekdays == null -> "${weekdayShort(day)}, in $gap days"; else -> "in $gap days" }
            // "(traditional date)" and the like belong on the day's own page.
            yield(Next(listOf(e.icon, e.title.substringBefore(" (")).filter { it.isNotEmpty() }.joinToString(" "), far, if (gap < 2) clock.ifEmpty { far } else said?.date ?: "${day.dayOfMonth} ${month(day).take(3)}", if (said != null) t.days[i].reads.first().language else "english", if (e.holiday) What.HOLIDAY else if (e.mine) What.PLAN else What.MARK, if (e.mine) e.color else if (e.calendar == "panchang") dress.panchang else dress.hijri, gap == 0))
        }
    }.take(most).toList()

    /** The Hijri date, or that of the next calendar that is on. */
    protected fun lunar(now: Int): WidgetTable.Reads? = t.days[now].reads.let { all -> all.firstOrNull { it.calendar == "hijri" } ?: all.firstOrNull { it.calendar != "gregorian" } }
    /** The other calendar's date at this minute, to stand beside the main one: beside the Gregorian the Hijri one where there is one, and beside another the everyday date where that is on. */
    protected fun other(now: Int): WidgetTable.Reads? = if (t.days[now].said == null) lunar(now) else t.days[now].reads.drop(1).let { all -> all.firstOrNull { it.calendar == "gregorian" } ?: all.firstOrNull() }
    /** The colour of that date. */
    protected fun tint(r: WidgetTable.Reads?): Int = if (r?.calendar == "gregorian") dress.soft else dress.hijri

    /** For a screen reader, which cannot read a picture. */
    fun words(at: LocalDateTime, today: Int): String {
        val d = t.days[today]; val now = minute(at)
        return (listOf(weekday(d.date)) + d.reads.map { r -> r.now(now).let { "${it.number} ${it.month}" } } + d.events.map { it.title }).joinToString(", ")
    }
}
