# Celestial Calendar

A multi-calendar month view — Gregorian, Hijri and Panchang — with moon phases,
sunrise/sunset for your own city, per-day events, and a light/dark "observatory"
theme. Ships as a web app and as an Android app that runs entirely offline.

## What it shows

- **Three calendars at once**: Gregorian, Hijri (with moon-sighting adjustment)
  and the Hindu Panchang (tithi, nakshatra, yoga, karana, masa, samvat).
- **Sky data per day**: moon phase and illumination, sunrise and sunset computed
  from the chosen location (VSOP87 / ELP2000 in `src/utils`).
- **Events** on any day, with yearly, monthly and weekly repetition.
- **Typography and colour control**: per-calendar number system (Western,
  Arabic, Urdu, Hindi), font size, weight, colour, cell position, weekday
  colours, picture headers.
- **Export**: the current month as PNG or PDF, light or dark, rendered on the
  device — no server involved.

## Web

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/
```

## Android

The phone build is a WebView shell (`android/`) that serves the Vite build from
app assets under `https://appassets.androidplatform.net`, so the app needs **no
INTERNET permission** and works with the radio off.

```bash
npm run build:android            # build the web app, copy dist/ into android/app/src/main/assets/www
cd android
./gradlew assembleDebug          # app/build/outputs/apk/debug/app-debug.apk
./gradlew bundleRelease          # app/build/outputs/bundle/release/app-release.aab
```

Requires JDK 17+ and the Android SDK with `platforms;android-36` and
`build-tools;36.0.0` (Play requires API 36 for new apps since August 2026). Point
the build at the SDK with `android/local.properties` (`sdk.dir=/path/to/sdk`).

### Phone layout

`src/mobile/` is the phone surface: a single month grid with large day numbers,
Hijri underneath, event dots, and a tap-through sheet carrying the Panchang, sun
and moon detail plus that day's events. Screens 900 px and wider still get the
original multi-calendar desktop grid.

### Signing

The upload key never enters this repo. Create `android/keystore.properties`
(gitignored) or set the matching environment variables:

```properties
storeFile=/absolute/path/upload.jks
storePassword=...
keyAlias=upload
keyPassword=...
```

Environment equivalents: `CALENDAR_KEYSTORE_FILE`, `CALENDAR_KEYSTORE_PASSWORD`,
`CALENDAR_KEY_ALIAS`, `CALENDAR_KEY_PASSWORD`. Without them `bundleRelease`
still builds, unsigned.

## Fonts

Fonts are self-hosted (`public/fonts`, generated into `src/fonts.css`) so the
Android build renders identically offline. Regenerate with `npm run fonts`.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | Type-check and build the web app |
| `npm run build:android` | Build, then sync assets into the Android project |
| `npm run fonts` | Re-download and self-host the font set |
| `npm run export` | Headless export through the local export server |
| `npm run export:server` | Local export server (desktop only) |
