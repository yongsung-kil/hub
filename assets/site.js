// 서버 없이 화면 안에서만 동작한다. 글 화면의 좁히기와 설명서의 쪽 넘기기.
(function () {
  var list = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };

  // 글 화면: 주제어, 검색, 종류, 사람으로 카드와 최근 글을 좁힌다
  var grid = document.getElementById('cards');
  if (grid) {
    var cards = list('#cards .card'), rows = list('#recent .row');
    var tagBar = document.getElementById('tagBar'), personSel = document.getElementById('person');
    var state = { q: '', type: '전체', person: '전체', tag: new URLSearchParams(location.search).get('tag') || '전체' };
    var tagsOf = function (el) { return (el.dataset.tags || '').split('|').filter(Boolean); };

    var counts = {}, people = {};
    cards.forEach(function (c) {
      tagsOf(c).forEach(function (t) { counts[t] = (counts[t] || 0) + 1; });
      people[c.dataset.person] = true;
    });
    var tags = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a] || a.localeCompare(b); });
    [['전체', cards.length]].concat(tags.map(function (t) { return [t, counts[t]]; })).forEach(function (p) {
      var b = document.createElement('button');
      b.dataset.tag = p[0];
      b.textContent = p[0] + ' ' + p[1];
      tagBar.appendChild(b);
    });
    Object.keys(people).sort().forEach(function (p) {
      var o = document.createElement('option');
      o.textContent = p;
      personSel.appendChild(o);
    });

    var draw = function () {
      var q = state.q.trim().toLowerCase(), shown = {}, n = 0;
      cards.forEach(function (c) {
        var ok = (!q || c.dataset.text.toLowerCase().indexOf(q) >= 0)
          && (state.tag === '전체' || tagsOf(c).indexOf(state.tag) >= 0)
          && (state.person === '전체' || c.dataset.person === state.person)
          && (state.type === '전체' || c.dataset.types.indexOf(state.type) >= 0);
        c.hidden = !ok;
        if (ok) shown[c.dataset.topic] = true;
      });
      document.getElementById('noCards').hidden = Object.keys(shown).length > 0;
      rows.forEach(function (r) {
        var ok = shown[r.dataset.topic] && (state.type === '전체' || r.dataset.type === state.type) && n < 5;
        r.hidden = !ok;
        if (ok) n++;
      });
      document.getElementById('recentTitle').textContent = state.tag === '전체' ? '최근 글' : '「' + state.tag + '」의 최근 글';
      list('#tagBar button').forEach(function (b) { b.classList.toggle('on', b.dataset.tag === state.tag); });
      list('#typeChips button').forEach(function (b) { b.classList.toggle('on', b.dataset.type === state.type); });
      try { history.replaceState(null, '', state.tag === '전체' ? location.pathname : location.pathname + '?tag=' + encodeURIComponent(state.tag)); } catch (e) {}
    };

    document.addEventListener('click', function (ev) {
      var tg = ev.target.closest('[data-tag]');
      if (tg) { ev.preventDefault(); state.tag = tg.dataset.tag; draw(); window.scrollTo(0, 0); return; }
      var tp = ev.target.closest('#typeChips [data-type]');
      if (tp) { state.type = tp.dataset.type; draw(); }
    });
    document.getElementById('q').addEventListener('input', function (ev) { state.q = ev.target.value; draw(); });
    personSel.addEventListener('change', function (ev) { state.person = ev.target.value; draw(); });
    draw();
  }

  // 설명서: 쪽을 하나씩 보여 주고 왼쪽 목차와 화살표 키로 넘긴다
  var guide = document.querySelector('.guide');
  if (guide) {
    var slides = list('.guide .slide'), toc = guide.querySelector('.toc'), cur = 0;
    var m = location.hash.match(/^#(\d+)$/);
    if (m) cur = Math.min(slides.length, Math.max(1, Number(m[1]))) - 1;
    slides.forEach(function (s, i) {
      var li = document.createElement('li');
      li.textContent = s.dataset.title;
      li.addEventListener('click', function () { show(i); });
      toc.appendChild(li);
    });
    var show = function (i) {
      cur = Math.min(slides.length - 1, Math.max(0, i));
      slides.forEach(function (s, k) { s.hidden = k !== cur; });
      list('.toc li').forEach(function (li, k) { li.classList.toggle('on', k === cur); });
      document.getElementById('slideNo').textContent = (cur + 1) + ' / ' + slides.length;
      try { history.replaceState(null, '', '#' + (cur + 1)); } catch (e) {}
    };
    document.getElementById('slidePrev').addEventListener('click', function () { show(cur - 1); });
    document.getElementById('slideNext').addEventListener('click', function () { show(cur + 1); });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowRight') show(cur + 1);
      if (ev.key === 'ArrowLeft') show(cur - 1);
    });
    document.querySelector('.slide-nav').hidden = false;
    show(cur);
  }
})();
