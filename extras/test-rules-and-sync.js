const puppeteer = require('puppeteer-core');
const http = require('http'), fs = require('fs'), path = require('path');
const { initializeTestEnvironment, assertFails, assertSucceeds } = require('@firebase/rules-unit-testing');
const PROJECT = 'demo-bebesync';
const log = (...a) => console.log(...a);
let fails = 0;
const ok = (c, m) => { log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };

(async () => {
  // static server: harness + bundle from the deliverable
  const srv = http.createServer((q, r) => {
    const f = q.url.startsWith('/sync.bundle.js') ? '/tmp/w/repo/sync.bundle.js' : '/tmp/w/build/harness.html';
    r.setHeader('content-type', f.endsWith('js') ? 'text/javascript' : 'text/html'); r.end(fs.readFileSync(f));
  }).listen(8099);
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  async function newUser() {
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    page.on('pageerror', e => log('pageerror', e.message));
    await page.goto('http://localhost:8099/');
    await page.evaluate(async () => {
      window.fam = null; window.evs = null;
      BBSync.on('family', d => { window.fam = d; }); BBSync.on('events', d => { window.evs = d; });
      BBSync.on('error', e => { window.lastErr = e.code; });
      await BBSync.init(window.cfg, { emulator: true, fsPort: 8181, authPort: 9199 }); window.uid = await BBSync.ensureAuth();
    });
    return page;
  }
  const wait = (page, fn, t = 8000) => page.waitForFunction(fn, { timeout: t }).then(() => true, () => false);
  const A = await newUser(), B = await newUser(), C = await newUser();
  const uidA = await A.evaluate(() => window.uid), uidB = await B.evaluate(() => window.uid), uidC = await C.evaluate(() => window.uid);
  ok(uidA && uidB && uidC && new Set([uidA, uidB, uidC]).size === 3, 'three distinct anonymous users');

  // 1. create, set baby, read
  const fid = await A.evaluate(async () => { const id = await BBSync.createFamily('Mom'); BBSync.start(id); return id; });
  ok(/^[A-Z0-9]{10}$/.test(fid), 'A created family ' + fid);
  await A.evaluate(() => BBSync.setBaby({ at: Date.now(), name: 'TestBaby', gender: 'boy', birth: '2026-01-01', allergies: 'peanuts', notes: 'n', place: 'p' }));
  ok(await wait(A, () => window.fam && window.fam.baby && window.fam.baby.allergies === 'peanuts'), 'member A reads baby profile (allergies=peanuts)');
  await A.evaluate(() => BBSync.addEvent('e1', { type: 'feed', by: 'Mom', at: Date.now(), text: 'hi' }));
  ok(await wait(A, () => window.evs && window.evs.length === 1), 'A wrote and read an event');

  // 2. non-member C: cannot read family or baby (REST with C token) 
  
  const signup = await (await fetch('http://127.0.0.1:9199/identitytoolkit.googleapis.com/v1/accounts:signUp?key=fake', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"returnSecureToken":true}' })).json();
  const base = 'http://127.0.0.1:8181/v1/projects/' + PROJECT + '/databases/(default)/documents/families/' + fid;
  const get = async (p) => (await fetch(base + p, { headers: { Authorization: 'Bearer ' + signup.idToken } })).status;
  ok((await get('')) === 403, 'non-member cannot GET family doc (403)');
  ok((await get('/private/baby')) === 403, 'non-member cannot GET baby profile (403)');
  ok((await get('/events/e1')) === 403, 'non-member cannot GET events (403)');
  const anon = await fetch(base, {}); ok(anon.status === 403 || anon.status === 401, 'unauthenticated cannot GET family (' + anon.status + ')');

  // 3. wrong code join fails as not-found
  const bad = await B.evaluate(async () => { try { await BBSync.joinFamily('ZZZZZ-ZZZZZ', 'Dad'); return 'joined'; } catch (e) { return e.code; } });
  ok(bad === 'not-found', 'join with wrong code -> not-found (' + bad + ')');
  const short = await B.evaluate(async () => { try { await BBSync.joinFamily('ABC', 'Dad'); return 'joined'; } catch (e) { return e.code; } });
  ok(short === 'bad-code', 'join with short code -> bad-code');

  // 4. valid join by B, then B reads baby and sees events
  const jid = await B.evaluate(async (c) => { const id = await BBSync.joinFamily(c.slice(0, 5) + '-' + c.slice(5), 'Dad'); BBSync.start(id); return id; }, fid);
  ok(jid === fid, 'B joined with valid code (pretty format)');
  ok(await wait(B, () => window.fam && window.fam.baby && window.fam.baby.name === 'TestBaby' && window.fam.names), 'member B reads baby profile after join');
  ok(await wait(B, () => window.evs && window.evs.length === 1), 'member B reads events');
  const namesB = await B.evaluate(() => window.fam.names);
  ok(Object.keys(namesB).length === 2 && namesB[uidB] === 'Dad', 'family names show both members');
  ok(await wait(A, () => window.fam && window.fam.names && Object.keys(window.fam.names).length === 2), 'A sees B join live');

  // 5. B edits baby; A sees it. Member rejoin/rename ok
  await B.evaluate(() => BBSync.setBaby({ at: Date.now(), name: 'TestBaby', gender: 'boy', birth: '2026-01-01', allergies: 'milk', notes: '', place: '' }));
  ok(await wait(A, () => window.fam.baby.allergies === 'milk'), 'B updates baby, A sees it');
  await B.evaluate(() => BBSync.setMyName('Daddy'));
  ok(await wait(A, () => Object.values(window.fam.names).includes('Daddy')), 'rename works');
  const rej = await B.evaluate(async (c) => { try { await BBSync.joinFamily(c, 'Dad2'); return 'ok'; } catch (e) { return e.code; } }, fid);
  ok(rej === 'ok', 'existing member re-join with same code is fine');

  // 6. C (non-member) cannot read through the SDK either / cannot write
  const cRead = await C.evaluate(async (id) => { BBSync.start(id); await new Promise(r => setTimeout(r, 2500)); const r = { fam: window.fam, err: window.lastErr }; BBSync.stop(); return r; }, fid);
  ok(cRead.fam == null && cRead.err === 'permission-denied', 'non-member SDK listener gets permission-denied, no data');
  const cWrite = await C.evaluate(async (id) => { BBSync.start(id); try { await BBSync.setBaby({ name: 'x' }); return 'wrote'; } catch (e) { return e.code; } }, fid);
  ok(cWrite !== 'wrote', 'non-member cannot write baby (' + cWrite + ')');

  // 7. Legacy family migration (baby inside family doc, written by old clients)
  const env = await initializeTestEnvironment({ projectId: PROJECT, firestore: { host: '127.0.0.1', port: 8181 } });
  const legacyId = 'LEGACYFAM1';
  await env.withSecurityRulesDisabled(async (c) => {
    const db = c.firestore();
    await db.doc('families/' + legacyId).set({ members: [uidA], names: { [uidA]: 'Mom' }, createdAt: 1, baby: { at: 5, name: 'Old', gender: 'girl', birth: '2025-05-05', allergies: 'none', notes: '', place: '' } });
    await db.doc('families/' + legacyId + '/events/x').set({ type: 'feed', by: 'Mom', uid: uidA, at: 3 });
  });
  await A.evaluate((id) => { BBSync.start(id); }, legacyId);
  ok(await wait(A, () => window.fam && window.fam.baby && window.fam.baby.name === 'Old'), 'legacy family: member still sees baby (from legacy field or subdoc)');
  await new Promise(r => setTimeout(r, 2500));
  let mig; await env.withSecurityRulesDisabled(async (c) => {
    const db = c.firestore();
    const f = (await db.doc('families/' + legacyId).get()).data();
    const b = await db.doc('families/' + legacyId + '/private/baby').get();
    const e = await db.doc('families/' + legacyId + '/events/x').get();
    mig = { famHasBaby: 'baby' in f, members: f.members, names: f.names, subExists: b.exists, sub: b.data(), ev: e.exists };
    return;
  });
  ok(mig.subExists && mig.sub.name === 'Old' && mig.sub.allergies === 'none', 'legacy baby copied to members-only subdoc');
  ok(!mig.famHasBaby && mig.members.length === 1 && mig.ev, 'legacy baby field removed from family doc; members/events untouched');

  // 8. Rules-level adversarial checks
  const ac = env.authenticatedContext('evil').firestore();
  await assertFails(ac.doc('families/' + legacyId).get());
  await assertFails(ac.doc('families/' + legacyId + '/private/baby').get());
  await assertFails(ac.doc('families/' + legacyId).update({ members: ['evil', uidA, 'x'] }));
  await assertFails(ac.doc('families/' + legacyId).update({ members: [uidA, 'evil'], ['names.' + uidA]: 'hacked', 'names.evil': 'e' }));
  await assertFails(ac.doc('families/' + legacyId).update({ members: [uidA, 'evil'], 'names.evil': 'e', baby: { name: 'z' } }));
  await assertFails(ac.doc('families/' + legacyId + '/private/baby').set({ at: 1, name: 'z', gender: 'g', birth: '', allergies: '', notes: '', place: '' }));
  await assertFails(ac.doc('families/' + legacyId).update({ 'names.evil': 'rename-without-join' }));
  await assertFails(ac.collection('families').get());
  ok(true, 'adversarial: evil uid cannot read, self-add extra members, rename others, write baby, list');
  await assertSucceeds(ac.doc('families/' + legacyId).update({ members: [uidA, 'evil'], 'names.evil': 'e' }));
  ok(true, 'valid join (single self-add) is allowed');
  await assertSucceeds(ac.doc('families/' + legacyId + '/private/baby').get());
  ok(true, 'after joining, that user can read baby');
  // mass join attempt: add two at once
  await assertFails(env.authenticatedContext('e2').firestore().doc('families/' + legacyId).update({ members: [uidA, 'evil', 'e2', 'e3'], 'names.e2': 'x' }));
  ok(true, 'cannot add two members in one write');

  // 9. cleanup throwaway data
  await env.withSecurityRulesDisabled(async (c) => {
    const db = c.firestore();
    for (const id of [fid, legacyId]) {
      for (const sub of ['events', 'milestones', 'private']) { const s = await db.collection('families/' + id + '/' + sub).get(); for (const d of s.docs) await d.ref.delete(); }
      await db.doc('families/' + id).delete();
    }
    const left = await db.collection('families').get();
    ok(left.size === 0, 'throwaway data deleted; families remaining in emulator: ' + left.size);
  });
  await env.cleanup(); await browser.close(); srv.close();
  log(fails ? ('FAILURES: ' + fails) : 'ALL PASSED'); process.exit(fails ? 1 : 0);
})().catch(e => { console.error('ERR', e); process.exit(2); });
