/* BébéSync v13: sleep with a start time and an "end sleep" button. The app shows how long the baby slept.
   Stored as two ordinary events (type "sleep"): a start row (mkey "start", mid = start time in ms)
   and an end row (mkey "end", same mid). Both sync to the family like any other log. */
(function () {
  var S = {
    he: { since: 'ישן/ה מאז {t}', sofar: 'עד כה: {d}', at: 'שעת הירדמות', start: 'התחל שינה', woke: 'שעת התעוררות', end: 'סיים שינה', cancel: 'ביטול (התחלה בטעות)', or: 'או רשמו שינה שכבר הסתיימה', bad: 'השעה לא הגיונית, בדקו שוב', ev: 'נרדם/ה ב-{t}', h: "שע'", m: "דק'", now: 'עכשיו', ago: 'לפני {n} דק\'', past: 'הוספת שינה שכבר עברה', from: 'התחיל', to: 'הסתיים', save: 'שמירת השינה' },
    en: { since: 'Asleep since {t}', sofar: 'So far: {d}', at: 'Fell asleep at', start: 'Start sleep', woke: 'Woke up at', end: 'End sleep', cancel: 'Cancel (started by mistake)', or: 'Or log a sleep that is already over', bad: 'Check the time', ev: 'Fell asleep {t}', h: 'h', m: 'min', now: 'now', ago: '{n} min ago', past: 'Add a past sleep', from: 'Started', to: 'Ended', save: 'Save sleep' },
    es: { since: 'Dormido desde {t}', sofar: 'Hasta ahora: {d}', at: 'Se durmió a las', start: 'Empezar sueño', woke: 'Se despertó a las', end: 'Terminar sueño', cancel: 'Cancelar (empezó por error)', or: 'O registra un sueño ya terminado', bad: 'Revisa la hora', ev: 'Se durmió {t}', h: 'h', m: 'min', now: 'ahora', ago: 'hace {n} min', past: 'Añadir un sueño pasado', from: 'Empezó', to: 'Terminó', save: 'Guardar sueño' },
    ar: { since: 'نائم منذ {t}', sofar: 'حتى الآن: {d}', at: 'وقت النوم', start: 'بدء النوم', woke: 'وقت الاستيقاظ', end: 'إنهاء النوم', cancel: 'إلغاء (بدأ بالخطأ)', or: 'أو سجّلي نوماً انتهى بالفعل', bad: 'تحققي من الوقت', ev: 'نام {t}', h: 'س', m: 'د', now: 'الآن', ago: 'قبل {n} د', past: 'إضافة نوم سابق', from: 'بدأ', to: 'انتهى', save: 'حفظ النوم' },
    ru: { since: 'Спит с {t}', sofar: 'Уже: {d}', at: 'Заснул(а) в', start: 'Начать сон', woke: 'Проснулся(ась) в', end: 'Закончить сон', cancel: 'Отмена (начато по ошибке)', or: 'Или запишите уже законченный сон', bad: 'Проверьте время', ev: 'Заснул(а) {t}', h: 'ч', m: 'мин', now: 'сейчас', ago: '{n} мин назад', past: 'Добавить прошедший сон', from: 'Начало', to: 'Конец', save: 'Сохранить сон' },
    fr: { since: 'Dort depuis {t}', sofar: 'Déjà : {d}', at: 'Endormi à', start: 'Début du sommeil', woke: 'Réveillé à', end: 'Fin du sommeil', cancel: 'Annuler (démarré par erreur)', or: 'Ou notez un sommeil déjà terminé', bad: 'Vérifiez l’heure', ev: 'Endormi {t}', h: 'h', m: 'min', now: 'maintenant', ago: 'il y a {n} min', past: 'Ajouter un sommeil passé', from: 'Début', to: 'Fin', save: 'Enregistrer le sommeil' }
  };
  function L() { var e = document.getElementById('langSelect'); var v = (e && e.value) || 'he'; return S[v] ? v : 'he'; }
  function s() { return S[L()]; }
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function p2(n) { return n < 10 ? '0' + n : '' + n; }
  function hm(ms) { var d = new Date(ms); return p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  function dur(ms) {
    var m = Math.max(0, Math.round(ms / 60000)), h = Math.floor(m / 60), r = m % 60, t = s();
    if (h && r) return h + ' ' + t.h + ' ' + r + ' ' + t.m;
    if (h) return h + ' ' + t.h;
    return m + ' ' + t.m;
  }
  function fill(str, o) { return str.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }); }

  /* The open sleep, found from the shared log: the newest start row with no end row. */
  function active() {
    var list = (window.BBEv && BBEv.list()) || [], ended = {}, i, e;
    for (i = 0; i < list.length; i++) { e = list[i]; if (e.type === 'sleep' && e.mkey === 'end' && e.mid != null) ended[e.mid] = 1; }
    var best = null;
    for (i = 0; i < list.length; i++) { e = list[i]; if (e.type === 'sleep' && e.mkey === 'start' && e.mid != null && !ended[e.mid] && (!best || e.mid > best.mid)) best = e; }
    return best;
  }
  /* "03:00" typed by the user, read as the latest such time that is not in the future. */
  function pick(val, floor) {
    if (!/^\d{1,2}:\d{2}$/.test(val || '')) return null;
    var p = val.split(':'), d = new Date(); d.setHours(+p[0], +p[1], 0, 0);
    var t = d.getTime(), now = Date.now();
    if (t > now + 90000) t -= 86400000;
    if (floor != null && t < floor) return null;
    return t;
  }
  /* End of a past sleep: the first occurrence after the start that is not in the future.
     Wraps to the next day for overnight sleeps instead of failing when the typed end
     is earlier on the clock than the start. */
  function pickEnd(val, st) {
    if (!/^\d{1,2}:\d{2}$/.test(val || '')) return null;
    var p = val.split(':'), d = new Date(); d.setHours(+p[0], +p[1], 0, 0);
    var t = d.getTime(), now = Date.now();
    while (t <= st) t += 86400000;
    if (t > now + 90000) return null;
    if (t - st > 86400000) return null;
    return t;
  }
  function label() { return (typeof translations !== 'undefined' && translations[L()] && translations[L()].actSleep) || 'Sleep'; }

  function startSleep(ms) {
    if (!window.BBEv) return;
    BBEv.push({ type: 'sleep', text: label(), extra: fill(s().ev, { t: hm(ms) }), mkey: 'start', mid: ms });
    done();
  }
  function endSleep(a, ms) {
    if (!window.BBEv || !a) return;
    var d = ms - a.mid;
    BBEv.push({ type: 'sleep', text: label(), extra: hm(a.mid) + ' → ' + hm(ms) + ' • ' + dur(d), mkey: 'end', mid: a.mid });
    done();
  }
  function pastSleep(st, en) {
    if (!window.BBEv) return;
    BBEv.push({ type: 'sleep', text: label(), extra: hm(st) + ' → ' + hm(en) + ' • ' + dur(en - st), mkey: 'end', mid: st });
    done();
  }
  function cancelSleep(a) { if (a && a.id && window.BBEv) { BBEv.remove(a.id); done(); } }
  function done() { try { closeModal(); } catch (e) {} setTimeout(banner, 400); setTimeout(banner, 1500); }

  /* panel inside the sleep screen */
  function ago() {
    var t = s(), c = [0, 5, 10, 15, 30].map(function (n) { return '<button type="button" class="bs-ago" data-n="' + n + '">' + esc(n ? fill(t.ago, { n: n }) : t.now) + '</button>'; }).join('');
    return '<div class="bs-agos">' + c + '</div>';
  }
  function html() {
    var t = s(), a = active(), now = hm(Date.now()), out = '<div class="bs-panel">';
    if (a) {
      out += '<div class="bs-since">' + esc(fill(t.since, { t: hm(a.mid) })) + '<br><span>' + esc(fill(t.sofar, { d: dur(Date.now() - a.mid) })) + '</span></div>' +
        '<label class="bs-l" for="bsT">' + esc(t.woke) + '</label><input type="time" id="bsT" value="' + now + '" dir="ltr">' + ago() +
        '<button type="button" class="bs-go" id="bsEnd">☀️ ' + esc(t.end) + '</button><button type="button" class="bs-x" id="bsCancel">' + esc(t.cancel) + '</button>';
    } else {
      out += '<label class="bs-l" for="bsT">' + esc(t.at) + '</label><input type="time" id="bsT" value="' + now + '" dir="ltr">' + ago() +
        '<button type="button" class="bs-go" id="bsStart">😴 ' + esc(t.start) + '</button>';
    }
    out += '<div class="bs-msg" id="bsM"></div>';
    out += '<div class="bs-or"><b>' + esc(t.past) + '</b><div class="bs-row"><div><label class="bs-l" for="bsP1">' + esc(t.from) + '</label><input type="time" id="bsP1" dir="ltr"></div><div><label class="bs-l" for="bsP2">' + esc(t.to) + '</label><input type="time" id="bsP2" dir="ltr"></div></div>' +
      '<button type="button" class="bs-go bs-sec" id="bsPast">' + esc(t.save) + '</button><div class="bs-msg" id="bsM2"></div></div>';
    return out + '<div class="bs-or">' + esc(t.or) + '</div></div>';
  }
  function bind(h) {
    h = h || document;
    var a = active(), inp = document.getElementById('bsT'), m = document.getElementById('bsM');
    function bad() { if (m) m.textContent = s().bad; }
    var st = document.getElementById('bsStart'); if (st) st.onclick = function () { var ms = pick(inp.value); if (ms == null) return bad(); startSleep(ms); };
    var en = document.getElementById('bsEnd'); if (en) en.onclick = function () { var ms = pick(inp.value, a.mid); if (ms == null) return bad(); endSleep(a, ms); };
    Array.prototype.forEach.call(h.querySelectorAll('.bs-ago'), function (b) { b.onclick = function () { if (inp) inp.value = hm(Date.now() - Number(b.getAttribute('data-n')) * 60000); if (m) m.textContent = ''; Array.prototype.forEach.call(h.querySelectorAll('.bs-ago'), function (x) { x.classList.toggle('on', x === b); }); }; });
    if (inp) inp.addEventListener('input', function () { if (m) m.textContent = ''; });
    var p1 = document.getElementById('bsP1'), p2 = document.getElementById('bsP2');
    function clr2() { var m2 = document.getElementById('bsM2'); if (m2) m2.textContent = ''; }
    if (p1) p1.addEventListener('input', clr2);
    if (p2) p2.addEventListener('input', clr2);
    var pb = document.getElementById('bsPast'); if (pb) pb.onclick = function () {
      var m2 = document.getElementById('bsM2'), v1 = p1 ? p1.value : '', v2 = p2 ? p2.value : '';
      if (!v1 && !v2) { if (m2) m2.textContent = ''; return; } /* untouched fields stay quiet and block nothing */
      var st = pick(v1), en = st == null ? null : pickEnd(v2, st);
      if (st == null || en == null) { if (m2) m2.textContent = s().bad; return; }
      pastSleep(st, en); };
    var cn = document.getElementById('bsCancel'); if (cn) cn.onclick = function () { cancelSleep(a); };
  }
  window.BBSleep = { html: html, bind: bind };

  /* banner on the main screen while the baby sleeps */
  var css = document.createElement('style');
  css.textContent = '#actionModal .modal-content{max-height:92vh;overflow-y:auto;-webkit-overflow-scrolling:touch}.bs-panel{background:#FAF6F0;border-radius:14px;padding:12px;margin-bottom:12px}.bs-since{font-size:17px;font-weight:700;color:#332C27;margin-bottom:8px}.bs-since span{font-size:14px;font-weight:400;color:#B87355}' +
    '.bs-l{display:block;font-size:13px;color:#555;margin:6px 0 4px}.bs-panel input[type=time]{width:100%;box-sizing:border-box;padding:12px;font-size:18px;border:1px solid #E8B4A2;border-radius:10px;text-align:center;background:#fff}' +
    '.bs-go{width:100%;min-height:48px;margin-top:10px;font-size:17px;font-weight:600;border:0;border-radius:12px;background:#D48C70;color:#fff;cursor:pointer;font-family:inherit}' +
    '.bs-x{background:none;border:0;color:#7A6F68;font-size:13px;margin-top:8px;width:100%;cursor:pointer;font-family:inherit}.bs-agos{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.bs-ago{min-height:38px;padding:6px 12px;border:1.5px solid #E8B4A2;border-radius:19px;background:#fff;font-size:14px;color:#332C27;cursor:pointer;font-family:inherit}.bs-ago.on{background:#D48C70;border-color:#D48C70;color:#fff}.bs-row{display:flex;gap:10px}.bs-row>div{flex:1}.bs-sec{background:#fff;color:#B87355;border:1.5px solid #D48C70;min-height:44px;font-size:15px}.bs-msg{color:#c0392b;font-size:13px;min-height:16px;margin-top:6px}.bs-or{font-size:13px;color:#666;margin-top:6px;padding-top:8px;border-top:1px solid #EADFD5}' +
    '#bsBanner{display:none;align-items:center;justify-content:space-between;gap:10px;margin:10px 14px;padding:12px 14px;border-radius:14px;background:#B87355;color:#fff;font-size:15px}#bsBanner small{display:block;opacity:.8;font-size:12px}' +
    '#bsBanner button{min-height:40px;padding:8px 14px;border:0;border-radius:10px;background:#fff;color:#B87355;font-weight:700;font-size:14px;cursor:pointer;font-family:inherit}';
  document.head.appendChild(css);
  function banner() {
    var b = document.getElementById('bsBanner'), a = active();
    if (!b) {
      var grid = document.querySelector('.action-btn'); if (!grid) return;
      b = document.createElement('div'); b.id = 'bsBanner'; var host = grid.parentNode; host.parentNode.insertBefore(b, host);
    }
    if (!a) { b.style.display = 'none'; return; }
    var t = s();
    b.style.display = 'flex';
    b.innerHTML = '<div>😴 ' + esc(fill(t.since, { t: hm(a.mid) })) + '<small>' + esc(fill(t.sofar, { d: dur(Date.now() - a.mid) })) + '</small></div><button type="button" id="bsBEnd">' + esc(t.end) + '</button>';
    document.getElementById('bsBEnd').onclick = function () { endSleep(a, Date.now()); };
  }
  setInterval(banner, 5000);
  setTimeout(banner, 1500);
  var _cl = window.changeLanguage;
  window.changeLanguage = function (l) { if (_cl) _cl(l); banner(); };
})();
