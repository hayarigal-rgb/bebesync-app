// BebeSync sync layer (v7: members-only baby profile, blind join).
import { initializeApp } from "firebase/app";
import { getAuth, onAuthStateChanged, signInAnonymously, connectAuthEmulator } from "firebase/auth";
import {
  initializeFirestore, persistentLocalCache, persistentMultipleTabManager, memoryLocalCache,
  connectFirestoreEmulator, doc, getDoc, setDoc, updateDoc, deleteDoc, collection, query,
  orderBy, limit, onSnapshot, serverTimestamp, arrayUnion, deleteField
} from "firebase/firestore";

const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
let app, auth, db, uid = null, famId = null, unsubs = [];
const cb = {};

export function normalizeCode(s) { return String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); }
export function prettyCode(c) { return c ? c.replace(/(.{5})(?=.)/g, "$1-") : ""; }
function newCode() {
  const b = new Uint8Array(12); crypto.getRandomValues(b);
  let s = ""; for (let i = 0; i < 10; i++) s += ALPHABET[b[i] % ALPHABET.length];
  return s;
}

export async function init(config, opts = {}) {
  app = initializeApp(config);
  auth = getAuth(app);
  let cache;
  try { cache = persistentLocalCache({ tabManager: persistentMultipleTabManager() }); }
  catch (e) { cache = memoryLocalCache(); }
  db = initializeFirestore(app, { localCache: cache, experimentalAutoDetectLongPolling: !opts.emulator });
  if (opts.emulator) {
    connectAuthEmulator(auth, "http://127.0.0.1:" + (opts.authPort || 9099), { disableWarnings: true });
    connectFirestoreEmulator(db, "127.0.0.1", opts.fsPort || 8080);
  }
  return new Promise((resolve) => {
    let done = false;
    onAuthStateChanged(auth, (u) => {
      uid = u ? u.uid : null;
      if (cb.auth) cb.auth(uid);
      if (!done) { done = true; resolve(uid); }
    });
    ensureAuth().catch(() => { if (!done) { done = true; resolve(null); } });
  });
}

export async function ensureAuth() {
  if (auth.currentUser) { uid = auth.currentUser.uid; return uid; }
  uid = (await signInAnonymously(auth)).user.uid;
  return uid;
}
export const getUid = () => uid;
export const getFamilyId = () => famId;
export function on(name, fn) { cb[name] = fn; }

const famRef = (id) => doc(db, "families", id);
const babyRef = (id) => doc(db, "families", id, "private", "baby");

export async function createFamily(name) {
  await ensureAuth();
  const names = {}; names[uid] = String(name || "").slice(0, 40);
  for (let i = 0; i < 5; i++) {
    const id = newCode();
    try {
      await setDoc(famRef(id), { members: [uid], names, createdAt: Date.now() });
      return id;
    } catch (e) { if (i === 4) throw e; }
  }
}

export async function setMyName(name) {
  await ensureAuth(); if (!famId) return;
  const u = {}; u["names." + uid] = String(name || "").slice(0, 40);
  await updateDoc(famRef(famId), u);
}

export async function setBaby(b) {
  await ensureAuth(); if (!famId) return;
  const e = {
    at: Number(b.at) || Date.now(),
    name: String(b.name || "").slice(0, 60),
    gender: String(b.gender || "").slice(0, 10),
    birth: String(b.birth || "").slice(0, 10),
    allergies: String(b.allergies || "").slice(0, 200),
    notes: String(b.notes || "").slice(0, 300),
    place: String(b.place || "").slice(0, 80)
  };
  await setDoc(babyRef(famId), e);
}

// Join without reading anything: a blind update that adds only this user.
// Non-members cannot read the family document, so a wrong code and a code
// the rules reject both come back as "not-found".
export async function joinFamily(code, name) {
  await ensureAuth();
  const id = normalizeCode(code);
  if (id.length < 10) throw Object.assign(new Error("bad-code"), { code: "bad-code" });
  const u = { members: arrayUnion(uid) };
  u["names." + uid] = String(name || "").slice(0, 40);
  try { await updateDoc(famRef(id), u); }
  catch (e) {
    const c = e && e.code;
    if (c === "not-found" || c === "permission-denied") throw Object.assign(new Error("not-found"), { code: "not-found" });
    throw Object.assign(new Error("failed"), { code: c || "failed" });
  }
  return id;
}

export function start(id) {
  stop(); famId = id;
  const sub = (n) => collection(db, "families", id, n);
  unsubs.push(onSnapshot(query(sub("events"), orderBy("at", "desc"), limit(150)), { includeMetadataChanges: true },
    (s) => {
      const rows = s.docs.map((d) => ({ id: d.id, ...d.data(), _pending: d.metadata.hasPendingWrites }));
      cb.events && cb.events(rows, { fromCache: s.metadata.fromCache, pending: s.metadata.hasPendingWrites });
    }, (e) => cb.error && cb.error(e)));
  unsubs.push(onSnapshot(sub("milestones"), { includeMetadataChanges: true },
    (s) => cb.milestones && cb.milestones(s.docs.map((d) => ({ id: d.id, ...d.data() }))),
    (e) => cb.error && cb.error(e)));

  // Family doc (members, names) + baby profile subdoc, merged for the UI.
  let fam = null, famSeen = false, baby = null, babySeen = false, migrating = false;
  const emit = () => {
    if (!famSeen || !cb.family) return;
    if (!fam) { cb.family(null); return; }
    const out = Object.assign({}, fam);
    const legacy = out.baby; delete out.baby;
    const b = baby || (babySeen ? legacy : null);
    if (b) out.baby = b;
    cb.family(out);
  };
  const migrate = () => {
    // Existing families: move the baby profile from the family doc to the members-only subdoc.
    if (migrating || !fam || !fam.baby || !babySeen || famId !== id) return;
    migrating = true;
    (async () => {
      try {
        if (!baby) await setDoc(babyRef(id), fam.baby);
        await updateDoc(famRef(id), { baby: deleteField() });
      } catch (e) { migrating = false; }
    })();
  };
  unsubs.push(onSnapshot(famRef(id), (s) => { famSeen = true; fam = s.exists() ? s.data() : null; emit(); migrate(); },
    (e) => cb.error && cb.error(e)));
  unsubs.push(onSnapshot(babyRef(id), (s) => { babySeen = true; baby = s.exists() ? s.data() : null; emit(); migrate(); },
    (e) => cb.error && cb.error(e)));
}

export function stop() { unsubs.forEach((u) => { try { u(); } catch (e) {} }); unsubs = []; famId = null; }

const clean = (o) => { const r = {}; for (const k in o) if (o[k] !== undefined) r[k] = o[k]; return r; };
export function addEvent(id, e) { return famId ? setDoc(doc(db, "families", famId, "events", id), clean({ ...e, uid })) : Promise.resolve(); }
export function removeEvent(id) { return famId ? deleteDoc(doc(db, "families", famId, "events", id)) : Promise.resolve(); }
export function setMilestone(id, m) { return famId ? setDoc(doc(db, "families", famId, "milestones", id), clean(m)) : Promise.resolve(); }
export function removeMilestone(id) { return famId ? deleteDoc(doc(db, "families", famId, "milestones", id)) : Promise.resolve(); }
