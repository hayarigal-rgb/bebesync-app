/* Weekly tip card. Reads tip.json from the site (no database, no account). */
(function () {
  var TITLES = { he: 'טיפ השבוע מבתיה', en: 'Weekly tip from Batia', es: 'Consejo de la semana de Batia', ar: 'نصيحة الأسبوع من بتيا', ru: 'Совет недели от Батии', fr: 'Le conseil de la semaine de Batia' };
  var tip = null;
  try { tip = JSON.parse(localStorage.getItem('bbTip') || 'null'); } catch (e) {}
  function lang() { var s = document.getElementById('langSelect'); return (s && s.value) || 'he'; }
  function render() {
    var c = document.getElementById('bbTipCard');
    if (!c) return;
    var l = lang();
    var txt = tip && tip.text && (tip.text[l] || tip.text.he || tip.text.en);
    if (!txt) { c.style.display = 'none'; return; }
    c.style.display = '';
    c.setAttribute('dir', (l === 'he' || l === 'ar') ? 'rtl' : 'ltr');
    document.getElementById('bbTipTitle').textContent = TITLES[l] || TITLES.he;
    document.getElementById('bbTipBody').textContent = txt;
    var d = document.getElementById('bbTipDate');
    d.textContent = tip.date ? new Date(tip.date + 'T12:00:00').toLocaleDateString(l) : '';
  }
  function load() {
    fetch('tip.json?x=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (j && j.text && typeof j.text === 'object') { tip = j; try { localStorage.setItem('bbTip', JSON.stringify(j)); } catch (e) {} render(); }
    }).catch(function () {});
  }
  var orig = window.changeLanguage;
  if (typeof orig === 'function') window.changeLanguage = function () { var r = orig.apply(this, arguments); render(); return r; };
  render(); load();
  document.addEventListener('visibilitychange', function () { if (!document.hidden) load(); });
})();
