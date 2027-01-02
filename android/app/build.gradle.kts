import java.util.Properties

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

// The upload key never lives in this repo: keystore.properties (gitignored) or
// env vars, both read here. Without it the release bundle still builds, unsigned.
val keystoreProps = Properties().apply {
    val file = rootProject.file("keystore.properties")
    if (file.exists()) file.inputStream().use { load(it) }
}

fun secret(key: String, env: String): String? =
    keystoreProps.getProperty(key) ?: System.getenv(env)

val storePath = secret("storeFile", "CALENDAR_KEYSTORE_FILE")
val hasUploadKey = storePath != null && file(storePath).exists()

android {
    namespace = "com.anaskhan.celestialcalendar"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.anaskhan.celestialcalendar"
        minSdk = 26
        targetSdk = 36
        versionCode = 36
        versionName = "4.10.0"
        resourceConfigurations += listOf("en")
    }

    signingConfigs {
        if (hasUploadKey) {
            create("upload") {
                storeFile = file(storePath!!)
                storePassword = secret("storePassword", "CALENDAR_KEYSTORE_PASSWORD")
                keyAlias = secret("keyAlias", "CALENDAR_KEY_ALIAS") ?: "upload"
                keyPassword = secret("keyPassword", "CALENDAR_KEY_PASSWORD")
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            isShrinkResources = false
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
            if (hasUploadKey) {
                signingConfig = signingConfigs.getByName("upload")
            }
        }
        debug {
            applicationIdSuffix = ".debug"
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }

    packaging {
        // Native libraries stay uncompressed and 16 KB page aligned.
        jniLibs {
            useLegacyPackaging = false
        }
    }

    testOptions {
        unitTests {
            isIncludeAndroidResources = true
            // The tests fetch a copy of Android themselves: from Google's copy of Maven Central too, as the original often refuses GitHub's machines.
            all { it.systemProperty("robolectric.dependency.repo.url", "https://maven-central.storage-download.googleapis.com/maven2"); it.systemProperty("robolectric.dependency.repo.id", "google-copy") }
        }
    }

    androidResources {
        // The packaged web build is already minified; keep the fonts and assets intact.
        noCompress += listOf("woff2")
    }
}

/**
 * Copies the Vite build (`dist/`) into the APK's assets so the app runs with no
 * network access at all. Run `npm run build:android` at the repo root, which
 * builds the web app and then places it here under `assets/www`.
 */
val webAssetDir = layout.projectDirectory.dir("src/main/assets/www")

tasks.register<Delete>("cleanWebAssets") {
    delete(webAssetDir)
}

dependencies {
    // Deliberately none in the app: a plain Activity + WebView shell, no AndroidX needed.
    testImplementation("junit:junit:4.13.2")
    testImplementation("org.robolectric:robolectric:4.14.1")
}
