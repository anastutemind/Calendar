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
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import java.io.File
import java.io.ByteArrayInputStream

/**
 * The whole Android app: a WebView that serves the packaged Vite build from
 * assets under a virtual https origin, so the calendar runs offline and keeps a
 * real origin for localStorage (events, settings).
 *
 * No INTERNET permission is declared, so nothing here can reach the network
 * even by accident.
 */
class MainActivity : Activity() {

    private lateinit var webView: WebView
    private var fileChooserCallback: ValueCallback<Array<Uri>>? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        webView = WebView(this).apply {
            setBackgroundColor(0xFF080C14.toInt())
            layoutParams = ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT,
            )
        }

        // targetSdk 35+ draws edge to edge; keep content clear of the bars.
        // The listener sits on the decor view because the content insets are
        // resolved there before they reach a plain WebView child.
        window.decorView.setOnApplyWindowInsetsListener { _, insets ->
            @Suppress("DEPRECATION")
            val top = insets.systemWindowInsetTop
            @Suppress("DEPRECATION")
            val bottom = insets.systemWindowInsetBottom
            webView.setPadding(0, top, 0, bottom)
            insets
        }

        setContentView(webView)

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
                    startActivityForResult(params.createIntent(), FILE_CHOOSER_REQUEST)
                    true
                } catch (error: Exception) {
                    fileChooserCallback = null
                    false
                }
            }
        }

        webView.addJavascriptInterface(AndroidBridge(), "AndroidBridge")

        if (savedInstanceState == null) {
            webView.loadUrl(START_URL)
        } else {
            webView.restoreState(savedInstanceState)
        }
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
        webView.onPause()
    }

    override fun onResume() {
        super.onResume()
        webView.onResume()
    }

    @Deprecated("Android 13+ routes back through onBackPressedDispatcher on newer shells")
    override fun onBackPressed() {
        // Let the web UI close its own sheet/drawer/modal before the app exits.
        webView.evaluateJavascript(BACK_SCRIPT) { result ->
            if (result?.trim() != "true") {
                @Suppress("DEPRECATION")
                super.onBackPressed()
            }
        }
    }

    override fun onDestroy() {
        webView.destroy()
        super.onDestroy()
    }

    /** Writes exported PNG/PDF files into the device's Downloads collection. */
    inner class AndroidBridge {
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

        private fun notifyOnUi(message: String) {
            runOnUiThread { Toast.makeText(this@MainActivity, message, Toast.LENGTH_SHORT).show() }
        }
    }

    companion object {
        private const val ASSET_HOST = "appassets.androidplatform.net"
        private const val START_URL = "https://$ASSET_HOST/index.html"
        private const val FILE_CHOOSER_REQUEST = 4711
        private const val BACK_SCRIPT =
            "(function(){try{return String(!!(window.__closeTopLayer && window.__closeTopLayer()))}catch(e){return 'false'}})()"
    }
}
