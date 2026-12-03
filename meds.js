/* BébéSync v22: medications log (Novimol, Nurofen). A record of what was given, when and by whom,
   shared with the family. Stored as ordinary events (type "med", mkey "nov" or "nur"), so it syncs,
   queues offline and prints in the daily PDF like any other log. Several entries per day are fine.
   It records only. It gives no doses and no medical advice. */
(function () {
  var M = {
    he: { title: 'תרופות', nov: 'נובימול', nur: 'נורופן', give: 'ניתן עכשיו', undo: 'ביטול האחרון', none: 'לא נרשם ב-24 השעות האחרונות', at: 'ניתן ב-{t}', by: 'ע"י {n}', ago: 'לפני {x}', now: 'הרגע', h: 'שע\'', m: 'דק\'', more: '{c} רישומים ב-24 שעות', ev: 'ניתן ב-{t}', note: 'רישום בלבד. יש לפעול לפי הוראות הרופא/ה או העלון.', close: 'סגירה' },
    en: { title: 'Medications', nov: 'Novimol', nur: 'Nurofen', give: 'Given now', undo: 'Undo last', none: 'Nothing logged in the last 24 hours', at: 'Given at {t}', by: 'by {n}', ago: '{x} ago', now: 'just now', h: 'h', m: 'min', more: '{c} entries in 24 hours', ev: 'Given at {t}', note: 'A record only. Follow your doctor\'s or the package instructions.', close: 'Close' },
    es: { title: 'Medicamentos', nov: 'Novimol', nur: 'Nurofen', give: 'Dado ahora', undo: 'Deshacer el último', none: 'Nada registrado en las últimas 24 horas', at: 'Dado a las {t}', by: 'por {n}', ago: 'hace {x}', now: 'ahora mismo', h: 'h', m: 'min', more: '{c} registros en 24 horas', ev: 'Dado a las {t}', note: 'Solo un registro. Sigue las indicaciones del médico o del prospecto.', close: 'Cerrar' },
    ar: { title: 'الأدوية', nov: 'نوفيمول', nur: 'نوروفين', give: 'أُعطي الآن', undo: 'تراجع عن الأخير', none: 'لا يوجد تسجيل خلال آخر 24 ساعة', at: 'أُعطي الساعة {t}', by: 'بواسطة {n}', ago: 'منذ {x}', now: 'الآن', h: 'س', m: 'د', more: '{c} تسجيلات في 24 ساعة', ev: 'أُعطي الساعة {t}', note: 'تسجيل فقط. اتبعوا تعليمات الطبيب أو النشرة.', close: 'إغلاق' },
    ru: { title: 'Лекарства', nov: 'Новимол', nur: 'Нурофен', give: 'Дано сейчас', undo: 'Отменить последнюю', none: 'За 24 часа записей нет', at: 'Дано в {t}', by: '— {n}', ago: '{x} назад', now: 'только что', h: 'ч', m: 'мин', more: 'Записей за 24 часа: {c}', ev: 'Дано в {t}', note: 'Только запись. Следуйте указаниям врача или инструкции.', close: 'Закрыть' },
    fr: { title: 'Médicaments', nov: 'Novimol', nur: 'Nurofen', give: 'Donné maintenant', undo: 'Annuler le dernier', none: 'Rien noté ces dernières 24 h', at: 'Donné à {t}', by: 'par {n}', ago: 'il y a {x}', now: 'à l\'instant', h: 'h', m: 'min', more: '{c} saisies en 24 h', ev: 'Donné à {t}', note: 'Simple suivi. Suivez les indications du médecin ou de la notice.', close: 'Fermer' }
  };
  var KEYS = ['nov', 'nur'];
  var DAY = 86400000;
  function L() { var e = document.getElementById('langSelect'); var v = (e && e.value) || 'he'; return M[v] ? v : 'he'; }
  function s() { return M[L()]; }
  function rtl() { return L() === 'he' || L() === 'ar'; }
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function p2(n) { return n < 10 ? '0' + n : '' + n; }
  function hm(ms) { var d = new Date(ms); return p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  function fill(str, o) { return str.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }); }
  function who(by) { var x = String(by || ''), i = x.indexOf(':'); if (i > 0 && /^(mom|dad|grandma|grandpa|nanny|other)$/.test(x.slice(0, i))) x = x.slice(i + 1); return x; }
  function agoTxt(ms) {
    var t = s(), mins = Math.max(0, Math.floor((Date.now() - ms) / 60000)), x;
    if (mins < 1) return t.now;
    if (mins < 60) x = mins + ' ' + t.m;
    else { var h = Math.floor(mins / 60), r = mins % 60; x = h + ' ' + t.h + (r && h < 6 ? ' ' + r + ' ' + t.m : ''); }
    return fill(t.ago, { x: x });
  }
  /* entries from the last 24 hours per medication, newest first */
  function recent() {
    var list = (window.BBEv && BBEv.list()) || [], cut = Date.now() - DAY, out = { nov: [], nur: [] };
    list.forEach(function (e) { if (e && e.type === 'med' && out[e.mkey] && e.at >= cut) out[e.mkey].push(e); });
    KEYS.forEach(function (k) { out[k].sort(function (a, b) { return b.at - a.at; }); });
    return out;
  }
  function give(key) {
    if (!window.BBEv) return;
    var now = Date.now(), r = recent()[key];
    if (r.length && now - r[0].at < 15000) return; /* a double tap never logs twice */
    BBEv.push({ type: 'med', text: s()[key], extra: fill(s().ev, { t: hm(now) }), mkey: key });
    setTimeout(render, 150); setTimeout(render, 1200);
  }
  function undo(key) {
    var r = recent()[key]; if (!r.length || !window.BBEv) return;
    BBEv.remove(r[0].id);
    setTimeout(render, 150); setTimeout(render, 1200);
  }
  function rows() {
    var t = s(), rc = recent(), h = '';
    KEYS.forEach(function (k) {
      var a = rc[k], f = a[0], st;
      if (f) {
        st = '<span class="bv-ok">✓ ' + esc(fill(t.at, { t: hm(f.at) })) + (who(f.by) ? ' ' + esc(fill(t.by, { n: who(f.by) })) : '') + ' · ' + esc(agoTxt(f.at)) + '</span>';
        if (a.length > 1) st += '<span class="bv-no">' + esc(fill(t.more, { c: a.length })) + '</span>';
      } else st = '<span class="bv-no">' + esc(t.none) + '</span>';
      h += '<div class="bv-row"><div class="bv-n">🌡️ <b>' + esc(t[k]) + '</b>' + st + '</div><div class="md-btns">' +
        '<button type="button" class="bv-btn" data-mgive="' + k + '">' + esc(t.give) + '</button>' +
        (f ? '<button type="button" class="md-undo" data-mundo="' + k + '">' + esc(t.undo) + '</button>' : '') + '</div></div>';
    });
    return h + '<div class="bv-note">' + esc(t.note) + '</div>';
  }
  function bind(root) {
    Array.prototype.forEach.call(root.querySelectorAll('[data-mgive]'), function (b) { b.onclick = function () { give(b.getAttribute('data-mgive')); }; });
    Array.prototype.forEach.call(root.querySelectorAll('[data-mundo]'), function (b) { b.onclick = function () { undo(b.getAttribute('data-mundo')); }; });
  }

  var css = document.createElement('style');
  css.textContent = '#mdCard{background:#fff;border-radius:16px;padding:14px;margin:0 0 16px;box-shadow:0 2px 10px rgba(0,0,0,.05);border:1.5px solid #F1D9CC}' +
    '#mdCard h3,#mdModal h3{margin:0 0 8px;font-size:16px;color:#332C27}' +
    '.md-btns{display:flex;flex-direction:column;gap:6px;align-items:stretch}.md-undo{min-height:36px;padding:4px 12px;border:1.5px solid #E8B4A2;border-radius:10px;background:#fff;color:#7A6F68;font-size:13px;cursor:pointer;font-family:inherit}' +
    '#mdModal{display:none;position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:1200;align-items:flex-end;justify-content:center}#mdModal .bv-sheet{background:#fff;width:100%;max-width:480px;border-radius:20px 20px 0 0;padding:18px 16px 24px}' +
    '#mdModal .bv-x{display:block;width:100%;margin-top:10px;min-height:44px;border:0;background:none;color:#7A6F68;font-size:14px;cursor:pointer;font-family:inherit}';
  document.head.appendChild(css);

  function ensure() {
    if (document.getElementById('mdCard')) return;
    var anchor = document.getElementById('st-actions'); if (!anchor) return;
    var c = document.createElement('div'); c.id = 'mdCard';
    anchor.parentNode.insertBefore(c, anchor);
    var grid = document.querySelector('.action-grid');
    if (grid && !document.getElementById('mdTile')) {
      var b = document.createElement('button'); b.className = 'action-btn bv-tile'; b.id = 'mdTile'; b.type = 'button';
      b.innerHTML = '<span class="icon">🌡️</span><span id="mdTileT"></span>'; b.onclick = openModal; grid.appendChild(b);
    }
    var m = document.createElement('div'); m.id = 'mdModal'; m.innerHTML = '<div class="bv-sheet"><h3 id="mdMT"></h3><div id="mdMB"></div><button type="button" class="bv-x" id="mdMX"></button></div>';
    document.body.appendChild(m);
    m.onclick = function (e) { if (e.target === m) closeModal(); };
    document.getElementById('mdMX').onclick = closeModal;
  }
  function openModal() { ensure(); document.getElementById('mdModal').style.display = 'flex'; render(); }
  function closeModal() { var m = document.getElementById('mdModal'); if (m) m.style.display = 'none'; }
  function render() {
    ensure();
    var c = document.getElementById('mdCard'); if (!c) return;
    var t = s();
    c.setAttribute('dir', rtl() ? 'rtl' : 'ltr');
    c.innerHTML = '<h3>🌡️ ' + esc(t.title) + '</h3>' + rows(); bind(c);
    var tt = document.getElementById('mdTileT'); if (tt) tt.textContent = t.title;
    var m = document.getElementById('mdModal');
    if (m) {
      document.getElementById('mdMT').textContent = '🌡️ ' + t.title; document.getElementById('mdMX').textContent = t.close;
      m.querySelector('.bv-sheet').setAttribute('dir', rtl() ? 'rtl' : 'ltr');
      if (m.style.display === 'flex') { var b = document.getElementById('mdMB'); b.innerHTML = rows(); bind(b); }
    }
  }
  window.BBMed = { render: render, recent: recent, give: give, undo: undo };
  setInterval(render, 20000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) render(); });
  setTimeout(render, 900); setTimeout(render, 2600);
  var _cl = window.changeLanguage;
  window.changeLanguage = function (l) { if (_cl) _cl.apply(this, arguments); render(); };
})();
