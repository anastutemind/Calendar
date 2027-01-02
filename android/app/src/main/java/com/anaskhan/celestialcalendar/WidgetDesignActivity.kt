package com.anaskhan.celestialcalendar

import android.app.Activity
import android.appwidget.AppWidgetManager
import android.content.Context
import android.content.Intent
import android.content.res.ColorStateList
import android.graphics.Bitmap
import android.graphics.Color
import android.graphics.Outline
import android.graphics.Paint
import android.graphics.drawable.ColorDrawable
import android.graphics.drawable.GradientDrawable
import android.graphics.drawable.RippleDrawable
import android.graphics.drawable.StateListDrawable
import android.os.Build
import android.os.Bundle
import android.view.Gravity
import android.view.View
import android.view.ViewOutlineProvider
import android.widget.Button
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.Switch
import android.widget.TextView
import java.time.LocalDateTime
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

/**
 * Chooses what one widget wears. The home screen opens it when a widget is put down or when it is held and changed, and so
 * does the app's own list of widgets. Left without saving, everything stays as it was.
 */
class WidgetDesignActivity : Activity() {
    private lateinit var widget: PictureWidget; private lateinit var looks: WidgetLooks; private lateinit var table: WidgetTable; private lateinit var dress: Dress; private lateinit var kit: AppKit
    private lateinit var shown: ImageView; private lateinit var same: Switch; private val small = ArrayList<ImageView>(); private val names = ArrayList<TextView>(); private val modes = ArrayList<TextView>()
    private var id = 0; private var size = 0 to 0
    /** What is chosen, kept also while the page goes with the app, so that the switch brings it back. */
    private var design = "marble"; private var mode = WidgetLook.Mode.PHONE; private var withApp = true
    private val look get() = if (withApp) null else WidgetLook(design, mode)
    private fun dp(x: Float) = (x * resources.displayMetrics.density).roundToInt()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        id = intent.getIntExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, AppWidgetManager.INVALID_APPWIDGET_ID); val answer = Intent().putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, id)
        setResult(RESULT_CANCELED, answer)
        // Any app may open this page, so it only works for a widget that is there and is this app's.
        widget = Widgets.of(this, id) ?: return finish()
        // Before the app was ever opened there is nothing to show yet: the widget says so itself.
        table = Widgets.Tables(this).of(null)?.takeIf { it.at(LocalDateTime.now().toLocalDate()) != null } ?: run { setResult(RESULT_OK, answer); return finish() }
        looks = WidgetLooks(this, widget.javaClass); size = widget.room(AppWidgetManager.getInstance(this).getAppWidgetOptions(id)); dress = Dress.of(table.design, table.light); kit = AppKit(this)
        val now = looks.of(id); withApp = now == null; design = now?.design ?: table.design; mode = now?.mode ?: if (table.light) WidgetLook.Mode.LIGHT else WidgetLook.Mode.DARK
        savedInstanceState?.let { withApp = it.getBoolean("app"); design = it.getString("design", design); mode = WidgetLook.Mode.valueOf(it.getString("mode", mode.name)) }
        setContentView(page(looks.fresh(id)) { looks.keep(id, look); val (w, i) = widget to id; val c = applicationContext; Widgets.later { AppWidgetManager.getInstance(c)?.let { m -> w.show(c, m, intArrayOf(i), Widgets.Tables(c)) } }; setResult(RESULT_OK, answer); finish() }); bars()
        mark(); draw(); thumbs()
    }
    override fun onSaveInstanceState(o: Bundle) { super.onSaveInstanceState(o); if (::table.isInitialized) { o.putBoolean("app", withApp); o.putString("design", design); o.putString("mode", mode.name) } }

    /** The page's own colour runs behind the phone's bars, whose signs are dark on a light page. Asked for once the page is there: making it puts the theme's own answers back. */
    @Suppress("DEPRECATION")
    private fun bars() {
        window.setBackgroundDrawable(ColorDrawable(dress.page)); window.statusBarColor = Color.TRANSPARENT; window.navigationBarColor = if (Build.VERSION.SDK_INT >= 29) Color.TRANSPARENT else dress.page; if (Build.VERSION.SDK_INT >= 29) window.isNavigationBarContrastEnforced = false
        window.decorView.systemUiVisibility = View.SYSTEM_UI_FLAG_LAYOUT_STABLE or View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN or View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION or if (table.light) View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR or View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR else 0
    }

    private val surface get() = tinge(if (table.light) 0.5f else 0.09f)
    private fun tinge(k: Float): Int { val of = { c: Int -> (c + (255 - c) * k).roundToInt() }; return if (dress.page == Color.WHITE) 0xFFF1F0EC.toInt() else Color.rgb(of(Color.red(dress.page)), of(Color.green(dress.page)), of(Color.blue(dress.page))) }
    private fun shape(color: Int, r: Float) = GradientDrawable().apply { setColor(color); cornerRadius = dp(r).toFloat() }
    private fun pressed(color: Int, r: Float) = RippleDrawable(ColorStateList.valueOf(dress.ink and 0x24FFFFFF), shape(color, r), shape(Color.WHITE, r))
    private fun text(words: String, sp: Float, face: Int, color: Int = dress.ink) = TextView(this).apply { text = words; textSize = sp; typeface = kit.font(face); setTextColor(color); includeFontPadding = false }
    private fun line(w: Int = -1, h: Int = -2, top: Float = 0f) = LinearLayout.LayoutParams(w, h).apply { topMargin = dp(top) }

    @Suppress("DEPRECATION")
    private fun page(fresh: Boolean, keep: () -> Unit): View {
        val side = 18f; val column = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; clipChildren = false; clipToPadding = false }
        column.addView(text("Widget design", 28f, dress.title).apply { letterSpacing = -0.02f; if (Build.VERSION.SDK_INT >= 28) isAccessibilityHeading = true }, line(top = 22f))

        // As large as on the home screen where the page has the room, and smaller where it has not.
        shown = ImageView(this).apply { scaleType = ImageView.ScaleType.FIT_CENTER; adjustViewBounds = true; elevation = dp(6f).toFloat(); contentDescription = "How the widget will look"
            outlineProvider = object : ViewOutlineProvider() { override fun getOutline(v: View, o: Outline) { val d = (v as ImageView).drawable ?: return; val k = min(v.width / d.intrinsicWidth.toFloat(), v.height / d.intrinsicHeight.toFloat()); val w = (d.intrinsicWidth * k).toInt(); val h = (d.intrinsicHeight * k).toInt(); val x = (v.width - w) / 2; val y = (v.height - h) / 2; o.setRoundRect(x, y, x + w, y + h, 24f / size.first * w); o.alpha = 0.55f } } }
        val stage = object : FrameLayout(this) { override fun onMeasure(w: Int, h: Int) = super.onMeasure(w, MeasureSpec.makeMeasureSpec(max(MeasureSpec.getSize(h).takeIf { MeasureSpec.getMode(h) != MeasureSpec.UNSPECIFIED } ?: 0, min(dp(size.second.toFloat()), dp(140f))), MeasureSpec.EXACTLY)) }.apply { clipChildren = false
            addView(object : FrameLayout(context) { override fun onMeasure(w: Int, h: Int) { val W = MeasureSpec.getSize(w); val H = MeasureSpec.getSize(h); val k = min(1f, min(W / dp(size.first.toFloat()).toFloat(), H / dp(size.second.toFloat()).toFloat())); super.onMeasure(MeasureSpec.makeMeasureSpec((dp(size.first.toFloat()) * k).toInt(), MeasureSpec.EXACTLY), MeasureSpec.makeMeasureSpec((dp(size.second.toFloat()) * k).toInt(), MeasureSpec.EXACTLY)) } }.apply { clipChildren = false; addView(shown, FrameLayout.LayoutParams(-1, -1)) }, FrameLayout.LayoutParams(-2, -2, Gravity.CENTER)) }
        column.addView(stage, LinearLayout.LayoutParams(-1, 0, 1f).apply { topMargin = dp(16f); bottomMargin = dp(18f) })

        same = Switch(this).apply {
            text = "Same as the app"; textSize = 16f; typeface = kit.font(dress.strong); setTextColor(dress.ink); background = pressed(surface, 18f); setPadding(dp(18f), dp(8f), dp(14f), dp(8f)); minHeight = dp(58f); showText = false
            val on = if (dress.main == dress.page) dress.ink else dress.main
            thumbDrawable = StateListDrawable().apply { val knob = { c: Int -> GradientDrawable().apply { shape = GradientDrawable.OVAL; setColor(c); setSize(dp(28f), dp(28f)); setStroke(dp(4f), Color.TRANSPARENT) } }; addState(intArrayOf(android.R.attr.state_checked), knob(if (Color.luminance(on) > 0.6f) dress.page else Color.WHITE)); addState(intArrayOf(), knob(if (table.light) Color.WHITE else dress.soft)) }
            trackDrawable = StateListDrawable().apply { val way = { c: Int -> GradientDrawable().apply { cornerRadius = dp(14f).toFloat(); setColor(c); setSize(dp(50f), dp(28f)) } }; addState(intArrayOf(android.R.attr.state_checked), way(on)); addState(intArrayOf(), way(if (table.light) blend(dress.page, dress.soft, 0.45f) else tinge(0.22f))) }
            switchMinWidth = dp(50f); isChecked = withApp; setOnCheckedChangeListener { _, yes -> if (yes != withApp) { withApp = yes; if (yes) { design = table.design; mode = if (table.light) WidgetLook.Mode.LIGHT else WidgetLook.Mode.DARK }; mark(); draw(); thumbs() } }
        }
        column.addView(same, line())

        val row = LinearLayout(this).apply { clipChildren = false }; val cell = (resources.displayMetrics.widthPixels - 2 * dp(side)) / 6f
        val widest = Paint().apply { typeface = kit.font(dress.strong); textSize = 100f }.measureText("Dark matter"); val sp = min(12.5f * resources.configuration.fontScale, cell * 0.98f / widest * 100 / resources.displayMetrics.density)
        WidgetLook.DESIGNS.forEachIndexed { i, name ->
            val w = (cell - dp(8f)).toInt(); val frame = ImageView(this).apply { setPadding(dp(3.5f), dp(3.5f), dp(3.5f), dp(3.5f)); scaleType = ImageView.ScaleType.FIT_XY }; small += frame
            val label = text(NAMES[i], 12f, dress.plain).apply { setTextSize(android.util.TypedValue.COMPLEX_UNIT_DIP, sp); gravity = Gravity.CENTER; maxLines = 1 }; names += label
            row.addView(LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; gravity = Gravity.CENTER_HORIZONTAL; clipChildren = false; addView(frame, LinearLayout.LayoutParams(w, (w * 500f / 344).toInt())); addView(label, line(h = -2, top = 6f)); contentDescription = NAMES[i]; isFocusable = true; setOnClickListener { design = name; own() } }, LinearLayout.LayoutParams(0, -2, 1f))
        }
        column.addView(row, line(top = 14f))

        val bar = LinearLayout(this).apply { background = shape(surface, 16f); setPadding(dp(4f), dp(4f), dp(4f), dp(4f)) }
        listOf("As the phone" to WidgetLook.Mode.PHONE, "Light" to WidgetLook.Mode.LIGHT, "Dark" to WidgetLook.Mode.DARK).forEach { (words, m) -> val b = text(words, 15f, dress.strong).apply { gravity = Gravity.CENTER; minHeight = dp(44f); setPadding(dp(4f), dp(4f), dp(4f), dp(4f)); isFocusable = true; setOnClickListener { mode = m; own() } }; modes += b; bar.addView(b, LinearLayout.LayoutParams(0, -1, if (m == WidgetLook.Mode.PHONE) 1.3f else 1f)) }
        column.addView(bar, line(top = 14f))
        val done = (Button(this, null, 0).apply { text = if (fresh) "Add widget" else "Save"; textSize = 17f; isAllCaps = false; typeface = kit.font(dress.strong); setTextColor(dress.page); gravity = Gravity.CENTER; background = RippleDrawable(ColorStateList.valueOf(dress.page and 0x33FFFFFF), shape(dress.ink, 18f), null); minHeight = dp(58f); isClickable = true; isFocusable = true; setOnClickListener { keep() } })

        // The button stays in sight; where letters are large, what is above it scrolls.
        val scroll = ScrollView(this).apply { isFillViewport = true; isVerticalScrollBarEnabled = false; clipToPadding = false; setPadding(dp(side), 0, dp(side), 0); addView(column, FrameLayout.LayoutParams(-1, -2)) }
        return LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; addView(scroll, LinearLayout.LayoutParams(-1, 0, 1f)); addView(done, line().apply { setMargins(dp(side), dp(14f), dp(side), dp(14f)) })
            setOnApplyWindowInsetsListener { v, n -> v.setPadding(n.systemWindowInsetLeft, n.systemWindowInsetTop, n.systemWindowInsetRight, n.systemWindowInsetBottom); n } }
    }
    private fun blend(a: Int, b: Int, k: Float) = Color.rgb((Color.red(a) + (Color.red(b) - Color.red(a)) * k).roundToInt(), (Color.green(a) + (Color.green(b) - Color.green(a)) * k).roundToInt(), (Color.blue(a) + (Color.blue(b) - Color.blue(a)) * k).roundToInt())

    /** Something was chosen, so the widget no longer goes with the app. */
    private fun own() { withApp = false; same.isChecked = false; mark(); draw(); thumbs() }

    private fun mark() {
        small.forEachIndexed { i, v -> val on = WidgetLook.DESIGNS[i] == design; v.background = if (on) GradientDrawable().apply { cornerRadius = dp(11f).toFloat(); setStroke(dp(2f), dress.ink) } else null; names[i].apply { setTextColor(if (on) dress.ink else dress.soft); typeface = kit.font(if (on) dress.strong else dress.plain) }; (v.parent as View).isSelected = on }
        modes.forEachIndexed { i, v -> val on = WidgetLook.Mode.entries[i] == mode; v.background = if (on) pressed(dress.ink, 12f) else pressed(Color.TRANSPARENT, 12f); v.setTextColor(if (on) dress.page else dress.soft); v.isSelected = on }
    }

    private var turn = 0
    /** The widget itself, as the home screen will have it. */
    private fun draw() { val asked = ++turn; val l = look; val c = applicationContext; val (w, h) = size; val p = widget
        Widgets.later { if (asked != turn) return@later; val at = LocalDateTime.now(); val t = Widgets.Tables(this).of(l) ?: return@later; val b = p.picture(AppKit(c), t, w, h, at, t.at(at.toLocalDate()) ?: return@later); runOnUiThread { if (asked == turn && !isDestroyed) { shown.setImageBitmap(b); shown.invalidateOutline() } } } }
    private var drawn: WidgetLook.Mode? = null
    /** The six designs small, in the light that is chosen. */
    private fun thumbs() { val m = mode; if (drawn == m) return; drawn = m; val c = applicationContext
        // Drawn twice as fine as they are shown, and no finer.
        val less = object : WidgetKit by AppKit(c) { override val density = max(0.5f, small[0].layoutParams.width / 344f * 1.6f) }
        WidgetLook.DESIGNS.forEachIndexed { i, d -> Widgets.later { if (drawn != m) return@later; val at = LocalDateTime.now(); val t = Widgets.Tables(this).of(WidgetLook(d, m)) ?: return@later; val b: Bitmap = FullWidget().picture(less, t, 344, 500, at, t.at(at.toLocalDate()) ?: return@later); runOnUiThread { if (drawn == m && !isDestroyed) small[i].setImageBitmap(b) } } } }

    companion object {
        val NAMES = listOf("Marbles", "Tide", "Poster", "Dark matter", "Wall", "Tiles")
        fun intent(c: Context, id: Int): Intent = Intent(c, WidgetDesignActivity::class.java).putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, id)
    }
}
