(function () {
  var P = window.POSTS || [], R = window.RUBRICS || [], PAGE = 18;
  var MONTHS = ['січня','лютого','березня','квітня','травня','червня','липня','серпня','вересня','жовтня','листопада','грудня'];
  function fmt(d) { var a = d.slice(0, 10).split('-'); return +a[2] + ' ' + MONTHS[+a[1] - 1] + ' ' + a[0]; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  var state = { rubric: 'all', q: '', shown: PAGE };
  var $lead = document.getElementById('lead'), $grid = document.getElementById('grid'), $more = document.getElementById('more'),
      $count = document.getElementById('count'), $ttl = document.getElementById('ttl'), $q = document.getElementById('q'),
      $nav = document.querySelectorAll('.nav a');

  function ph(p, withBadge) {
    if (!p.c) return '<div class="ph noimg"><span>' + esc(p.r) + '</span></div>';
    return '<div class="ph"><img src="' + p.c + '" alt="" loading="lazy" decoding="async">' +
      (withBadge && p.n > 1 ? '<span class="badge">' + p.n + ' фото</span>' : '') +
      (withBadge && p.v ? '<span class="badge play">▶ відео</span>' : '') + '</div>';
  }
  function meta(p) { return '<div class="meta"><span class="rub">' + esc(p.r) + '</span><time>' + fmt(p.d) + '</time></div>'; }
  function card(p) {
    return '<a class="card" href="' + p.u + '">' + ph(p, true) + '<div class="cb">' + meta(p) + '<h3>' + esc(p.t) + '</h3>' +
      (p.x ? '<p>' + esc(p.x) + '</p>' : '') + '</div></a>';
  }
  function lead(p) {
    return '<a class="lead" href="' + p.u + '">' + ph(p, true) + meta(p) + '<h2>' + esc(p.t) + '</h2>' + (p.x ? '<p>' + esc(p.x) + '</p>' : '') + '</a>';
  }
  function sitem(p) {
    return '<a class="sitem" href="' + p.u + '"><div>' + meta(p) + '<h4>' + esc(p.t) + '</h4></div>' + ph(p, false) + '</a>';
  }
  function matches(p) {
    if (state.rubric !== 'all' && p.r !== state.rubric) return false;
    if (state.q) {
      var w = state.q.toLowerCase().split(/\s+/).filter(Boolean);
      for (var i = 0; i < w.length; i++) if (p.q.indexOf(w[i]) < 0) return false;
    }
    return true;
  }
  function readHash() {
    var h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
    if (h.indexOf('q=') === 0) { state.q = h.slice(2); state.rubric = 'all'; $q.value = state.q; return; }
    state.rubric = R.some(function (r) { return r.name === h; }) ? h : 'all';
  }
  function render() {
    var list = P.filter(matches), front = state.rubric === 'all' && !state.q, feed = list;
    [].forEach.call($nav, function (a) { a.classList.toggle('on', (a.getAttribute('data-r') || 'all') === state.rubric); });
    if (front && list.length > 3) {
      var lp = list.filter(function (p) { return p.c; })[0] || list[0];
      var rest = list.filter(function (p) { return p !== lp; });
      var side = rest.slice(0, 3);
      $lead.innerHTML = '<div class="top-grid">' + lead(lp) + '<aside class="side"><div class="side-h">Також сьогодні в стрічці</div>' + side.map(sitem).join('') + '<div data-ad="side"></div></aside></div>';
      feed = rest.slice(3);
    } else { $lead.innerHTML = ''; }
    $ttl.textContent = state.q ? 'Результати пошуку' : (state.rubric === 'all' ? 'Останні новини' : state.rubric);
    $count.textContent = list.length + ' ' + (list.length === 1 ? 'матеріал' : 'матеріалів');
    var part = feed.slice(0, state.shown);
    var cards = part.map(card);
    if (window.__adFeed) if (cards.length > 6) cards.splice(6, 0, window.__adFeed());
    $grid.innerHTML = part.length ? cards.join('') : '<div class="empty">Нічого не знайдено. Спробуйте інший запит.</div>';
    var $cols = document.getElementById('cols'); if ($cols) $cols.style.display = front ? '' : 'none';
    $more.style.display = feed.length > state.shown ? '' : 'none';
    if (window.adsInit) window.adsInit();
  }
  window.addEventListener('hashchange', function () { readHash(); state.shown = PAGE; render(); window.scrollTo(0, 0); });
  $more.querySelector('button').addEventListener('click', function () { state.shown += PAGE; render(); });
  var t;
  $q.addEventListener('input', function () { clearTimeout(t); t = setTimeout(function () { state.q = $q.value.trim(); state.shown = PAGE; render(); }, 150); });
  readHash(); render();
})();
