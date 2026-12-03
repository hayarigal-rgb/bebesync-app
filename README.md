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
