const puppeteer = require('puppeteer-core'); const http = require('http'), fs = require('fs'), path = require('path');
const { initializeTestEnvironment } = require('@firebase/rules-unit-testing');
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
const ROOT = '/tmp/w/repo';
const types = { html: 'text/html', js: 'text/javascript', webmanifest: 'application/json', png: 'image/png', svg: 'image/svg+xml' };
const PATCH = ";var BBSync=Object.assign({},BBSync,{init:function(c){return BBSync.__init(Object.assign({},c,{projectId:'demo-bebesync'}),{emulator:true,fsPort:8181,authPort:9199})}});";
const srv = http.createServer((q, r) => {
  let p = q.url.split('?')[0].split('#')[0]; if (p === '/') p = '/index.html';
  const f = path.join(ROOT, p); if (!fs.existsSync(f)) { r.statusCode = 404; return r.end(); }
  let b = fs.readFileSync(f); r.setHeader('content-type', types[f.split('.').pop()] || 'application/octet-stream');
  if (p === '/sync.bundle.js') { b = Buffer.from(b.toString().replace('return A_(XE)', 'return A_(XE)') + PATCH.replace('BBSync.__init', 'BBSync_orig.init').replace('var BBSync=Object.assign({},BBSync', 'var BBSync_orig=BBSync;var BBSync=Object.assign({},BBSync_orig')); }
  r.end(b);
}).listen(8098);
const wait = (page, fn, arg, t = 10000) => page.waitForFunction(fn, { timeout: t }, arg).then(() => true, () => false);
(async () => {
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  const errs = [];
  async function ctx() { const c = await browser.createBrowserContext(); const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message)); await p.setViewport({ width: 420, height: 900 }); return p; }
  const P1 = await ctx();
  await P1.evaluateOnNewDocument(() => { try { localStorage.setItem('bbProfileSkip', '1'); } catch (e) {} });
  await P1.goto('http://localhost:8098/index.html'); await new Promise(r => setTimeout(r, 1500));
  await P1.evaluate(() => window.bbOpenFam());
  await P1.waitForSelector('#bbName'); await P1.type('#bbName', 'Mom'); await P1.click('#bbCreate');
  ok(await wait(P1, () => localStorage.getItem('bbFamily')), 'UI: family created');
  const code = await P1.evaluate(() => localStorage.getItem('bbFamily'));
  await P1.evaluate(() => { document.getElementById('bbFamClose').click(); });
  await P1.evaluate(() => document.getElementById('bbEditProf').click());
  await P1.waitForSelector('#bpName'); await P1.type('#bpName', 'TestBaby'); await P1.click('#bpBoy');
  await P1.evaluate(() => { document.getElementById('bpBirth').value = '2026-03-01'; }); await P1.click('#bpAllHas'); await P1.type('#bpAllText', 'peanuts'); await P1.click('#bpSave');
  await new Promise(r => setTimeout(r, 2500));
  const env = await initializeTestEnvironment({ projectId: 'demo-bebesync', firestore: { host: '127.0.0.1', port: 8181 } });
  let snap = {};
  await env.withSecurityRulesDisabled(async (c) => { const d = c.firestore(); snap.fam = (await d.doc('families/' + code).get()).data(); snap.baby = (await d.doc('families/' + code + '/private/baby').get()).data(); });
  ok(snap.baby && snap.baby.allergies === 'peanuts' && snap.baby.name === 'TestBaby', 'UI: baby profile stored in private/baby subdoc');
  ok(snap.fam && !('baby' in snap.fam) && snap.fam.members.length === 1, 'UI: family doc has no baby field');
  // joiner via invite link
  const P2 = await ctx();
  await P2.goto('http://localhost:8098/index.html#join=' + code); await new Promise(r => setTimeout(r, 1500));
  await P2.waitForSelector('#bbName'); await P2.type('#bbName', 'Dad');
  const prefilled = await P2.$eval('#bbCode', e => e.value); ok(prefilled === code, 'UI: invite link prefills the code');
  await P2.click('#bbJoin');
  ok(await wait(P2, () => localStorage.getItem('bbFamily')), 'UI: joiner joined via invite link');
  ok(await wait(P2, () => { try { return JSON.parse(localStorage.getItem('bbProfile')).allergies === 'peanuts'; } catch (e) { return false; } }), 'UI: joiner sees baby profile (allergies) after join');
  // bad code from the UI
  const P3 = await ctx();
  await P3.goto('http://localhost:8098/index.html#join=ZZZZZZZZZZ'); await new Promise(r => setTimeout(r, 1500));
  await P3.waitForSelector('#bbName'); await P3.type('#bbName', 'X'); await P3.click('#bbJoin'); await new Promise(r => setTimeout(r, 2500));
  ok(!(await P3.evaluate(() => localStorage.getItem('bbFamily'))), 'UI: wrong code does not join');
  // non-member REST
  const su = await (await fetch('http://127.0.0.1:9199/identitytoolkit.googleapis.com/v1/accounts:signUp?key=fake', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"returnSecureToken":true}' })).json();
  const st = async (s) => (await fetch('http://127.0.0.1:8181/v1/projects/demo-bebesync/databases/(default)/documents/families/' + code + s, { headers: { Authorization: 'Bearer ' + su.idToken } })).status;
  ok((await st('')) === 403 && (await st('/private/baby')) === 403, 'non-member REST: family doc and baby profile -> 403');
  // cleanup
  await env.withSecurityRulesDisabled(async (c) => { const d = c.firestore(); for (const sub of ['events', 'milestones', 'private']) { const s = await d.collection('families/' + code + '/' + sub).get(); for (const x of s.docs) await x.ref.delete(); } await d.doc('families/' + code).delete(); ok((await d.collection('families').get()).size === 0, 'throwaway data deleted'); });
  console.log('page errors:', JSON.stringify(errs.slice(0, 5)));
  await env.cleanup(); await browser.close(); srv.close(); console.log(fails ? 'FAILURES ' + fails : 'ALL PASSED'); process.exit(fails ? 1 : 0);
})().catch(e => { console.error('ERR', e); process.exit(2); });
