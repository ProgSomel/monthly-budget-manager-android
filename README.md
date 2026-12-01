# Budget Manager — Android app

Capacitor wrapper around the website in `../monthly-budget-manager`. The UI is
**not** copied into this repo: `npm run build:web` copies
`../monthly-budget-manager/frontend` into `.web/` (gitignored), builds a static
export there, and puts the result in `www/`, which Capacitor bundles into the
app. Website changes reach the app on the next build. The website repo is never
modified.

App ID: `com.progsomel.budgetmanager` (permanent once published).

## Prerequisites

- Node 18+
- JDK 21 and the Android SDK (`platforms;android-37`, `build-tools`, `platform-tools`)
  with `JAVA_HOME` and `ANDROID_HOME` set
- The backend deployed on a public **https** URL (see "Deploy the backend")

## Everyday commands

```bash
cp .env.example .env          # set API_BASE_URL once
npm install
npm run sync                  # rebuild the web UI and copy it into android/
npm run apk:debug             # → android/app/build/outputs/apk/debug/app-debug.apk
npm run aab:release           # → android/app/build/outputs/bundle/release/app-release.aab
npm run open                  # open in Android Studio (optional)
```

Before each Play upload, bump `versionCode` (and `versionName`) in
`android/app/build.gradle`.

## Deploy the backend (Render + MongoDB Atlas)

The app and website share one backend. `render.yaml` lives in the website repo.

1. **Atlas**: create a free M0 cluster at cloud.mongodb.com, add a database
   user, allow network access from `0.0.0.0/0`, and copy the connection string
   (`mongodb+srv://…/monthly-budget-manager`).
2. **Render**: New → Blueprint → choose the `monthly-budget-manager` repo.
   Enter `MONGODB_URI` (from Atlas) and `FRONTEND_ORIGIN` (your Vercel site
   URL). `JWT_SECRET` is generated for you. The app's origin
   (`https://localhost`) is always allowed by the server.
3. Check that `https://<service>.onrender.com/api/health` returns `{"ok":true}`.
4. Put that URL in `.env` as `API_BASE_URL`, and also set
   `NEXT_PUBLIC_API_BASE_URL` on Vercel so the website uses it.

The free Render plan sleeps when idle, so the first request after a while can
take about 30 seconds. Use a paid instance if that matters for a public app.

## Signing key (one time, keep it safe)

```bash
cd android
keytool -genkeypair -v -keystore upload-key.jks -alias upload \
  -keyalg RSA -keysize 2048 -validity 10000
cat > keystore.properties <<EOF
storeFile=upload-key.jks
storePassword=YOUR_PASSWORD
keyAlias=upload
keyPassword=YOUR_PASSWORD
EOF
```

Both files are gitignored. Back them up somewhere safe: without this key you
can't upload updates. Play App Signing lets you reset it, but only through
Google support.

## Publishing on Google Play

1. Register at play.google.com/console (one-time $25, identity verification).
2. Create the app with name "Budget Manager", type App, Free.
3. Fill in **App content**:
   - Privacy policy URL (required, because the app collects email and password)
   - Data safety: email (account management) and financial info (app
     functionality), sent encrypted in transit, with a way for users to request
     account deletion
   - Account deletion: Play requires a way to delete an account, both in the
     app and from a web link. The backend doesn't have this yet.
   - Ads: none. Target audience: 18+. Content rating questionnaire.
4. Store listing: short and full description, a 512×512 icon, a 1024×500
   feature graphic, and at least 2 phone screenshots.
5. **Testing → Closed testing**: upload `app-release.aab`. New personal
   developer accounts must run a closed test with at least 12 testers for 14
   continuous days before they can apply for production access.
6. After that, promote the release to **Production** and submit for review.

## App icon and splash

Put a 1024×1024 `assets/icon.png` (and optionally `assets/splash.png`) here,
then run `npm run icons`.
