package com.anaskhan.celestialcalendar

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.LinearGradient
import android.graphics.Matrix
import android.graphics.Paint
import android.graphics.RadialGradient
import android.graphics.Shader
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.graphics.drawable.RippleDrawable
import android.content.res.ColorStateList
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.view.Gravity
import android.view.View
import android.view.WindowManager
import android.widget.Button
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextClock
import android.widget.TextView
import org.json.JSONObject
import java.time.LocalTime
import kotlin.math.sin

/** An event ringing, over the lock screen: the sky of this hour, what it is, and two large buttons. */
class AlarmActivity : Activity() {
    private var alert: JSONObject? = null
    private val end = Runnable { finishAndRemoveTask() }
    private val handler = Handler(Looper.getMainLooper())

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) { setShowWhenLocked(true); setTurnScreenOn(true) }
        else @Suppress("DEPRECATION") window.addFlags(WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED or WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON)
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        show(intent)
    }

    override fun onNewIntent(intent: Intent) { super.onNewIntent(intent); show(intent) }

    private fun show(intent: Intent) {
        val a = runCatching { JSONObject(intent.getStringExtra(Alerts.ALERT)!!) }.getOrNull() ?: return finish()
        alert = a; current = this
        handler.removeCallbacks(end); handler.postDelayed(end, Alerts.RING_MS)

        val dp = resources.displayMetrics.density
        fun text(size: Float, weight: Int, words: String) = TextView(this).apply {
            text = words; textSize = size; setTextColor(Color.WHITE); gravity = Gravity.CENTER
            typeface = if (Build.VERSION.SDK_INT >= 28) Typeface.create(Typeface.DEFAULT, weight, false) else if (weight > 500) Typeface.DEFAULT_BOLD else Typeface.DEFAULT
        }
        fun button(words: String, solid: Boolean, press: () -> Unit) = Button(this).apply {
            text = words; isAllCaps = false; textSize = 19f; stateListAnimator = null
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(if (solid) 0xFF101A33.toInt() else Color.WHITE)
            background = RippleDrawable(ColorStateList.valueOf(0x33808080), GradientDrawable().apply {
                cornerRadius = 12 * dp
                if (solid) setColor(Color.WHITE) else { setColor(0x26FFFFFF); setStroke((1.5f * dp).toInt(), 0x99FFFFFF.toInt()) }
            }, null)
            layoutParams = LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, (64 * dp).toInt()).apply { topMargin = (12 * dp).toInt() }
            setOnClickListener { press() }
        }

        val column = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL; gravity = Gravity.CENTER_HORIZONTAL
            val side = (28 * dp).toInt(); setPadding(side, (64 * dp).toInt(), side, (28 * dp).toInt())
            addView(TextClock(this@AlarmActivity).apply {
                textSize = 60f; setTextColor(Color.WHITE); gravity = Gravity.CENTER
                typeface = if (Build.VERSION.SDK_INT >= 28) Typeface.create(Typeface.DEFAULT, 300, false) else Typeface.create("sans-serif-light", Typeface.NORMAL)
            })
            addView(View(this@AlarmActivity), LinearLayout.LayoutParams(1, 0, 1f))
            a.optString("emoji").takeIf { it.isNotEmpty() }?.let { addView(text(44f, 400, it)) }
            addView(text(34f, 700, a.getString("title")).apply { maxLines = 4 })
            addView(text(20f, 500, a.optString("text")).apply { setPadding(0, (8 * dp).toInt(), 0, 0) })
            a.optString("note").takeIf { it.isNotEmpty() }?.let { addView(text(16f, 400, it).apply { maxLines = 4; alpha = 0.85f; setPadding(0, (10 * dp).toInt(), 0, 0) }) }
            addView(View(this@AlarmActivity), LinearLayout.LayoutParams(1, (36 * dp).toInt()))
            addView(button("Stop", true) { Alerts.stop(this@AlarmActivity, a); finishAndRemoveTask() })
            addView(button("Remind me in 10 minutes", false) { Alerts.stop(this@AlarmActivity, a); Alerts.later(this@AlarmActivity, a); finishAndRemoveTask() })
        }
        @Suppress("DEPRECATION")
        window.decorView.systemUiVisibility = View.SYSTEM_UI_FLAG_LAYOUT_STABLE or View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN or View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
        setContentView(FrameLayout(this).apply {
            addView(SkyView(this@AlarmActivity)); addView(column)
            setOnApplyWindowInsetsListener { _, insets ->
                @Suppress("DEPRECATION")
                column.setPadding(column.paddingLeft, insets.systemWindowInsetTop + (36 * dp).toInt(), column.paddingRight, insets.systemWindowInsetBottom + (20 * dp).toInt())
                insets
            }
        })
    }

    override fun onDestroy() {
        handler.removeCallbacks(end)
        if (current === this) current = null
        super.onDestroy()
    }

    companion object {
        private var current: AlarmActivity? = null

        fun intent(c: Context, a: JSONObject): Intent = Intent(c, AlarmActivity::class.java)
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_NO_USER_ACTION).putExtra(Alerts.ALERT, a.toString())

        /** Stopped or snoozed from the notification, so the full screen goes too. */
        fun close(a: JSONObject) { current?.takeIf { it.alert?.optString("id") == a.optString("id") }?.finishAndRemoveTask() }
    }
}

/** The sky as it is at this hour: stars and a moon by night, the sun by day, with rings going out from it as it rings. */
private class SkyView(context: Context) : View(context) {
    private val hour = LocalTime.now().let { it.hour + it.minute / 60f }
    private val day = hour in 7f..17f
    private val edge = !day && (hour in 5f..7f || hour in 17f..19f)
    private val dp = resources.displayMetrics.density
    private val paint = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
    private val moon = BitmapFactory.decodeResource(resources, R.drawable.alarm_moon)
    private var sky: Shader? = null
    private val still = !android.animation.ValueAnimator.areAnimatorsEnabled()

    override fun onSizeChanged(w: Int, h: Int, oldw: Int, oldh: Int) {
        val c = when {
            day -> intArrayOf(0xFF1D4F93.toInt(), 0xFF3F7DB8.toInt(), 0xFF6C97BD.toInt())
            edge -> intArrayOf(0xFF1B2552.toInt(), 0xFF6A4A72.toInt(), 0xFFB4705A.toInt())
            else -> intArrayOf(0xFF060A18.toInt(), 0xFF111D42.toInt(), 0xFF263F70.toInt())
        }
        sky = LinearGradient(0f, 0f, 0f, h.toFloat(), c, null, Shader.TileMode.CLAMP)
    }

    override fun onDraw(canvas: Canvas) {
        val w = width.toFloat(); val h = height.toFloat(); val t = SystemClock.uptimeMillis() / 1000f
        paint.style = Paint.Style.FILL; paint.alpha = 255; paint.shader = sky; canvas.drawRect(0f, 0f, w, h, paint); paint.shader = null
        if (!day) for (i in 0 until 90) {
            paint.color = Color.WHITE
            paint.alpha = ((if (edge) 90 else 190) * (0.55f + 0.45f * if (still) 0f else sin(t * (0.6f + i % 5 * 0.2f) + i))).toInt().coerceIn(20, 255)
            canvas.drawCircle((i * 61.8f + 7) % 100 / 100 * w, (i * 37.7f + 11) % 100 / 100 * h * 0.85f, (if (i % 7 == 0) 1.6f else 0.9f) * dp, paint)
        }
        val x = w / 2; val y = h * 0.36f; val r = minOf(w * 0.17f, h * 0.09f)
        paint.style = Paint.Style.STROKE; paint.strokeWidth = 1.5f * dp; paint.color = Color.WHITE
        if (!still) for (k in 0..2) {
            val p = (t / 3.6f + k / 3f) % 1f
            paint.alpha = ((1 - p) * 110).toInt(); canvas.drawCircle(x, y, r * (1.08f + p * 1.5f), paint)
        }
        paint.style = Paint.Style.FILL; paint.alpha = 255
        if (day || edge) {
            paint.shader = RadialGradient(x, y, r, intArrayOf(0xFFFFF9E6.toInt(), 0xFFFFE6A8.toInt()), null, Shader.TileMode.CLAMP)
            canvas.drawCircle(x, y, r, paint); paint.shader = null
        } else moon?.let {
            // Only the disc of the photograph, without its corners.
            paint.shader = android.graphics.BitmapShader(it, Shader.TileMode.CLAMP, Shader.TileMode.CLAMP).apply {
                setLocalMatrix(Matrix().apply { setScale(r * 2.08f / it.width, r * 2.08f / it.height); postTranslate(x - r * 1.04f, y - r * 1.04f) })
            }
            canvas.drawCircle(x, y, r, paint); paint.shader = null
        }
        if (!still) postInvalidateDelayed(33)
    }
}
