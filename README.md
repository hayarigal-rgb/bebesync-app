# NOTICE BUILD for the old URL (hayarigal-rgb.github.io/bebesync-app): index.html is a Hebrew notice pointing to https://bebesync.github.io/ and keeps #join= codes; sw.js retires the old service worker; the previous app is kept as app-legacy.html.

# BébéSync

A small web app (PWA) that lets parents and caregivers share a baby log: feeds, sleep, diapers, milestones and daycare updates. Works offline, installs to the home screen, and supports Hebrew, English, Spanish, Arabic, Russian and French.

## Files

| File | Purpose |
|---|---|
| `index.html` | The app (layout and logic) |
| `sync-ui.js` | Family sync screens and baby profile |
| `sync.bundle.js` | Sync layer (Firebase Auth + Firestore) |
| `firebase-config.js` | Public Firebase web config (not a secret; data is protected by `firestore.rules`) |
| `app-config.js` | Support email shown in About |
| `sw.js` | Service worker (offline app shell, cache name `bebesync-vN`, bump on every release) |
| `manifest.webmanifest`, `icons/` | Install metadata and icons |
| `quick.js` | Quick pick when logging: amount wheel (bottle, pump) and chips (duration, diaper type, foods) |
| `sleep.js` | Sleep with a start time, "end sleep" button, duration, past sleeps. Stored as two ordinary `sleep` events (mkey start/end), no rules change |
| `vitamins.js` | Daily vitamins card and tile (vitamin D, iron): one "given" mark per day, stored as ordinary `vit` events (mkey vitd/iron, mid = yyyymmdd), no rules change |
| `firestore.rules` | Security rules to paste into the Firebase console (Firestore, Rules) |

## Privacy model

- Sign-in is anonymous. A family is a random 10-character code.
- Only members can read the family document, the baby profile, events and milestones.
- Joining is a write-only step: knowing a code lets you add yourself, never read anything first.

## Hosting

Static files on GitHub Pages (branch `main`, folder `/ (root)`). All paths are relative, so it works under `https://<user>.github.io/<repo>/`. The host `<user>.github.io` must be listed under Firebase Authentication, Settings, Authorized domains.

## v21: trial / admin / lock (lock is OFF)
- trial.js: registration (name+phone+consent) at family creation, day-4 banner, lock screen. Dormant unless BB_LOCK_ENABLED=true in app-config.js. Fail-open. Exempt families ABWRTHKA3G, CMSSJYQT69 never asked/locked.
- BB_ASK_EXISTING=false: existing families are not asked to register.
- admin.html: owner-only (Google batiashelly@gmail.com), tabs joined/paid, mark paid by months, CSV. Not in SW cache.
- firestore.rules: new; firestore.rules.v20-rollback to revert. Diff against the console copy first. lockOn() in rules is hardcoded false: second key, must be flipped together with BB_LOCK_ENABLED.
- PRIVACY-registration.md: privacy paragraph draft (he/en).

## v22
- Medications (meds.js): Novimol and Nurofen "given now" log, family-synced like vitamins (event type "med"), offline queue, time + who + "ago", several entries per day, last 24 hours shown, in the daily PDF. Records only, no doses, neutral note to follow the doctor or package instructions. 6 languages.
- Allergies card is tappable and opens "Allergies and tastings": edit known allergies, mark which foods from the tastings list were tested (logged as normal tasting events, tap again to undo). With no allergy entered the card no longer shows a green check; it shows "not all foods tested yet, N of M". A known allergy shows the warning state. PDF says "no allergy recorded" instead of "no allergies". No new stored fields.
- admin.html: sign-in uses redirect first with popup fallback, in-app browser hint, exempt families shown as "משפחת היערי".
- Firestore rules in this repo now match the published console rules (push block kept). Rollback copy: firestore.rules.v20-rollback.
