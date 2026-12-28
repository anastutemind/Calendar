# Celestial Calendar

A multi-calendar month view — Gregorian, Hijri and Panchang — with moon phases,
sunrise/sunset for your own city, per-day events, and a light/dark "observatory"
theme. Ships as a web app and as an Android app that runs entirely offline.

## What it shows

- **Three calendars at once**: Gregorian, Hijri and the Hindu Panchang. Any of them
  can lead; the others sit beneath it in the same order in every cell, and a new
  month in any calendar is highlighted on the day it begins.
- **How the dates line up**: each day has a 24-hour line showing that the Gregorian
  date changes at midnight, the Hijri date at sunset and the tithi with the moon.
- **Sky data per day**: exact moon shape, moonrise and moonset, sunrise, sunset and
  the three twilights, for the chosen place, daylight saving included.
- **New crescent**: whether it can be seen by eye, only with a telescope, or not at
  all, on the evenings that decide a Hijri month.
- **Events** on any day, repeating weekly, monthly or yearly by whichever calendar
  they belong to, so an Eid or a Purnima moves as it should.
- **Your own holidays**: paste a CSV (`date,name,type,note`) or a plain list in Settings, My
  holidays. They go into a named list, such as Goa holidays, and their dates turn red.
- **One or more calendars beside the main one**, chosen in Settings.
- **Number and colour control**: per-calendar number system (Western,
  Arabic, Urdu, Hindi), font size, weight, colour, weekday colours, picture headers.
- **Export** (in Settings): the current month as PNG or PDF, light or dark, rendered on the
  device — no server involved.

## How the dates are worked out

- **Positions**: VSOP87 for the sun, ELP2000 for the moon, on real instants
  (`src/utils/astro.ts`).
- **Hijri**: by default a month begins after the first evening the crescent can be
  seen by eye from your place (Odeh's 2004 criterion, the same as the Jantri app).
  Settings can switch to the printed Umm al-Qura calendar, and either can be moved by
  up to three days. These are calculations; the local announcement decides.
- **Panchang**: read at local sunrise with the Lahiri ayanamsa. Months take their name
  from the sun's sign at new moon, which also finds the Adhik month. Purnimanta and
  Amanta are both supported, and a tithi that misses every sunrise is reported.
- **Festivals**: only those that follow directly from the lunar day. Regional rules
  can move others, so they are left out.

## Web

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/
npm test           # calendar, sky and settings checks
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

`src/mobile/` is the phone surface: the leading calendar large, the others beneath it,
and a sheet with the full day. Swipe sideways to change month. Screens 900 px and
wider get the large grid with a side panel.

Day cells can stretch to fill the screen or be square (Settings, Display). Square cells
leave room underneath for the chosen day and the month's other key days.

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

Noto Sans for English and Arabic, Noto Nastaliq Urdu for Urdu and Tiro Devanagari
Hindi for Hindi, all under the Open Font License (`public/fonts/OFL-*.txt`). They are
self-hosted (`public/fonts`, generated into `src/fonts.css`) so the Android build
renders identically offline. `npm run fonts` rebuilds them from the installed Noto
fonts and `scripts/fonts`.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | Type-check and build the web app |
| `npm run build:android` | Build, then sync assets into the Android project |
| `npm run fonts` | Rebuild the self-hosted font set |
| `npm run export` | Headless export through the local export server |
| `npm run export:server` | Local export server (desktop only) |
