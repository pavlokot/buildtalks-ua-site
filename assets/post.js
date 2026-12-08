(function () {
  var doc = document, art = doc.querySelector('.post');
  if (!art) return;
  function el(tag, cls, html) { var e = doc.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  /* ---------- reading progress + back to top ---------- */
  var bar = el('div', 'progress', '<i></i>'); doc.body.appendChild(bar);
  var up = el('button', 'totop', '↑'); up.type = 'button'; up.setAttribute('aria-label', 'Нагору'); doc.body.appendChild(up);
  up.onclick = function () { window.scrollTo({ top: 0, behavior: 'smooth' }); };
  function onScroll() {
    var r = art.getBoundingClientRect(), total = r.height - window.innerHeight * 0.5;
    var p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
    bar.firstChild.style.width = (p * 100) + '%';
    up.classList.toggle('on', window.scrollY > 900);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- toast ---------- */
  var tt;
  function toast(msg) {
    var t = doc.querySelector('.toast') || doc.body.appendChild(el('div', 'toast'));
    t.textContent = msg; t.classList.add('on'); clearTimeout(tt);
    tt = setTimeout(function () { t.classList.remove('on'); }, 1800);
  }

  /* ---------- share ---------- */
  var url = location.href.split('#')[0], title = (doc.querySelector('h1') || {}).textContent || doc.title;
  function copyLink() {
    function fallback() {
      var ta = el('textarea'); ta.value = url; ta.style.position = 'fixed'; ta.style.opacity = '0'; doc.body.appendChild(ta);
      ta.select(); try { doc.execCommand('copy'); toast('Посилання скопійовано'); } catch (e) { toast('Не вдалося скопіювати'); }
      doc.body.removeChild(ta);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(function () { toast('Посилання скопійовано'); }, fallback);
    else fallback();
  }
  var nets = [
    ['Telegram', 'https://t.me/share/url?url={u}&text={t}'],
    ['Facebook', 'https://www.facebook.com/sharer/sharer.php?u={u}'],
    ['X', 'https://twitter.com/intent/tweet?url={u}&text={t}']
  ];
  [].forEach.call(doc.querySelectorAll('[data-share]'), function (box) {
    if (navigator.share) {
      var b = el('button', 'pill native', 'Поділитися'); b.type = 'button';
      b.onclick = function () { navigator.share({ title: title, url: url }).catch(function () {}); };
      box.appendChild(b);
    }
    nets.forEach(function (n) {
      var a = el('a', 'pill', n[0]);
      a.href = n[1].replace('{u}', encodeURIComponent(url)).replace('{t}', encodeURIComponent(title));
      a.target = '_blank'; a.rel = 'noopener noreferrer'; box.appendChild(a);
    });
    var c = el('button', 'pill', 'Копіювати посилання'); c.type = 'button'; c.onclick = copyLink; box.appendChild(c);
  });

  /* ---------- text size ---------- */
  var fz = 1;
  try { fz = parseFloat(localStorage.getItem('bt_fz')) || 1; } catch (e) {}
  function setFz(v) {
    fz = Math.min(1.3, Math.max(0.85, v));
    doc.documentElement.style.setProperty('--fz', fz);
    try { localStorage.setItem('bt_fz', fz); } catch (e) {}
  }
  setFz(fz);
  [].forEach.call(doc.querySelectorAll('[data-fs]'), function (b) {
    b.onclick = function () { setFz(fz + (+b.getAttribute('data-fs')) * 0.075); };
  });

  /* ---------- lightbox (arrows, keyboard, swipe) ---------- */
  var links = [].slice.call(doc.querySelectorAll('[data-full]'));
  if (!links.length) return;
  var lb = el('div', 'lb', '<img alt=""><button class="x" type="button" aria-label="Закрити">✕</button>' +
    '<button class="p" type="button" aria-label="Попереднє">‹</button><button class="n" type="button" aria-label="Наступне">›</button><div class="c"></div>');
  doc.body.appendChild(lb);
  var im = lb.querySelector('img'), cnt = lb.querySelector('.c'), i = 0;
  if (links.length < 2) { lb.querySelector('.p').style.display = 'none'; lb.querySelector('.n').style.display = 'none'; }
  function show(k) {
    i = (k + links.length) % links.length; im.src = links[i].getAttribute('href');
    cnt.textContent = links.length > 1 ? (i + 1) + ' / ' + links.length : '';
    var nx = new Image(); nx.src = links[(i + 1) % links.length].getAttribute('href');
  }
  function open(k) { show(k); lb.classList.add('on'); doc.body.style.overflow = 'hidden'; }
  function close() { lb.classList.remove('on'); doc.body.style.overflow = ''; }
  links.forEach(function (a, k) { a.addEventListener('click', function (e) { e.preventDefault(); open(k); }); });
  lb.querySelector('.x').onclick = close;
  lb.querySelector('.p').onclick = function (e) { e.stopPropagation(); show(i - 1); };
  lb.querySelector('.n').onclick = function (e) { e.stopPropagation(); show(i + 1); };
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  doc.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('on')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
  var sx = 0, sy = 0;
  lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(i + (dx < 0 ? 1 : -1));
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) close();
  }, { passive: true });
})();
