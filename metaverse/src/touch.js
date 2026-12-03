// 터치(휴대폰·태블릿) 조작: 조이스틱 + 페달 + 단축 버튼.
// 키보드 조작은 그대로 두고, 같은 동작을 화면 버튼으로도 할 수 있게 한다.
const $ = (id) => document.getElementById(id);

// 손가락이 주된 입력인 기기만 (터치 화면이 달린 노트북처럼 마우스가 주인 기기는 PC 화면 그대로)
export const isTouchDevice = () => {
  const mq = (q) => !!(window.matchMedia && matchMedia(q).matches);
  if (mq('(pointer: coarse)')) return true;
  return ('ontouchstart' in window || navigator.maxTouchPoints > 0) && !mq('(hover: hover) and (pointer: fine)');
};
// 휴대폰 크기 화면 (style.css 의 좁은 화면 기준과 같음)
export const isPhoneSize = () => !!(window.matchMedia && matchMedia('(max-width: 860px), (max-height: 540px)').matches);

// 누르고 있는 동안만 켜지는 버튼 (페달·고개 돌리기)
function holdButton(el, set) {
  let id = null;
  const on = (e) => {
    e.preventDefault();
    if (id != null) return;
    id = e.pointerId;
    try { el.setPointerCapture(id); } catch (err) { /* ignore */ }
    el.classList.add('on');
    set(true);
  };
  const off = (e) => {
    if (e.pointerId !== id) return;
    id = null;
    el.classList.remove('on');
    set(false);
  };
  el.addEventListener('pointerdown', on);
  el.addEventListener('pointerup', off);
  el.addEventListener('pointercancel', off);
  el.addEventListener('lostpointercapture', off);
  el.addEventListener('contextmenu', (e) => e.preventDefault());
  return () => { id = null; el.classList.remove('on'); set(false); };
}

export function setupTouch(app, { player, rig, cockpit, restartDrive, cycleLedSpot, toggleFullscreen }) {
  const root = $('app');
  const touch = isTouchDevice();
  if (touch) root.classList.add('is-touch');
  const releases = [];

  // ── 조이스틱: 위로 밀면 가속, 좌우로 핸들, 아래로 감속 (멈춘 뒤 다시 당기면 후진)
  const stick = $('stick'), base = $('stickBase'), knob = $('stickKnob');
  let sid = null, cx = 0, cy = 0, R = 40;
  const setKnob = (x, y) => { knob.style.transform = `translate(${(x * R).toFixed(1)}px, ${(-y * R).toFixed(1)}px)`; };
  const moveStick = (e) => {
    let dx = (e.clientX - cx) / R, dy = (cy - e.clientY) / R;
    const m = Math.hypot(dx, dy);
    if (m > 1) { dx /= m; dy /= m; }
    player.pad.x = dx;
    player.pad.y = dy;
    setKnob(dx, dy);
  };
  const endStick = () => {
    sid = null;
    player.pad.x = 0;
    player.pad.y = 0;
    setKnob(0, 0);
    stick.classList.remove('on');
  };
  stick.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (sid != null) return;
    sid = e.pointerId;
    try { stick.setPointerCapture(sid); } catch (err) { /* ignore */ }
    const r = base.getBoundingClientRect();
    cx = r.left + r.width / 2;
    cy = r.top + r.height / 2;
    R = Math.max(20, (r.width - knob.offsetWidth) / 2 + 6);
    stick.classList.add('on');
    moveStick(e);
  });
  stick.addEventListener('pointermove', (e) => { if (e.pointerId === sid) moveStick(e); });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    stick.addEventListener(t, (e) => { if (e.pointerId === sid) endStick(); });
  }
  stick.addEventListener('contextmenu', (e) => e.preventDefault());
  releases.push(endStick);

  // ── 페달
  releases.push(holdButton($('pedGas'), (on) => { player.pad.gas = on; }));
  releases.push(holdButton($('pedBrake'), (on) => { player.pad.brake = on; }));

  // ── 운전석 시점에서 고개 돌리기 (키보드 Q·E)
  for (const b of document.querySelectorAll('#tLook button')) {
    const dir = +b.dataset.look;
    releases.push(holdButton(b, (on) => {
      if (on) cockpit.look = dir;
      else if (cockpit.look === dir) cockpit.look = 0;
    }));
  }

  // ── 단축 버튼 (키보드 C · R · L · F)
  $('tView').onclick = () => {
    if (app.mode !== 'drive') return;
    rig.setFollow(player, rig.followKind === 'driver' && rig.mode === 'follow' ? 'chase' : 'driver');
  };
  $('tRestart').onclick = () => { if (app.mode === 'drive') restartDrive(); };
  $('btnLed').onclick = () => cycleLedSpot();
  const fs = $('btnFull');
  if (touch && (document.fullscreenEnabled || document.webkitFullscreenEnabled)) {
    fs.hidden = false;
    fs.onclick = () => toggleFullscreen();
  }

  // ── 출발 안내 카드 (터치 기기에서 직접 운전을 켤 때): 읽는 동안 차는 제자리에서 기다림
  const coach = $('coach');
  const closeCoach = () => {
    coach.hidden = true;
    player.hold = false;
  };
  $('coachGo').onclick = closeCoach;
  window.addEventListener('keydown', (e) => {
    if (!coach.hidden && (e.code === 'Enter' || e.code === 'Space')) { e.preventDefault(); closeCoach(); }
  }, true);
  const api = {
    touch,
    // 모드가 바뀔 때마다 main.js 가 부름
    onMode(mode) {
      for (const r of releases) r();
      if (mode === 'drive' && touch) {
        player.hold = true;
        coach.hidden = false;
      } else closeCoach();
    },
    releaseAll() { for (const r of releases) r(); },
  };

  // ── 관제 모드 아래쪽 버튼 줄의 '더보기'
  const side = $('sidebar'), more = $('sideMore');
  more.onclick = () => {
    const open = !side.classList.contains('open');
    side.classList.toggle('open', open);
    more.setAttribute('aria-expanded', open ? 'true' : 'false');
    more.textContent = open ? '접기' : '더보기';
  };

  if (touch) {
    // 두 손가락 확대·길게 눌러 뜨는 메뉴가 조작을 방해하지 않게 (iOS Safari)
    document.addEventListener('gesturestart', (e) => e.preventDefault());
    window.addEventListener('pagehide', api.releaseAll);
    document.addEventListener('visibilitychange', () => { if (document.hidden) api.releaseAll(); });
  }
  return api;
}
