package com.anaskhan.celestialcalendar

import android.app.Activity
import android.content.ContentValues
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.provider.MediaStore
import android.util.Base64
import android.view.View
import android.view.ViewGroup
import android.graphics.drawable.ColorDrawable
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.Toast
import android.window.OnBackInvokedDispatcher
import java.io.File
import java.io.ByteArrayInputStream

/**
 * The whole Android app: a WebView that serves the packaged Vite build from
 * assets under a virtual https origin, so the calendar runs offline and keeps a
 * real origin for localStorage (events, settings).
 *
 * No INTERNET permission is declared, so nothing here can reach the network
 * even by accident. Where someone turns on Google Calendar, Google's own sync on
 * the phone carries the events; see PhoneCalendar.
 */
class MainActivity : Activity() {

    private lateinit var webView: WebView
    private lateinit var frame: FrameLayout
    @Volatile private var statusBar = 0f
    /** On its side: what the camera or the buttons take at the left and the right, the line to swipe on at the foot, and whether the camera is at the right. */
    @Volatile private var edges = "0,0,0,0"
    /** The day of the notification that opened the app, until the page has asked for it. */
    @Volatile private var startDate: String? = null
    /** The page chosen from the app's icon, until the page has asked for it. */
    @Volatile private var startPage: String? = null
    private val calendarWork = java.util.concurrent.Executors.newSingleThreadExecutor()
    private val calendarChanged = Runnable { tellCalendar("changed", "{}") }
    /** Android says many times over that a calendar changed while it syncs: the page is told once it is quiet. */
    private val calendarWatch = object : android.database.ContentObserver(android.os.Handler(android.os.Looper.getMainLooper())) {
        override fun onChange(selfChange: Boolean) { webView.removeCallbacks(calendarChanged); webView.postDelayed(calendarChanged, 700) }
    }
    private var fileChooserCallback: ValueCallback<Array<Uri>>? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        webView = WebView(this).apply {
            layoutParams = ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT,
            )
        }

        // targetSdk 35+ draws edge to edge. The page is kept clear of the sides, the bottom bar and
        // the keyboard by padding a frame around it: padding a WebView itself does not move the page
        // inside. Its sky runs up behind the status bar, so the page is told how tall that is.
        // On its side the page fills the whole screen, so that its colours reach every edge, and keeps clear of these by itself.
        frame = FrameLayout(this).apply {
            addView(webView)
            setOnApplyWindowInsetsListener { view, insets ->
                val one = resources.displayMetrics.density
                val side = resources.configuration.let { it.orientation == android.content.res.Configuration.ORIENTATION_LANDSCAPE && it.screenWidthDp >= 560 }
                @Suppress("DEPRECATION")
                val left = insets.systemWindowInsetLeft
                @Suppress("DEPRECATION")
                val right = insets.systemWindowInsetRight
                @Suppress("DEPRECATION")
                val bottom = insets.systemWindowInsetBottom
                // A keyboard, or three buttons, keep their place below the page. The thin line to swipe on lies over it.
                val thin = side && bottom < 40 * one
                view.setPadding(if (side) 0 else left, 0, if (side) 0 else right, if (thin) 0 else bottom)
                val camera = if (Build.VERSION.SDK_INT >= 28) insets.displayCutout else null
                val now = if (!side) "0,0,0,0" else "${left / one},${right / one},${if (thin) bottom / one else 0f},${if ((camera?.safeInsetRight ?: 0) > (camera?.safeInsetLeft ?: 0)) 1 else 0}"
                if (now != edges) {
                    edges = now
                    webView.evaluateJavascript("window.__edges?.('$now')", null)
                }
                @Suppress("DEPRECATION")
                val top = insets.systemWindowInsetTop / one
                if (top != statusBar) {
                    statusBar = top
                    webView.evaluateJavascript("document.documentElement?.style.setProperty('--status-bar','${top}px')", null)
                }
                insets
            }
        }
        setContentView(frame)
        // The phone would lay a pale strip of its own behind its three buttons, over the page's colour.
        if (Build.VERSION.SDK_INT >= 29) window.isNavigationBarContrastEnforced = false
        // The right colours from the first moment, before the page has loaded.
        // A new install opens in the light. One that was here before had the dark until it chose otherwise.
        showTheme(getPreferences(MODE_PRIVATE).getBoolean("light", !wasUpdated()))

        // Android 16 no longer calls onBackPressed for apps that target it.
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            onBackInvokedDispatcher.registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, ::goBack)
        }

        with(webView.settings) {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            allowFileAccess = false
            allowContentAccess = false
            setSupportZoom(false)
            builtInZoomControls = false
            displayZoomControls = false
            textZoom = 100
            useWideViewPort = true
            loadWithOverviewMode = false
            mediaPlaybackRequiresUserGesture = true
            cacheMode = WebSettings.LOAD_DEFAULT
        }

        // Every page scrolls by itself inside. The phone's own grey bars over it say nothing, and can flash up at an edge.
        webView.isVerticalScrollBarEnabled = false
        webView.isHorizontalScrollBarEnabled = false

        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(
                view: WebView,
                request: WebResourceRequest,
            ): WebResourceResponse? = serveAsset(request.url)

            override fun shouldOverrideUrlLoading(
                view: WebView,
                request: WebResourceRequest,
            ): Boolean {
                // Everything the app needs is local; anything else leaves the app.
                val url = request.url
                val sameOrigin = url.host == ASSET_HOST
                if (!sameOrigin) {
                    runCatching { startActivity(Intent(Intent.ACTION_VIEW, url)) }
                }
                return !sameOrigin
            }
        }

        webView.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(
                view: WebView,
                callback: ValueCallback<Array<Uri>>,
                params: FileChooserParams,
            ): Boolean {
                fileChooserCallback?.onReceiveValue(null)
                fileChooserCallback = callback
                return try {
                    startActivityForResult(params.createIntent().apply {
                        if (params.mode == FileChooserParams.MODE_OPEN_MULTIPLE) putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true)
                    }, FILE_CHOOSER_REQUEST)
                    true
                } catch (error: Exception) {
                    fileChooserCallback = null
                    false
                }
            }
        }

        // Nothing on a page is for selecting. Fields that are typed in keep their own menu.
        webView.isHapticFeedbackEnabled = false
        webView.setOnLongClickListener { webView.hitTestResult.type != WebView.HitTestResult.EDIT_TEXT_TYPE }

        startDate = intent.getStringExtra(Alerts.DATE)
        if (savedInstanceState == null) chosen(intent)
        webView.addJavascriptInterface(AndroidBridge(), "AndroidBridge")

        // Android can start the screen over before the page has come (the phone just switched on, a new letter size).
        // Nothing was kept then, and bringing nothing back left the app empty: the page is loaded as at any start.
        val kept = savedInstanceState?.let { webView.restoreState(it) }
        if (kept?.currentItem?.url?.startsWith("https://$ASSET_HOST/") != true) webView.loadUrl(START_URL)
    }

    /** An action from the app's icon: widgets are offered here, pages are opened by the page itself. */
    private fun chosen(intent: Intent) {
        val go = intent.getStringExtra("go") ?: return
        if (go == "widget") offerWidget() else startPage = go
    }

    /** Lets one of this app's widgets be chosen, and asks the home screen to take it. */
    private fun offerWidget() {
        val widgets = getSystemService(android.appwidget.AppWidgetManager::class.java)
        val all = widgets.getInstalledProvidersForPackage(packageName, null).sortedBy { w -> Widgets.kinds.indexOfFirst { it.name == w.provider.className } }
        fun byHand() = android.widget.Toast.makeText(this, "Hold an empty part of the home screen, then choose Widgets", android.widget.Toast.LENGTH_LONG).show()
        if (!widgets.isRequestPinAppWidgetSupported || all.isEmpty()) return byHand()
        val look = if (getPreferences(MODE_PRIVATE).getBoolean("light", true)) android.R.style.Theme_DeviceDefault_Light_Dialog_Alert else android.R.style.Theme_DeviceDefault_Dialog_Alert
        android.app.AlertDialog.Builder(this, look).setTitle("Add a widget").setItems(all.map { it.loadLabel(packageManager) }.toTypedArray()) { _, i ->
            if (!runCatching { widgets.requestPinAppWidget(all[i].provider, null, null) }.getOrDefault(false)) byHand()
        }.setNegativeButton("Cancel", null).show()
    }

    /** Serves `assets/www/<path>` for https://appassets.androidplatform.net/<path>. */
    private fun serveAsset(url: Uri): WebResourceResponse? {
        if (url.host != ASSET_HOST) return null

        val path = url.path?.trimStart('/').orEmpty().ifEmpty { "index.html" }
        if (path.contains("..")) return null

        return try {
            val stream = assets.open("www/$path")
            WebResourceResponse(mimeOf(path), null, 200, "OK", noStoreHeaders(), stream)
        } catch (missing: Exception) {
            // Unknown asset: answer a real 404 rather than letting the WebView hit the network.
            WebResourceResponse(
                "text/plain",
                "utf-8",
                404,
                "Not Found",
                noStoreHeaders(),
                ByteArrayInputStream(ByteArray(0)),
            )
        }
    }

    private fun noStoreHeaders(): Map<String, String> = mapOf(
        "Cache-Control" to "no-cache",
        "Access-Control-Allow-Origin" to "*",
    )

    private fun mimeOf(path: String): String = when {
        path.endsWith(".html") -> "text/html"
        path.endsWith(".js") || path.endsWith(".mjs") -> "application/javascript"
        path.endsWith(".css") -> "text/css"
        path.endsWith(".json") -> "application/json"
        path.endsWith(".svg") -> "image/svg+xml"
        path.endsWith(".png") -> "image/png"
        path.endsWith(".jpg") || path.endsWith(".jpeg") -> "image/jpeg"
        path.endsWith(".webp") -> "image/webp"
        path.endsWith(".woff2") -> "font/woff2"
        path.endsWith(".ogg") -> "audio/ogg"
        path.endsWith(".woff") -> "font/woff"
        path.endsWith(".ttf") -> "font/ttf"
        path.endsWith(".ico") -> "image/x-icon"
        else -> "application/octet-stream"
    }

    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        if (requestCode == FILE_CHOOSER_REQUEST) {
            fileChooserCallback?.onReceiveValue(
                if (resultCode == RESULT_OK) WebChromeClient.FileChooserParams.parseResult(resultCode, data) else null,
            )
            fileChooserCallback = null
            return
        }
        super.onActivityResult(requestCode, resultCode, data)
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        webView.saveState(outState)
    }

    override fun onPause() {
        super.onPause()
        contentResolver.unregisterContentObserver(calendarWatch)
        CalendarWatch.start(applicationContext)
        webView.onPause()
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        startDate = intent.getStringExtra(Alerts.DATE)
        chosen(intent)
        if (startDate != null || startPage != null) tellPage()
    }

    /** The page looks again at what is allowed, and at whether a notification asked for a day. */
    private fun tellPage() = webView.evaluateJavascript("window.dispatchEvent(new Event('app-shown'))", null)

    override fun onRequestPermissionsResult(requestCode: Int, permissions: Array<out String>, grantResults: IntArray) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        if (requestCode == ASK_PLACE) { if (mayLocate()) findPlace() else sayPlace("why:'refused'"); return }
        if (requestCode == ASK_CALENDAR) {
            // Refused for good: Android no longer asks, so only its settings can change it.
            val shut = !PhoneCalendar.allowed(this) && !calendarAsked && !shouldShowRequestPermissionRationale(android.Manifest.permission.READ_CALENDAR)
            tellCalendar("allowed", org.json.JSONObject().put("allowed", PhoneCalendar.allowed(this)).put("shut", shut).toString())
            return
        }
        if (requestCode != ASK_NOTIFY) return
        // Refused for good: Android no longer asks, so only its settings can change it.
        if (Build.VERSION.SDK_INT >= 33 && !Alerts.allowed(this) && !askedBefore && !shouldShowRequestPermissionRationale(android.Manifest.permission.POST_NOTIFICATIONS)) openNotificationSettings()
        tellPage()
    }

    private var calendarAsked = false
    private fun tellCalendar(what: String, json: String) = webView.evaluateJavascript("window.dispatchEvent(new CustomEvent('app-calendar',{detail:{what:'$what',with:$json}}))", null)

    private fun mayLocate() = checkSelfPermission(android.Manifest.permission.ACCESS_COARSE_LOCATION) == android.content.pm.PackageManager.PERMISSION_GRANTED
    private fun sayPlace(detail: String) = webView.evaluateJavascript("window.dispatchEvent(new CustomEvent('app-place',{detail:{$detail}}))", null)

    /** One rough fix: a recent one if the phone has it, otherwise a new one within twenty seconds. */
    @android.annotation.SuppressLint("MissingPermission")
    private fun findPlace() {
        val manager = getSystemService(LOCATION_SERVICE) as android.location.LocationManager
        val sources = runCatching { manager.getProviders(true) }.getOrDefault(emptyList())
        val last = sources.mapNotNull { runCatching { manager.getLastKnownLocation(it) }.getOrNull() }.maxByOrNull { it.time }
        var told = false
        fun tell(l: android.location.Location?) {
            if (told) return
            told = true
            sayPlace(if (l == null) "why:'none'" else "lat:${l.latitude},lon:${l.longitude}")
        }
        if (last != null && System.currentTimeMillis() - last.time < 30 * 60_000) return tell(last)
        val listener = object : android.location.LocationListener {
            override fun onLocationChanged(location: android.location.Location) { runCatching { manager.removeUpdates(this) }; tell(location) }
            override fun onProviderEnabled(provider: String) = Unit
            override fun onProviderDisabled(provider: String) = Unit
            @Deprecated("Called before Android 10") override fun onStatusChanged(provider: String?, status: Int, extras: Bundle?) = Unit
        }
        val asked = sources.filter { it != android.location.LocationManager.PASSIVE_PROVIDER }.count { runCatching { manager.requestLocationUpdates(it, 0L, 0f, listener, mainLooper) }.isSuccess }
        if (asked == 0) return tell(last)
        webView.postDelayed({ runCatching { manager.removeUpdates(listener) }; tell(last) }, 20_000)
    }

    private var askedBefore = false
    private fun openNotificationSettings() {
        runCatching { startActivity(Intent(android.provider.Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(android.provider.Settings.EXTRA_APP_PACKAGE, packageName)) }
    }

    override fun onResume() {
        super.onResume()
        webView.onResume()
        if (PhoneCalendar.allowed(this)) contentResolver.registerContentObserver(android.provider.CalendarContract.CONTENT_URI, true, calendarWatch)
        tellPage()
    }

    // Newer Android is handled by the back callback registered in onCreate.
    @android.annotation.SuppressLint("GestureBackNavigation")
    @Deprecated("Only called before Android 13")
    override fun onBackPressed() = goBack()

    /** Lets the page close its own sheet, drawer or dialog before the app exits. */
    private fun goBack() {
        webView.evaluateJavascript(BACK_SCRIPT) { closed -> if (closed != "true") finish() }
    }

    override fun onDestroy() {
        calendarWork.shutdown()
        webView.destroy()
        super.onDestroy()
    }

    private fun wasUpdated() = packageManager.getPackageInfo(packageName, 0).let { it.firstInstallTime < it.lastUpdateTime }

    /** [clock] is false once the page is up: from then on the page says what colour the clock is, since it may sit on the sky. */
    private fun showTheme(light: Boolean, clock: Boolean = true) {
        val color = getPreferences(MODE_PRIVATE).getInt("page", if (!light) DARK else if (wasUpdated()) LIGHT else STONE)
        window.setBackgroundDrawable(ColorDrawable(color))
        frame.setBackgroundColor(color)
        webView.setBackgroundColor(color)
        val icons = View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR or (if (clock) View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR else 0)
        @Suppress("DEPRECATION")
        window.decorView.systemUiVisibility =
            window.decorView.systemUiVisibility.let { if (light) it or icons else it and icons.inv() }
        buttons(light)
    }

    /** Dark buttons at the phone's foot over a light strip, and white ones over a dark one. Newer phones listen only to this. */
    private fun buttons(light: Boolean) {
        if (Build.VERSION.SDK_INT < 30) return
        val one = android.view.WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS
        window.insetsController?.setSystemBarsAppearance(if (light) one else 0, one)
    }

    /** Writes exported PNG/PDF files into the device's Downloads collection. */
    inner class AndroidBridge {
        /** Whether an earlier version was here before this one, so its look can be kept. */
        @JavascriptInterface
        fun wasUpdated(): Boolean = this@MainActivity.wasUpdated()

        /** Keeps the bars in step with the page's light or dark theme, now and at the next start. */
        @JavascriptInterface
        fun setTheme(light: Boolean) = runOnUiThread {
            getPreferences(MODE_PRIVATE).edit().putBoolean("light", light).apply()
            // The screen that the phone itself shows while the app starts.
            if (Build.VERSION.SDK_INT >= 31) splashScreen.setSplashScreenTheme(if (light) R.style.Theme_CelestialCalendar_Light else R.style.Theme_CelestialCalendar_Dark)
            showTheme(light, clock = false)
        }

        /** The strip behind the phone's own bar at the foot, where the page above it ends in another colour. */
        @JavascriptInterface
        fun setFoot(color: String, light: Boolean) = runOnUiThread {
            val foot = try { android.graphics.Color.parseColor(color) } catch (e: IllegalArgumentException) { return@runOnUiThread }
            frame.setBackgroundColor(foot)
            val icons = View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR
            @Suppress("DEPRECATION")
            window.decorView.systemUiVisibility = window.decorView.systemUiVisibility.let { if (light) it or icons else it and icons.inv() }
            buttons(light)
        }

        /** The page's own colour in the chosen design, such as "#000000", shown behind it now and at the next start. */
        @JavascriptInterface
        fun setPage(color: String) = runOnUiThread {
            val page = try { android.graphics.Color.parseColor(color) } catch (e: IllegalArgumentException) { return@runOnUiThread }
            getPreferences(MODE_PRIVATE).edit().putInt("page", page).apply()
            showTheme(getPreferences(MODE_PRIVATE).getBoolean("light", !wasUpdated()), clock = false)
        }

        /** Height of the status bar in page pixels. */
        @JavascriptInterface
        fun statusBar(): Float = statusBar

        /** What lies over the page's left and right edge and its foot on its side, in page pixels. */
        @JavascriptInterface
        fun edges(): String = edges

        /** White clock and icons over the sky, dark ones over a light page. */
        @JavascriptInterface
        fun setStatusIcons(dark: Boolean) = runOnUiThread {
            val flag = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR
            @Suppress("DEPRECATION")
            window.decorView.systemUiVisibility = window.decorView.systemUiVisibility.let { if (dark) it or flag else it and flag.inv() }
        }

        /** The small tap felt when a day is held. Follows the phone's own touch settings. */
        @JavascriptInterface
        fun holdFeedback() = runOnUiThread {
            window.decorView.performHapticFeedback(android.view.HapticFeedbackConstants.LONG_PRESS)
        }

        /** A light tick as the sun or a date is passed while the sky is dragged. */
        @JavascriptInterface
        fun tick() = runOnUiThread { window.decorView.performHapticFeedback(android.view.HapticFeedbackConstants.CLOCK_TICK) }

        /** Whether the phone is on silent or vibrate: the page's sounds follow it, though they play as media. */
        @JavascriptInterface
        fun isQuiet(): Boolean = (getSystemService(AUDIO_SERVICE) as android.media.AudioManager).ringerMode != android.media.AudioManager.RINGER_MODE_NORMAL

        /** Every alert still to come, soonest first. */
        @JavascriptInterface
        fun setAlerts(json: String) = Alerts.replace(applicationContext, json)

        @JavascriptInterface
        fun setWidgets(json: String) = Widgets.keep(applicationContext, json)

        /** The widgets on the home screen and what each wears, for the page's own list of them. */
        @JavascriptInterface
        fun widgets(): String = org.json.JSONArray(Widgets.here(applicationContext).map { (id, name, look) -> org.json.JSONObject().put("id", id).put("name", name).put("design", look?.design).put("mode", look?.mode?.name?.lowercase()) }).toString()

        @JavascriptInterface
        fun addWidget() = runOnUiThread { offerWidget() }

        @JavascriptInterface
        fun dressWidget(id: Int) = runOnUiThread { startActivity(WidgetDesignActivity.intent(this@MainActivity, id)) }

        @JavascriptInterface
        fun alertStatus(): String = org.json.JSONObject()
            .put("notify", Alerts.allowed(this@MainActivity)).put("exact", Alerts.exact(this@MainActivity)).put("full", Alerts.canFill(this@MainActivity)).toString()

        /** Asks Android for what alerts need: its own question where there is one, otherwise the right settings page. */
        @JavascriptInterface
        fun allowAlerts(what: String) = runOnUiThread {
            val app = Uri.parse("package:$packageName")
            when {
                what == "notify" && Build.VERSION.SDK_INT >= 33 && checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS) != android.content.pm.PackageManager.PERMISSION_GRANTED -> {
                    askedBefore = shouldShowRequestPermissionRationale(android.Manifest.permission.POST_NOTIFICATIONS)
                    requestPermissions(arrayOf(android.Manifest.permission.POST_NOTIFICATIONS), ASK_NOTIFY)
                }
                what == "notify" -> openNotificationSettings()
                what == "exact" && Build.VERSION.SDK_INT >= 31 -> runCatching { startActivity(Intent(android.provider.Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, app)) }
                what == "full" && Build.VERSION.SDK_INT >= 34 -> runCatching { startActivity(Intent(android.provider.Settings.ACTION_MANAGE_APP_USE_FULL_SCREEN_INTENT, app)) }
            }
        }

        /** Where the phone roughly is. The answer comes back as an app-place event. */
        @JavascriptInterface
        fun locate() = runOnUiThread { if (mayLocate()) findPlace() else requestPermissions(arrayOf(android.Manifest.permission.ACCESS_COARSE_LOCATION), ASK_PLACE) }

        /** Whether this app may use the phone's calendars. */
        @JavascriptInterface
        fun calendarAllowed(): Boolean = PhoneCalendar.allowed(this@MainActivity)

        /** Asks Android, once someone has turned Google Calendar on. The answer comes back as an app-calendar event. */
        @JavascriptInterface
        fun allowCalendar() = runOnUiThread {
            calendarAsked = shouldShowRequestPermissionRationale(android.Manifest.permission.READ_CALENDAR)
            requestPermissions(arrayOf(android.Manifest.permission.READ_CALENDAR, android.Manifest.permission.WRITE_CALENDAR), ASK_CALENDAR)
        }

        /** Asked and answered in the background, under the number the page gave it. */
        @JavascriptInterface
        fun calendar(id: Int, what: String, json: String) = calendarWork.execute {
            val answer = PhoneCalendar.answer(applicationContext, what, org.json.JSONObject(json)).toString()
            webView.post { tellCalendar("answer", "{\"id\":$id,\"answer\":$answer}") }
        }

        /** The same at once, for the few weeks on show when the app opens. */
        @JavascriptInterface
        fun calendarNow(what: String, json: String): String = PhoneCalendar.answer(applicationContext, what, org.json.JSONObject(json)).toString()

        /** What to keep an eye on while the app is closed: the chosen calendars, or none at all. */
        @JavascriptInterface
        fun watchCalendar(json: String) = CalendarWatch.keep(applicationContext, json)

        /** Opens one event in the phone's calendar app, its settings for this app, or the place to add an account. */
        @JavascriptInterface
        fun openCalendar(what: String, event: String, begin: String) = runOnUiThread {
            val show = when (what) {
                "event" -> Intent(Intent.ACTION_VIEW, PhoneCalendar.uri(event.toLong())).putExtra(android.provider.CalendarContract.EXTRA_EVENT_BEGIN_TIME, begin.toLong())
                "account" -> Intent(android.provider.Settings.ACTION_ADD_ACCOUNT).putExtra(android.provider.Settings.EXTRA_ACCOUNT_TYPES, arrayOf("com.google"))
                else -> Intent(android.provider.Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:$packageName"))
            }
            runCatching { startActivity(show) }.onFailure { notifyOnUi("No app on this phone can open it") }
        }

        @JavascriptInterface
        fun tryAlert(json: String) = Alerts.later(applicationContext, org.json.JSONObject(json), 5_000)

        /** The day a notification was tapped for, once. */
        @JavascriptInterface
        fun startDate(): String = startDate.orEmpty().also { startDate = null }

        /** The page that was chosen from the app's icon, once. */
        @JavascriptInterface
        fun startPage(): String = startPage.orEmpty().also { startPage = null }

        @JavascriptInterface
        fun saveFile(name: String, mimeType: String, base64: String): String {
            return try {
                val bytes = Base64.decode(base64, Base64.DEFAULT)
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    val values = ContentValues().apply {
                        put(MediaStore.MediaColumns.DISPLAY_NAME, name)
                        put(MediaStore.MediaColumns.MIME_TYPE, mimeType)
                        put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS)
                        put(MediaStore.MediaColumns.IS_PENDING, 1)
                    }
                    val resolver = contentResolver
                    val uri = resolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values)
                        ?: return "error: could not create file"
                    resolver.openOutputStream(uri)?.use { it.write(bytes) }
                    values.clear()
                    values.put(MediaStore.MediaColumns.IS_PENDING, 0)
                    resolver.update(uri, values, null, null)
                    "Downloads"
                } else {
                    val dir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS) ?: filesDir
                    File(dir, name).writeBytes(bytes)
                    "Downloads/${name}"
                }
            } catch (error: Exception) {
                notifyOnUi("Could not save $name")
                "error: ${error.message}"
            }
        }

        private var openFile: java.io.OutputStream? = null
        private var saved: Pair<Uri, String?>? = null
        private var openUri: Uri? = null

        /** A file too large to hand over at once: begun, added to piece by piece, then finished. */
        @JavascriptInterface
        fun beginFile(name: String, mimeType: String): Boolean = try {
            dropFile()
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                val values = ContentValues().apply {
                    put(MediaStore.MediaColumns.DISPLAY_NAME, name)
                    put(MediaStore.MediaColumns.MIME_TYPE, mimeType)
                    put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS)
                    put(MediaStore.MediaColumns.IS_PENDING, 1)
                }
                openUri = contentResolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values)
                openFile = openUri?.let { contentResolver.openOutputStream(it) }?.buffered(1 shl 16)
            } else {
                openFile = File(getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS) ?: filesDir, name).outputStream().buffered(1 shl 16)
            }
            openFile != null
        } catch (error: Exception) { dropFile(); false }

        @JavascriptInterface
        fun addToFile(base64: String): Boolean = try { openFile!!.write(Base64.decode(base64, Base64.DEFAULT)); true } catch (error: Exception) { dropFile(); false }

        @JavascriptInterface
        fun finishFile(): Boolean = try {
            openFile!!.close()
            openUri?.let { contentResolver.update(it, ContentValues().apply { put(MediaStore.MediaColumns.IS_PENDING, 0) }, null, null) }
            saved = openUri?.let { it to contentResolver.getType(it) }
            openFile = null; openUri = null
            true
        } catch (error: Exception) { dropFile(); false }

        /** Opens the file saved last in the app the phone uses for it. */
        @JavascriptInterface
        fun openSaved(): Boolean {
            val (uri, type) = saved ?: return false
            val show = Intent(Intent.ACTION_VIEW).setDataAndType(uri, type ?: "application/pdf").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
            return runCatching { startActivity(show) }.onFailure { notifyOnUi("No app on this phone can open it") }.isSuccess
        }

        /** Leaves nothing half-written behind. */
        @JavascriptInterface
        fun dropFile() {
            runCatching { openFile?.close() }
            openUri?.let { uri -> runCatching { contentResolver.delete(uri, null, null) } }
            openFile = null; openUri = null
        }

        private fun notifyOnUi(message: String) {
            runOnUiThread { Toast.makeText(this@MainActivity, message, Toast.LENGTH_SHORT).show() }
        }
    }

    companion object {
        private const val DARK = 0xFF000000.toInt()
        private const val LIGHT = 0xFFE8E6E1.toInt()
        private const val STONE = 0xFFE6DFD2.toInt()
        private const val ASSET_HOST = "appassets.androidplatform.net"
        private const val START_URL = "https://$ASSET_HOST/index.html"
        private const val FILE_CHOOSER_REQUEST = 4711
        private const val ASK_NOTIFY = 4712
        private const val ASK_PLACE = 4713
        private const val ASK_CALENDAR = 4714
        private const val BACK_SCRIPT =
            "(function(){try{return !!(window.__closeTopLayer && window.__closeTopLayer())}catch(e){return false}})()"
    }
}
