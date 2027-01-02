package com.anaskhan.celestialcalendar

import android.content.Context

/** What one widget was asked to wear, whatever the app itself wears. [design] goes by the page's own name for it. */
data class WidgetLook(val design: String, val mode: Mode) {
    enum class Mode { PHONE, LIGHT, DARK }
    companion object { val DESIGNS = listOf("marble", "tide", "poster", "matter", "wall", "tiles") }
}

/**
 * The choice made for each widget of one [kind] on the home screen. One with none, as all were at first, goes with the app.
 * Kinds are kept apart because on a new phone each is given its new numbers in turn, and one's new may be another's old.
 */
class WidgetLooks(context: Context, private val kind: Class<*>) {
    private val prefs = context.getSharedPreferences("widget_looks", Context.MODE_PRIVATE)
    private fun key(id: Int) = "${kind.simpleName} $id"

    fun of(id: Int): WidgetLook? = prefs.getString(key(id), null)?.split(" ")?.let { kept ->
        if (kept[0] !in WidgetLook.DESIGNS) return null
        WidgetLook(kept[0], WidgetLook.Mode.entries.find { it.name == kept.getOrNull(1) } ?: WidgetLook.Mode.PHONE)
    }

    /** Null puts the widget back with the app. */
    fun keep(id: Int, choice: WidgetLook?) = prefs.edit().apply { if (choice == null) remove(key(id)) else putString(key(id), "${choice.design} ${choice.mode.name}") }.apply()

    fun forget(ids: IntArray) = prefs.edit().apply { ids.forEach { remove(key(it)) } }.apply()

    /** On a new phone the widgets come back under other numbers. */
    fun move(old: IntArray, new: IntArray) {
        val kept = old.map { prefs.getString(key(it), null) }
        prefs.edit().apply { old.forEach { remove(key(it)) }; new.forEachIndexed { i, id -> kept.getOrNull(i)?.let { putString(key(id), it) } } }.apply()
    }
}
