# The whole app is a WebView shell with no reflection-heavy dependencies.
-keep class com.anaskhan.celestialcalendar.MainActivity$AndroidBridge { *; }
-keepattributes JavascriptInterface
