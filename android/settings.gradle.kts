pluginManagement {
    repositories {
        google()
        maven("https://maven-central.storage-download.googleapis.com/maven2") // Google's copy: Maven Central often refuses GitHub's machines
        mavenCentral()
        gradlePluginPortal()
    }
}

dependencyResolutionManagement {
    repositories {
        google()
        maven("https://maven-central.storage-download.googleapis.com/maven2") // Google's copy: Maven Central often refuses GitHub's machines
        mavenCentral()
    }
}

rootProject.name = "CelestialCalendar"
include(":app")
