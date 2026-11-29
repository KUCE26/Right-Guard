/* Right Guard 첫 화면 — 책 펼치기, 장 넘기기, 덮기
   기록을 남기지 않는다(localStorage 안 씀). */
(function () {
  'use strict';

  var tome = document.getElementById('tome');
  var pos = document.getElementById('tome-pos');
  var pageL = document.getElementById('page-l');
  var pageR = document.getElementById('page-r');
  var slotL = document.getElementById('slot-l');
  var slotR = document.getElementById('slot-r');
  var gutter = document.getElementById('gutter');
  var openHit = document.getElementById('open-hit');
  var hint = document.getElementById('hint');
  var controls = document.getElementById('controls');
  var count = document.getElementById('count');
  var flipFront = document.getElementById('flip-front');
  var flipBack = document.getElementById('flip-back');
  var coverFront = tome.querySelector('.cover-front');
  if (!tome || !pos) return;

  /* 각 장: 왼쪽 면·오른쪽 면 내용 */
  var spreads = Array.prototype.map.call(document.querySelectorAll('#chapters .chapter'), function (li) {
    return {
      label: li.getAttribute('data-label') || '',
      l: li.querySelector('[data-side="l"]').innerHTML,
      r: li.querySelector('[data-side="r"]').innerHTML
    };
  });
  if (!spreads.length) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* book.css의 좁은 세로 화면 조건과 같다 */
  var vertical = window.matchMedia('(max-width: 700px) and (orientation: portrait)');
  /* 단계별 시간(ms). book.css의 transition과 맞춘다 */
  var T = reduce ? { lift: 0, open: 0, turn: 0, end: 0, flip: 0 } : { lift: 700, open: 900, turn: 700, end: 900, flip: 900 };
  var at = 0;
  var busy = false;

  function wait(ms) { return new Promise(function (done) { setTimeout(done, ms); }); }
  function reflow(el) { return el.offsetWidth; }
  function show(i) { slotL.innerHTML = spreads[i].l; slotR.innerHTML = spreads[i].r; }

  function update() {
    var last = at === spreads.length - 1;
    count.textContent = (at + 1) + ' / ' + spreads.length + ' · ' + spreads[at].label;
    controls.querySelector('[data-go="prev"]').disabled = at === 0;
    controls.querySelector('[data-go="next"]').setAttribute('aria-label', last ? '책 덮기' : '다음 장');
    var v = vertical.matches;
    hint.textContent = (v ? '위 면: 이전 장 · 아래 면: ' : '왼쪽 면: 이전 장 · 오른쪽 면: ') + (last ? '책 덮기' : '다음 장');
  }

  /* 평면 ↔ 3D 전환은 움직임 없이 한 번에 (켜 두면 표지가 한 번 뒤집혀 보인다) */
  function settle(on) {
    tome.classList.add('no-anim');
    tome.classList.toggle('is-settled', on);
    reflow(tome);
    tome.classList.remove('no-anim');
    reflow(tome);
  }

  /* 펼치기: 책상에서 들어 올림 → 표지가 열림 */
  function openBook() {
    if (busy || tome.getAttribute('data-phase') !== 'closed') return;
    busy = true;
    at = 0;
    show(0);
    tome.setAttribute('data-phase', 'lift');
    hint.textContent = '';
    wait(T.lift).then(function () {
      tome.setAttribute('data-phase', 'open');
      return wait(T.open);
    }).then(function () {
      settle(true);
      tome.classList.add('is-open');
      controls.hidden = false;
      update();
      controls.querySelector('[data-go="next"]').focus({ preventScroll: true });
      busy = false;
    });
  }

  /* 같은 모양을 유지한 채 상태만 바꿀 때 (움직임 없이) */
  function swap(fn) {
    tome.classList.add('no-anim');
    fn();
    reflow(tome);
    tome.classList.remove('no-anim');
    reflow(tome);
  }

  function laidDown() {
    hint.textContent = '책을 누르면 펼쳐져요';
    openHit.focus({ preventScroll: true });
    busy = false;
  }

  /* 마지막 장에서 덮기: 뒤표지로 덮음 → 뒤집어 앞표지를 앞으로 → 책상에 내려놓음 */
  function closeFromEnd() {
    busy = true;
    tome.classList.remove('is-open');
    controls.hidden = true;
    hint.textContent = '';
    var leaf = document.createElement('div');
    leaf.className = 'leaf leaf-end';
    leaf.setAttribute('aria-hidden', 'true');
    var front = document.createElement('div');
    front.className = 'leaf-face leaf-front end-front';
    var page = document.createElement('div');
    page.className = 'page paper-r end-page';
    page.innerHTML = '<div class="page-body">' + spreads[at].r + '</div>';
    front.appendChild(page);
    var back = document.createElement('div');
    back.className = 'leaf-face leaf-back cloth cloth-back';
    back.innerHTML = flipBack.innerHTML;
    leaf.appendChild(front);
    leaf.appendChild(back);
    pos.insertBefore(leaf, gutter);
    tome.classList.add('is-ending');
    reflow(leaf);
    leaf.classList.add('is-turning');
    wait(T.end + 40).then(function () {
      /* 넘어온 뒤표지를 같은 자리의 '뒤집을 책'으로 바꿔 끼운다 */
      swap(function () {
        tome.classList.add('is-flipping');
        leaf.remove();
        tome.classList.remove('is-settled');
      });
      tome.setAttribute('data-phase', 'flip');
      return wait(T.flip);
    }).then(function () {
      /* 앞표지가 보이는 세운 책 = 처음 펼칠 때의 'lift'와 같은 모양 */
      swap(function () {
        at = 0;
        show(0);
        tome.setAttribute('data-phase', 'lift');
        tome.classList.remove('is-ending', 'is-flipping');
      });
      tome.setAttribute('data-phase', 'closed');
      return wait(T.lift);
    }).then(laidDown);
  }

  /* 덮기: 마지막 장이면 뒤표지로, 아니면 앞표지로 덮고 책상에 내려놓음 */
  function closeBook() {
    if (busy || tome.getAttribute('data-phase') !== 'open') return;
    if (at === spreads.length - 1) { closeFromEnd(); return; }
    busy = true;
    tome.classList.remove('is-open');
    controls.hidden = true;
    settle(false);
    tome.setAttribute('data-phase', 'lift');
    wait(T.open).then(function () {
      tome.setAttribute('data-phase', 'closed');
      return wait(T.lift);
    }).then(laidDown);
  }

  function face(side, html) {
    var el = document.createElement('div');
    el.className = 'leaf-face page paper-' + side + (side === 'l' ? ' leaf-back' : ' leaf-front');
    var body = document.createElement('div');
    body.className = 'page-body';
    body.innerHTML = html;
    el.appendChild(body);
    return el;
  }

  /* 장 넘기기: 넘어가는 종이(leaf) 한 장을 돌리고, 다 넘어가면 밑의 면을 바꾼 뒤 치운다 */
  function turn(dir) {
    if (busy || !tome.classList.contains('is-open')) return;
    var to = at + dir;
    if (to < 0) return;
    if (to >= spreads.length) { closeBook(); return; }
    busy = true;
    var leaf = document.createElement('div');
    leaf.setAttribute('aria-hidden', 'true');
    var front, back;
    if (dir > 0) {
      leaf.className = 'leaf leaf-fwd';
      front = face('r', spreads[at].r);
      back = face('l', spreads[to].l);
      slotR.innerHTML = spreads[to].r;
    } else {
      leaf.className = 'leaf leaf-back-turn';
      front = face('l', spreads[at].l);
      front.classList.remove('leaf-back');
      front.classList.add('leaf-front');
      back = face('r', spreads[to].r);
      back.classList.remove('leaf-front');
      back.classList.add('leaf-back');
      slotL.innerHTML = spreads[to].l;
    }
    leaf.appendChild(front);
    leaf.appendChild(back);
    pos.insertBefore(leaf, gutter);
    reflow(leaf);
    leaf.classList.add('is-turning');
    wait(T.turn + 40).then(function () {
      if (dir > 0) slotL.innerHTML = spreads[to].l;
      else slotR.innerHTML = spreads[to].r;
      leaf.remove();
      at = to;
      update();
      busy = false;
    });
  }

  function onPage(dir) {
    return function (e) {
      if (e.target.closest('a, button')) return;
      turn(dir);
    };
  }

  openHit.addEventListener('click', openBook);
  pageR.addEventListener('click', onPage(1));
  pageL.addEventListener('click', onPage(-1));
  controls.addEventListener('click', function (e) {
    var b = e.target.closest('[data-go]');
    if (!b) return;
    var go = b.getAttribute('data-go');
    if (go === 'prev') turn(-1);
    else if (go === 'next') turn(1);
    else closeBook();
  });
  document.addEventListener('keydown', function (e) {
    if (!tome.classList.contains('is-open') || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); turn(1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); turn(-1); }
    else if (e.key === 'Escape') { closeBook(); }
  });

  if (flipFront && coverFront) flipFront.innerHTML = coverFront.innerHTML;
  show(0);
})();
