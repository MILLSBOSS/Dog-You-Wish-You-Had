# The Dog You Wish You Had

A family dog app for iPhone, iPad and Android.

- **Dog duty:** add each kid and give them days and times to walk, play with, train or let out the dog (15 minutes, or any length). The Today screen shows who's up, has a timer and a Done button, and a weekly scoreboard of who did their share.
- **Alarms:** in the phone app, pick who uses the phone and turn on alarms. It goes off 10 minutes before and at each of their dog-duty times, every week. The website version gives each kid a calendar file with the same reminders instead.
- **Training:** 32 lessons from puppy to adult, grouped into 16 topics (barking and howling, crate and kennel, not listening, chewing, jumping, nipping, leash pulling, running off, potty, home alone, digging and escaping, food stealing and guarding, kids and family safety, fear, too much energy, basic commands). Pick your dog's breed (about 70, or two for a mixed breed) and age, and every lesson adds steps for that breed mix and age stage.
- **Parent lock:** set a parent PIN on the Dog duty tab. Kids can still pick their name for alarms, use the timer and tap Done, but can't change the schedule, kids or dog. The PIN goes along with the family code, so kids' phones are locked too. Enter the PIN to unlock and make changes.
- **Copy to another phone:** the app keeps the schedule on the phone. Use "Show family code" on the Dog duty tab and paste it into the app on another phone to copy the dog, kids and schedule.

---

## 📱 Use it on iPhone (free, no App Store)

1. Open **https://millsboss.github.io/Dog-You-Wish-You-Had/** in **Safari**.
2. Tap the **Share** button (square with an arrow).
3. Tap **Add to Home Screen**, then **Add**.

## 📱 Use it on Android (free)

1. Open **https://millsboss.github.io/Dog-You-Wish-You-Had/** in **Chrome**.
2. Tap **⋮** (top right) → **Add to Home screen** / **Install app**.

The home-screen version can't ring alarms by itself; use the calendar-file buttons, or install the app file below for real alarms.

## ⬇️ App files: iPhone (.ipa) and Android (.apk)

Every change to the app automatically builds both files and posts them on the **[Releases](../../releases/latest)** page:

- **iPhone:** [Dog-You-Wish-You-Had.ipa](../../releases/latest/download/Dog-You-Wish-You-Had.ipa)
- **Android:** [Dog-You-Wish-You-Had.apk](../../releases/latest/download/Dog-You-Wish-You-Had.apk)

### Install the .ipa on iPhone (free)

1. Install **Sideloadly** (sideloadly.io) and **iTunes** (Windows: the version from apple.com).
2. Plug your iPhone into the computer and tap **Trust** on the phone.
3. Drag `Dog-You-Wish-You-Had.ipa` into Sideloadly, enter your Apple ID, and click **Start**.
4. On the iPhone: **Settings → General → VPN & Device Management**, tap your Apple ID, tap **Trust**.
5. iOS 16 or newer: turn on **Settings → Privacy & Security → Developer Mode** and restart.

With a free Apple ID the app must be re-signed every 7 days (Sideloadly can do this over Wi-Fi). AltStore works the same way.

### Install the .apk on Android

Download it on the phone, tap it, allow "install unknown apps" if asked, then tap **Install**. When the app asks, allow notifications so dog-duty alarms work.

---

## For developers

**Android signing key (one-time):** so each new `.apk` installs over the old one, add two secrets in **Settings → Secrets and variables → Actions**: `ANDROID_KEYSTORE_BASE64` (the keystore file, base64) and `ANDROID_KEYSTORE_PASSWORD`. Keep them private; never commit the keystore.


- `app/app.html` is the whole app (one file). `node tools/build-web.js` turns it into `docs/index.html` for the website and phone apps.
- Phone apps use Capacitor (`ios/`, `android/`) with `@capacitor/local-notifications` for alarms. App ID: `com.bossdog.dogyouwishyouhad`.
- Training advice is general guidance. For bites, panic in the crate or self-injury, see a vet or certified behavior professional.
