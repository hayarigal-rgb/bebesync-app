/* BébéSync asset version. Must match window.BB_VERSION in index.html; a mismatch means a stale cache mixed old JS with new HTML, and the app heals itself with one reload. */
window.BB_ASSET_VERSION = 19;

/* BébéSync settings. Fill in the support email once, between the quotes. Leave empty to hide the support line. */
window.BB_SUPPORT_EMAIL = 'batiashelly@gmail.com';

/* Notification relay (free Cloudflare Worker). Public values only. */
window.BB_PUSH = { url: 'https://bebesync-push.bebesync.workers.dev/', key: 'BEsJ5IiNSC6_h-JeKZJMIcI2GCv2vrXmDxAcj2cvJobxaFFEzpeKq5wY1XQzg-YnUOc9r6DcBl2CbF2bQfvCdPk' };
