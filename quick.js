/* BébéSync v12: quick pick for logging. Amount wheel and chips instead of typing.
   The choice is written into the same "details" text, so sync, notifications and PDF work as before. */
(function () {
  var Q = {
    he: { amt: 'כמות', dur: 'משך', typ: 'סוג', food: 'מה אכל/ה', hint: 'גללו לבחירה', unit: 'מ"ל', min: 'דקות', h1: 'שעה', h15: 'שעה וחצי', h2: 'שעתיים', h3: '3 שעות', m1: 'דקה',
      dia: ['פיפי', 'קקי', 'פיפי וקקי', 'יבש'], foods: ['בננה', 'אבוקדו', 'בטטה', 'תפוח', 'גזר', 'אורז', 'ביצה', 'חמאת בוטנים', 'טחינה', 'מרק ירקות', 'דלעת', 'קישוא', 'תפוח אדמה', 'ברוקולי', 'אגס', 'אפרסק', 'יוגורט', 'גבינה לבנה', 'עוף', 'עדשים', 'שיבולת שועל', 'לחם', 'חומוס', 'דג', 'עגבנייה', 'מלפפון', 'מנגו', 'פסטה'] },
    en: { amt: 'Amount', dur: 'Duration', typ: 'Type', food: 'Food', hint: 'Scroll to choose', unit: 'ml', min: 'min', h1: '1 h', h15: '1.5 h', h2: '2 h', h3: '3 h',
      dia: ['Pee', 'Poop', 'Pee and poop', 'Dry'], foods: ['Banana', 'Avocado', 'Sweet potato', 'Apple', 'Carrot', 'Rice', 'Egg', 'Peanut butter', 'Tahini', 'Vegetable soup', 'Pumpkin', 'Zucchini', 'Potato', 'Broccoli', 'Pear', 'Peach', 'Yogurt', 'Cottage cheese', 'Chicken', 'Lentils', 'Oatmeal', 'Bread', 'Hummus', 'Fish', 'Tomato', 'Cucumber', 'Mango', 'Pasta'] },
    es: { amt: 'Cantidad', dur: 'Duración', typ: 'Tipo', food: 'Comida', hint: 'Desplaza para elegir', unit: 'ml', min: 'min', h1: '1 h', h15: '1,5 h', h2: '2 h', h3: '3 h',
      dia: ['Pipí', 'Caca', 'Pipí y caca', 'Seco'], foods: ['Plátano', 'Aguacate', 'Batata', 'Manzana', 'Zanahoria', 'Arroz', 'Huevo', 'Crema de cacahuete', 'Tahini', 'Sopa de verduras', 'Calabaza', 'Calabacín', 'Patata', 'Brócoli', 'Pera', 'Melocotón', 'Yogur', 'Queso fresco', 'Pollo', 'Lentejas', 'Avena', 'Pan', 'Hummus', 'Pescado', 'Tomate', 'Pepino', 'Mango', 'Pasta'] },
    ar: { amt: 'الكمية', dur: 'المدة', typ: 'النوع', food: 'الطعام', hint: 'مرري للاختيار', unit: 'مل', min: 'دقائق', h1: 'ساعة', h15: 'ساعة ونصف', h2: 'ساعتان', h3: '3 ساعات',
      dia: ['بول', 'براز', 'بول وبراز', 'جاف'], foods: ['موز', 'أفوكادو', 'بطاطا حلوة', 'تفاح', 'جزر', 'أرز', 'بيض', 'زبدة الفول السوداني', 'طحينة', 'شوربة خضار', 'يقطين', 'كوسا', 'بطاطس', 'بروكلي', 'كمثرى', 'خوخ', 'زبادي', 'جبنة بيضاء', 'دجاج', 'عدس', 'شوفان', 'خبز', 'حمص', 'سمك', 'طماطم', 'خيار', 'مانجو', 'معكرونة'] },
    ru: { amt: 'Количество', dur: 'Длительность', typ: 'Тип', food: 'Продукт', hint: 'Прокрутите для выбора', unit: 'мл', min: 'мин', h1: '1 ч', h15: '1,5 ч', h2: '2 ч', h3: '3 ч',
      dia: ['Пи-пи', 'Какашки', 'Пи-пи и какашки', 'Сухой'], foods: ['Банан', 'Авокадо', 'Батат', 'Яблоко', 'Морковь', 'Рис', 'Яйцо', 'Арахисовая паста', 'Тахини', 'Овощной суп', 'Тыква', 'Кабачок', 'Картофель', 'Брокколи', 'Груша', 'Персик', 'Йогурт', 'Творог', 'Курица', 'Чечевица', 'Овсянка', 'Хлеб', 'Хумус', 'Рыба', 'Помидор', 'Огурец', 'Манго', 'Паста'] },
    fr: { amt: 'Quantité', dur: 'Durée', typ: 'Type', food: 'Aliment', hint: 'Faites défiler pour choisir', unit: 'ml', min: 'min', h1: '1 h', h15: '1,5 h', h2: '2 h', h3: '3 h',
      dia: ['Pipi', 'Caca', 'Pipi et caca', 'Sec'], foods: ['Banane', 'Avocat', 'Patate douce', 'Pomme', 'Carotte', 'Riz', 'Œuf', 'Beurre de cacahuète', 'Tahini', 'Soupe de légumes', 'Potiron', 'Courgette', 'Pomme de terre', 'Brocoli', 'Poire', 'Pêche', 'Yaourt', 'Fromage blanc', 'Poulet', 'Lentilles', 'Flocons d\'avoine', 'Pain', 'Houmous', 'Poisson', 'Tomate', 'Concombre', 'Mangue', 'Pâtes'] }
  };
  window.BBQ = Q;
  var ITEM = 44, VMIN = 10, VMAX = 300, VSTEP = 10, VDEF = 90, FAST = [60, 70, 80, 90, 100, 120, 150];
  var type = '', sel = null, wheelVal = null, wTimer = null, quietUntil = 0;

  function L() { var e = document.getElementById('langSelect'); var v = (e && e.value) || 'he'; return Q[v] ? v : 'he'; }
  function q() { return Q[L()]; }
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var css = document.createElement('style');
  css.textContent = '#bbQuick{margin:0 0 12px}#bbQuick .bq-t{font-size:13px;color:#666;margin:6px 0}' +
    '#bbQuick .bq-chips{display:flex;flex-wrap:wrap;gap:8px}#bbQuick .bq-chip{min-height:44px;padding:8px 14px;border:1.5px solid #E8B4A2;border-radius:22px;background:#fff;font-size:15px;color:#332C27;cursor:pointer;font-family:inherit}' +
    '#bbQuick .bq-chip.on{background:#B87355;border-color:#B87355;color:#fff;font-weight:600}' +
    '#bbQuick .bq-wrap{position:relative;margin:10px auto 0;width:170px;height:' + (ITEM * 3) + 'px}' +
    '#bbQuick .bq-wheel{height:100%;overflow-y:auto;scroll-snap-type:y mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:' + ITEM + 'px 0;box-sizing:border-box;border-radius:12px;background:#FAF6F0}' +
    '#bbQuick .bq-wheel::-webkit-scrollbar{display:none}' +
    '#bbQuick .bq-i{height:' + ITEM + 'px;line-height:' + ITEM + 'px;text-align:center;scroll-snap-align:center;font-size:18px;color:#7A6F68;cursor:pointer}' +
    '#bbQuick .bq-i.on{color:#332C27;font-weight:700;font-size:22px}' +
    '#bbQuick .bq-bar{position:absolute;left:0;right:0;top:' + ITEM + 'px;height:' + ITEM + 'px;border-top:2px solid #D48C70;border-bottom:2px solid #D48C70;pointer-events:none;border-radius:6px}' +
    '#bbQuick .bq-read{text-align:center;font-size:13px;color:#B87355;min-height:18px;margin-top:6px}';
  document.head.appendChild(css);

  function host() {
    var h = document.getElementById('bbQuick');
    if (!h) { var fg = document.getElementById('actionDetail').closest('.form-group'); h = document.createElement('div'); h.id = 'bbQuick'; fg.parentNode.insertBefore(h, fg); }
    return h;
  }
  function chips(title, items) {
    return '<div class="bq-t">' + esc(title) + '</div><div class="bq-chips">' + items.map(function (it, i) { return '<button type="button" class="bq-chip" data-v="' + esc(it) + '">' + esc(it) + '</button>'; }).join('') + '</div>';
  }
  function durItems() { var s = q(), m = s.min; return ['10 ' + m, '15 ' + m, '30 ' + m, s.h1, s.h15]; }
  function wheelHtml() {
    var s = q(), n = [], v;
    for (v = VMIN; v <= VMAX; v += VSTEP) n.push('<div class="bq-i" data-n="' + v + '">' + v + '</div>');
    var fast = FAST.map(function (x) { return '<button type="button" class="bq-chip bq-fast" data-n="' + x + '">' + x + '</button>'; }).join('');
    return '<div class="bq-t">' + esc(s.amt) + ' (' + esc(s.unit) + ')</div><div class="bq-chips">' + fast + '</div>' +
      '<div class="bq-wrap" dir="ltr"><div class="bq-wheel" id="bqW">' + n.join('') + '</div><div class="bq-bar"></div></div><div class="bq-read" id="bqR"></div>';
  }
  function setWheel(v, touched) {
    var w = document.getElementById('bqW'); if (!w) return;
    var idx = Math.round((v - VMIN) / VSTEP);
    w.scrollTo({ top: idx * ITEM, behavior: touched ? 'smooth' : 'auto' });
    mark(v, touched);
  }
  function mark(v, touched) {
    var w = document.getElementById('bqW'); if (!w) return;
    Array.prototype.forEach.call(w.children, function (c) { c.classList.toggle('on', Number(c.getAttribute('data-n')) === v); });
    Array.prototype.forEach.call(document.querySelectorAll('#bbQuick .bq-fast'), function (c) { c.classList.toggle('on', touched && Number(c.getAttribute('data-n')) === v); });
    var r = document.getElementById('bqR');
    if (touched) { wheelVal = v; if (r) r.textContent = v + ' ' + q().unit; } else if (r) r.textContent = q().hint;
  }
  function build() {
    var h = host(), s = q(); sel = null; wheelVal = null;
    if (type === 'bottle' || type === 'pump') h.innerHTML = wheelHtml();
    else if (type === 'nursing' || type === 'sleep') h.innerHTML = (type === 'sleep' && window.BBSleep ? BBSleep.html() : '') + chips(s.dur, type === 'sleep' ? durItems().concat([s.h2, s.h3]) : ['5 ' + s.min, '10 ' + s.min, '15 ' + s.min, '20 ' + s.min, '30 ' + s.min]);
    else if (type === 'diaper') h.innerHTML = chips(s.typ, s.dia);
    else if (type === 'tasting') h.innerHTML = chips(s.food, s.foods);
    else h.innerHTML = '';
    if (type === 'sleep' && window.BBSleep) BBSleep.bind(h);
    var w = document.getElementById('bqW');
    if (w) {
      quietUntil = Date.now() + 400; setWheel(VDEF, false);
      w.onscroll = function () { if (Date.now() < quietUntil) return; clearTimeout(wTimer); wTimer = setTimeout(function () { var v = VMIN + Math.max(0, Math.min((VMAX - VMIN) / VSTEP, Math.round(w.scrollTop / ITEM))) * VSTEP; mark(v, true); }, 90); };
      w.onclick = function (e) { var t = e.target.closest('.bq-i'); if (t) setWheel(Number(t.getAttribute('data-n')), true); };
    }
    Array.prototype.forEach.call(h.querySelectorAll('.bq-fast'), function (b) { b.onclick = function () { setWheel(Number(b.getAttribute('data-n')), true); }; });
    Array.prototype.forEach.call(h.querySelectorAll('.bq-chip:not(.bq-fast)'), function (b) {
      b.onclick = function () { var on = b.classList.contains('on'); Array.prototype.forEach.call(h.querySelectorAll('.bq-chip'), function (x) { x.classList.remove('on'); }); if (!on) { b.classList.add('on'); sel = b.getAttribute('data-v'); } else sel = null; };
    });
  }
  function quickText() { return (type === 'bottle' || type === 'pump') ? (wheelVal ? wheelVal + ' ' + q().unit : '') : (sel || ''); }

  var _open = window.openModal;
  window.openModal = function (t) { type = t; _open(t); build(); };
  var _save = window.saveActivity;
  window.saveActivity = function () {
    var inp = document.getElementById('actionDetail'), qt = quickText();
    if (inp && qt) inp.value = [qt, inp.value.trim()].filter(Boolean).join(' • ');
    _save(); build();
  };
  var _cl = window.changeLanguage;
  window.changeLanguage = function (l) { if (_cl) _cl(l); var m = document.getElementById('actionModal'); if (m && m.style.display === 'flex') build(); };
})();
