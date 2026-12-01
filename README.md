# Budget Manager — Android app

The Android version of [Monthly Budget Manager](https://github.com/ProgSomel/monthly-budget-manager),
built with [Capacitor](https://capacitorjs.com). It's the same UI as the website
([monthly-budget-manager-weld.vercel.app](https://monthly-budget-manager-weld.vercel.app)),
packaged as a native app and talking to the same backend.

<p>
  <img src="store/screenshots/1-month-overview.png" width="180" alt="Month overview">
  <img src="store/screenshots/2-transactions.png" width="180" alt="Transactions">
  <img src="store/screenshots/3-spending-by-category.png" width="180" alt="Spending by category">
  <img src="store/screenshots/5-lent-borrowed.png" width="180" alt="Lent and borrowed">
</p>

- **App ID:** `com.progsomel.budgetmanager` (permanent once published)
- **Min Android:** 8.0 (API 26), target API 37

## How it works

This repo doesn't contain the UI code. `npm run build:web` does the following:

1. Copies `../monthly-budget-manager/frontend` into `.web/` (gitignored).
2. Adds a static-export `next.config.js` and builds it with `API_BASE_URL` baked in.
3. Copies the result into `www/`, which Capacitor bundles into the APK/AAB.
4. Adds `scripts/app-theme.js` to every page. It tells the native `AppTheme`
   plugin (`AppThemePlugin.java`) when the UI switches light/dark, so the
   status and navigation bars match.

The website repo is never modified. A change on the website appears in the app
on the next build. The app serves its UI from `https://localhost` inside the
WebView, and the backend allows that origin through CORS.

```
monthly-budget-manager/            ← website + backend (sibling repo)
monthly-budget-manager-android/    ← this repo
├── android/                Native Android project (Gradle)
├── assets/                 Source images for icons and splash screens
├── scripts/build-web.mjs   Builds the website UI into www/
├── scripts/make-icons.mjs  Renders icon, splash and store graphics
├── store/                  Play listing text, icon, feature graphic, screenshots
└── capacitor.config.json
```

## Setup

You need:

- Node 18+
- JDK 21
- The Android SDK: `platform-tools` and `platforms;android-37.0`. Gradle
  downloads the build-tools it needs.
- The website repo checked out next to this one

On macOS with Homebrew:

```bash
brew install openjdk@21
brew install --cask android-commandlinetools
export JAVA_HOME=/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home
export ANDROID_HOME=/opt/homebrew/share/android-commandlinetools
yes | sdkmanager --licenses && sdkmanager "platform-tools" "platforms;android-37.0"
```

Then, in this folder:

```bash
git clone https://github.com/ProgSomel/monthly-budget-manager ../monthly-budget-manager
cp .env.example .env              # API_BASE_URL = the deployed backend (https)
echo "sdk.dir=$ANDROID_HOME" > android/local.properties
npm install
```

## Commands

| Command | What it does |
|---|---|
| `npm run sync` | Rebuild the web UI and copy it into `android/` |
| `npm run apk:debug` | Debug APK → `android/app/build/outputs/apk/debug/app-debug.apk` |
| `npm run aab:release` | Signed Play bundle → `android/app/build/outputs/bundle/release/app-release.aab` |
| `npm run run` | Build and launch on a connected device or emulator |
| `npm run open` | Open the project in Android Studio |
| `npm run icons` | Regenerate icons, splash screens and store graphics |

Debug builds let you inspect the WebView at `chrome://inspect`.

## Release signing

Release builds are signed with an upload key that is **not** in this repo. Gradle
reads it from `android/keystore.properties`:

```properties
storeFile=upload-key.jks
storePassword=…
keyAlias=upload
keyPassword=…
```

To create a new key (only for a fresh app, since Play is tied to the existing one):

```bash
cd android
keytool -genkeypair -v -keystore upload-key.jks -alias upload \
  -keyalg RSA -keysize 2048 -validity 10000
```

`*.jks`, `keystore.properties`, `.env` and `store/reviewer-account.txt` are
gitignored. Keep a backup of the key and its passwords: losing them means
going through Google support to reset the upload key.

## Publishing an update

1. Bump `versionCode` (it must increase) and `versionName` in
   `android/app/build.gradle`.
2. Run `npm run aab:release`.
3. In the Play Console, create a new release on the track you want and upload
   `app-release.aab`.

Store listing text and the App content / Data safety answers are in
[`store/LISTING.md`](store/LISTING.md).

## Backend

The app uses the website's Express + MongoDB backend, which is hosted on Render
(`render.yaml` is in the website repo). The backend provides two things the app
depends on:

- **CORS:** it always allows `https://localhost`, the app's origin, in addition
  to `FRONTEND_ORIGIN`.
- **Account deletion:** `DELETE /api/auth/me` (password-confirmed), used by the
  in-app *Delete account* screen and by the public
  [deletion page](https://monthly-budget-manager-weld.vercel.app/account/delete)
  that Google Play requires.

The privacy policy is at
[/privacy](https://monthly-budget-manager-weld.vercel.app/privacy).

Render's free plan sleeps when idle, so the first request after a while (for
example, logging in) can take about 30 seconds.
