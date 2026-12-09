window.ADS=[{"id": "tg-top", "slot": "top", "kind": "house", "theme": "yellow", "title": "BuildTalks UA в Telegram", "text": "Новини будівництва й девелопменту щодня — підписуйтесь на канал", "cta": "Підписатися", "url": "https://t.me/BuildTalksUA", "weight": 3, "house": true}, {"id": "your-top", "slot": "top", "kind": "house", "theme": "navy", "title": "Тут може бути ваш банер", "text": "Формат 970×90 · аудиторія девелоперів, архітекторів, інвесторів", "cta": "Розмістити рекламу", "url": "reklama.html", "weight": 1, "house": true}, {"id": "tg-side", "slot": "side", "kind": "house", "theme": "yellow", "title": "Не пропускайте головне", "text": "Підпишіться на @BuildTalksUA — коротко про ринок, політику та міста", "cta": "Відкрити Telegram", "url": "https://t.me/BuildTalksUA", "weight": 2, "house": true}, {"id": "your-side", "slot": "side", "kind": "house", "theme": "line", "title": "Рекламне місце 300×250", "text": "Покажіть продукт, ЖК чи вакансію цільовій аудиторії", "cta": "Умови", "url": "reklama.html", "weight": 1, "house": true}, {"id": "your-feed", "slot": "feed", "kind": "house", "theme": "navy", "title": "Партнерський матеріал", "text": "Нативна картка у стрічці: заголовок, фото, посилання з позначкою «Реклама»", "cta": "Розмістити", "url": "reklama.html", "weight": 1, "house": true}, {"id": "tg-article", "slot": "article", "kind": "house", "theme": "yellow", "title": "Читайте нас у Telegram", "text": "Усі новини каналу BuildTalks UA — вчасно й без зайвого шуму", "cta": "Підписатися", "url": "https://t.me/BuildTalksUA", "weight": 2, "house": true}, {"id": "your-article", "slot": "article", "kind": "house", "theme": "line", "title": "Партнер статті", "text": "Банер у тексті новини: найвища видимість і клікабельність", "cta": "Умови", "url": "reklama.html", "weight": 1, "house": true}, {"id": "tg-sticky", "slot": "sticky", "kind": "house", "theme": "yellow", "title": "Новини в Telegram", "text": "@BuildTalksUA", "cta": "Читати", "url": "https://t.me/BuildTalksUA", "weight": 1, "house": true}, {"id": "r-kan-side", "slot": "side", "kind": "image", "img": "ads/kan-25.png", "title": "KAN — створюємо разом, святкуємо разом", "url": "reklama.html", "weight": 3}, {"id": "r-friday-side", "slot": "side", "kind": "image", "img": "ads/intergal-friday.png", "title": "Intergal Friday — лімітована пропозиція", "url": "reklama.html", "weight": 3}, {"id": "r-city-side", "slot": "sticky", "kind": "photo", "img": "ads/intergal-city.png", "title": "Новий ритм Печерська", "url": "reklama.html", "weight": 3, "brand": "Intergal City", "text": "", "cta": "Детальніше"}, {"id": "r-riel-art", "slot": "article", "kind": "image", "img": "ads/riel-million.webp", "title": "РІЕЛ — мільйон на мрію", "url": "reklama.html", "weight": 3}, {"id": "r-friday-art", "slot": "article", "kind": "image", "img": "ads/intergal-friday.png", "title": "Intergal Friday", "url": "reklama.html", "weight": 1}, {"id": "r-riel-top", "slot": "top", "kind": "photo", "img": "ads/riel-million.webp", "brand": "РІЕЛ · Brother · Sister", "title": "Мільйон на мрію від РІЕЛ", "text": "Вигравайте знижку 1 млн грн на нову квартиру", "cta": "Взяти участь", "url": "reklama.html", "weight": 3}, {"id": "r-bud-top", "slot": "top", "kind": "photo", "img": "ads/intergal-bud-23.webp", "brand": "Інтергал-Буд", "title": "Нам 23 роки. Дякуємо за довіру", "text": "Квартири в Intergal City та «Сирецьких садах»", "cta": "Дізнатися більше", "url": "reklama.html", "weight": 2}, {"id": "r-kan-stk", "slot": "sticky", "kind": "photo", "img": "ads/kan-25.png", "brand": "KAN", "title": "Створюємо разом. Святкуємо разом.", "text": "", "cta": "Детальніше", "url": "reklama.html", "weight": 3}, {"id": "r-bud-feed", "slot": "feed", "kind": "photo", "img": "ads/intergal-bud-23.webp", "brand": "Інтергал-Буд", "title": "Нам 23 роки. Дякуємо за довіру", "text": "Квартири в Intergal City на Печерську та «Сирецьких садах» — розстрочка до 4 років", "cta": "Дізнатися більше", "url": "reklama.html", "weight": 3}, {"id": "r-kan-feed", "slot": "feed", "kind": "photo", "img": "ads/kan-25.png", "brand": "KAN", "title": "Створюємо разом. Святкуємо разом.", "text": "25 років будуємо житло, в якому хочеться жити", "cta": "Детальніше", "url": "reklama.html", "weight": 3}];
(function () {
  var A = (window.ADS || []), today = new Date().toISOString().slice(0, 10);
  function ok(b) { return (!b.from || b.from <= today) && (!b.to || b.to >= today); }
  function pick(slot) {
    var l = A.filter(function (b) { return b.slot === slot && ok(b); });
    var paid = l.filter(function (b) { return !b.house; });
    if (paid.length) l = paid;
    var s = l.reduce(function (a, b) { return a + (b.weight || 1); }, 0), r = Math.random() * s;
    for (var i = 0; i < l.length; i++) { r -= (l[i].weight || 1); if (r <= 0) return l[i]; }
    return l[0];
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  var pre = document.body.getAttribute('data-pre') || '';
  function url(b) { return /^https?:/.test(b.url) ? b.url : pre + b.url; }
  function html(b, slot) {
    var rel = b.house ? 'noopener' : 'sponsored noopener noreferrer';
    var lbl = b.house ? '' : '<span class="ad-l">Реклама</span>';
    if (b.kind === 'photo') return lbl + '<a class="ad-p" href="' + esc(url(b)) + '" target="_blank" rel="' + rel + '"><span class="ad-img" style="background-image:url(' + esc(pre + b.img) + ')"></span><span class="ad-body"><span class="ad-brand">' + esc(b.brand) + '</span><span class="ad-t">' + esc(b.title) + '</span><span class="ad-x">' + esc(b.text) + '</span><span class="ad-b">' + esc(b.cta || 'Детальніше') + ' →</span></span></a>';
    if (b.kind === 'image') return lbl + '<a href="' + esc(url(b)) + '" target="_blank" rel="' + rel + '"><img src="' + esc(pre + b.img) + '" alt="' + esc(b.title || '') + '" loading="lazy"></a>';
    return lbl + '<a class="ad-c th-' + esc(b.theme || 'navy') + '" href="' + esc(url(b)) + '" target="_blank" rel="' + rel + '"><span class="ad-t">' + esc(b.title) + '</span><span class="ad-x">' + esc(b.text) + '</span><span class="ad-b">' + esc(b.cta || 'Детальніше') + ' →</span></a>';
  }
  function init() {
  [].forEach.call(document.querySelectorAll('[data-pre-link]'), function (l) { l.setAttribute('href', pre + 'reklama.html'); });
  [].forEach.call(document.querySelectorAll('[data-ad]:not(.ad)'), function (el) {
    var slot = el.getAttribute('data-ad'), b = pick(slot);
    if (pre && (slot === 'top' || slot === 'sticky')) { el.style.display = 'none'; return; }
    if (!b) { el.style.display = 'none'; return; }
    if (slot === 'sticky' && sessionStorage.getItem('adx')) { el.style.display = 'none'; return; }
    el.innerHTML = html(b, slot) + (slot === 'sticky' ? '<button class="ad-x-btn" aria-label="Закрити">×</button>' : '');
    el.classList.add('ad', 'ad-' + slot);
    var x = el.querySelector('.ad-x-btn');
    if (x) x.addEventListener('click', function () { sessionStorage.setItem('adx', 1); el.style.display = 'none'; });
  });
  }
  window.adsInit = init; init();
  window.__adFeed = function () { var b = pick('feed'); return b ? '<div class="card ad ad-feed">' + html(b, 'feed') + '</div>' : ''; };
})();
