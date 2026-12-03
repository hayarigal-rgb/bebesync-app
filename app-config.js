/* BébéSync asset version. Must match window.BB_VERSION in index.html; a mismatch means a stale cache mixed old JS with new HTML, and the app heals itself with one reload. */
window.BB_ASSET_VERSION = 21;

/* BébéSync settings. Fill in the support email once, between the quotes. Leave empty to hide the support line. */
window.BB_SUPPORT_EMAIL = 'batiashelly@gmail.com';

/* Notification relay (free Cloudflare Worker). Public values only. */
window.BB_PUSH = { url: 'https://bebesync-push.bebesync.workers.dev/', key: 'BEsJ5IiNSC6_h-JeKZJMIcI2GCv2vrXmDxAcj2cvJobxaFFEzpeKq5wY1XQzg-YnUOc9r6DcBl2CbF2bQfvCdPk' };

/* Trial and lock (v21). DORMANT: leave BB_LOCK_ENABLED false until a real way to pay exists and Batia says go.
   Two-key switch: the Firestore rule lockOn() must also be true. Exempt families (ABWRTHKA3G, CMSSJYQT69) are never locked. */
window.BB_LOCK_ENABLED = false;
window.BB_ASK_EXISTING = false; /* true = ask families that joined before v21 to register, even while the lock is off */
window.BB_TRIAL_DAYS = 5;
