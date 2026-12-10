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
  function hero(p) {
    return '<section class="hero"><div><div class="meta"><b>' + esc(p.r) + '</b><time>' + fmt(p.d) + '</time></div><h1>' + esc(p.t) + '</h1>' +
      (p.x ? '<p>' + esc(p.x) + '</p>' : '') + '<a class="go" href="' + p.u + '" aria-label="Читати"><svg viewBox="0 0 24 24"><path d="M4 12h16M14 6l6 6-6 6"/></svg></a></div>' +
      '<a class="pic" href="' + p.u + '">' + (p.c ? '<img src="' + p.c + '" alt="">' : '') + '</a></section>';
  }
  function lead(p) {
    return '<a class="lead" href="' + p.u + '">' + ph(p, true) + meta(p) + '<h2>' + esc(p.t) + '</h2>' + (p.x ? '<p>' + esc(p.x) + '</p>' : '') + '</a>';
  }
  function sitem(p) {
    return '<a class="sitem" href="' + p.u + '">' + ph(p, false) + '<div><h4>' + esc(p.t) + '</h4>' + meta(p) + '</div></a>';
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
    [].forEach.call($nav, function (a) { a.classList.toggle('on', ((a.getAttribute('data-r') === '' ? 'all' : a.getAttribute('data-r')) === state.rubric)); });
    if (front && list.length > 8) {
      var lp = list.filter(function (p) { return p.c; })[0] || list[0];
      var rest = list.filter(function (p) { return p !== lp; });
      var withc = rest.filter(function (p) { return p.c; });
      var act = withc.slice(0, 6);
      var tod = withc.slice(6, 10);
      var used = act.concat(tod, [lp]);
      $lead.innerHTML = hero(lp) + '<div class="two"><section><h2 class="h2">Актуальне</h2><div class="cards3">' + act.map(card).join('') +
        '</div></section><aside><h2 class="h2 sm">Головне сьогодні</h2><div class="today">' + tod.map(sitem).join('') + '</div><div data-ad="side"></div></aside></div>';
      feed = list.filter(function (p) { return used.indexOf(p) < 0; });
    } else { $lead.innerHTML = ''; }
    $ttl.textContent = state.q ? 'Результати пошуку' : (state.rubric === 'all' ? 'Усі новини' : state.rubric);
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

