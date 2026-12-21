/* Right Guard 대시보드: 오른쪽 목차 줄을 누르면 가운데 미리보기와 오른쪽 아래 세부 칸이 바뀌어요.
   글은 모두 이 사이트의 쪽(about · compare · 메타버스 · 두 문서)과 최종 포스터 · 영상에 적힌 것에서 가져왔어요.
   기록은 남기지 않아요(저장소 · 추적 없음). 스크립트가 없으면 HTML 에 적어 둔 「메타버스 시연」이 그대로 보여요. */
(function () {
  'use strict';

  var META = 'RightGuard_Metaverse.html';
  var ROWS = [
    {
      feat: 'Right Guard란? · 프로젝트 소개',
      view: 'shot', img: 'assets/shots/about.webp', alt: 'Right Guard란? 페이지 첫 화면',
      tags: '왜 만들었나요 • 어떻게 작동하나요 • 걸어온 길 • 만든 사람들',
      links: [['about.html', '페이지 열기 →']],
      head: 'DEVICE (장치 구성)',
      rows: [['레이더', 'LD2450 · 6 m · ±60°'], ['LED', 'P10 32×16'], ['구성', 'ESP32 2대 · 블루투스'], ['안전 지연', '1초'], ['시범 설치 후보', '보문역 사거리']],
      foot: '보행자가 있을 때만 ✕로 멈춤을 알리고, 없을 때는 →로 우회전을 허용해요'
    },
    {
      feat: '메타버스 자동 시연 · 보문역 사거리',
      view: 'demo',
      tags: '3D 메타버스 • 실제 LED 장치와 USB 연결',
      links: [[META + '#drive', '직접 운전', 'ghost'], [META + '#sandbox', '관제 모드', 'ghost'], [META, '시연 열기 →']],
      head: 'MODES (시연 모드)',
      rows: [['자동 시연', '처음 열면 재생'], ['직접 운전', '운전자 시점'], ['관제 모드', '보행자 보내기 · 센서 조절'], ['실제 장치', 'USB로 연결']],
      foot: '자동 시연은 항상 기본값으로 재생돼요'
    },
    {
      feat: '효과 비교 · 장치 있을 때 vs 없을 때',
      view: 'shot', img: 'assets/shots/compare.webp', alt: '장치 없음과 Right Guard 설치를 나란히 비교하는 화면',
      tags: '같은 사거리 • 같은 사람과 차 • 장치만 다름',
      links: [['compare.html', '페이지 열기 →']],
      head: 'RESULTS (미리 돌려 본 결과)',
      rows: [['일시정지 이행률', '64% → 92%', 92], ['건너려는 보행자 앞', '8% → 76%', 76], ['감지 성공률 · 목표 95%', '79%', 79], ['오감지율 · 목표 5%', '11%', 11]],
      foot: '시뮬레이션 결과예요 · 평상시 낮 5장면 × 40분'
    },
    {
      feat: '모형 데모 · 설계 가이드',
      view: 'list',
      list: [['0', '무엇을 보여줘야 하나'], ['1', '시스템 구성'], ['2', '구성품 & 규모'], ['3', '센서 배치 & 척도'], ['4', 'LED 표시 (P10 32×16)'],
        ['5', '판단 규칙'], ['6', '통신 규칙 (USB 시리얼 115200)'], ['7', '시나리오 & 측정 프로토콜'], ['8', '자동 시연 (메타버스 기본 화면)'], ['9', '중간평가 라이브 시연 순서']],
      tags: '우리 기기(ESP32 + P10 LED) 기준 • 브라우저 인쇄로 PDF 저장',
      links: [['Right_Guard_모형데모_설계가이드.html', '문서 열기 →']],
      head: 'DOCUMENT (설계 가이드)',
      rows: [['기준', 'ESP32 + P10 LED'], ['담은 것', '부품 · 배선 · 통신 규칙 · 측정'], ['절', '0 ~ 9'], ['인쇄', 'PDF 저장 가능']],
      foot: '부품, 배선 주의점, 통신 규칙, 측정 프로토콜까지 담은 원본 가이드예요'
    },
    {
      feat: '실행 일정 & 체크리스트 · 팀 내부용',
      view: 'list',
      list: [['★', '지금까지 완료한 것'], ['1', '앞으로의 일정 예상'], ['2', '역할별 체크리스트']],
      tags: '진행일지(2) 기준 • 날짜는 예상',
      links: [['Right_Guard_실행일정_체크리스트.html', '문서 열기 →']],
      head: 'DOCUMENT (체크리스트)',
      rows: [['구성', '완료한 것 · 일정 · 역할별 체크'], ['체크 상태', '실시간 공유 또는 브라우저 저장'], ['날짜', '예상']],
      foot: '역할별 할 일과 진행 상황을 체크해 공유해요'
    },
    {
      feat: '최종 포스터 · 학술 포스터 A3',
      view: 'poster', img: 'assets/img/final-poster.jpg', alt: 'Right Guard 최종 학술 포스터 첫 화면: 제목, 초록, 서론, 제안 방법, 시제품 사진, 시뮬레이션 결과, 결론',
      list: [['01', 'ABSTRACT · 초록'], ['02', 'INTRODUCTION · 서론'], ['03', 'PROPOSED APPROACH · 시스템 구성 · 판단 규칙'], ['04', 'PROTOTYPE · 시제품'], ['05', 'SIMULATION RESULT · 시뮬레이션 결과'], ['06', 'CONCLUSIONS & DISCUSSIONS · 결론']],
      tags: '레이더 기반 우회전 보행자 경고 장치 • 메타버스 시뮬레이션과 실증 계획',
      links: [['files/right-guard-poster.pdf', 'PDF 받기 · 2.1MB', '', 'Right Guard 최종 포스터.pdf']],
      head: 'POSTER (최종 포스터)',
      rows: [['판', 'A3 세로 · 1쪽'], ['시제품 사진', '센서 유닛 · LED 유닛 5장'], ['일시정지 이행률', '64% → 92%', 92], ['다음 단계', '보문역 시범 설치(2~3월 예정)']],
      foot: '초록부터 결론까지 여섯 절을 한 장에 담은 최종 학술 포스터예요'
    },
    {
      feat: '최종 영상 · 발표 영상',
      view: 'video', src: 'media/right-guard-final.mp4', img: 'assets/img/final-video.jpg', label: 'Right Guard 최종 영상',
      tags: '문제 • 작동 원리 • 실내 시연 • 야외 시연 • 자막',
      links: [['media/right-guard-final.mp4', '영상 받기 · 84.3MB', '', 'Right Guard 최종 영상.mp4']],
      head: 'VIDEO (최종 영상)',
      rows: [['길이', '6분 58초'], ['화면', '1920×1080 · 자막'], ['담은 것', '문제 · 작동 원리 · 시연'], ['크기', '84.3MB']],
      foot: '팀이 만든 최종 발표 영상이에요 · 재생기 메뉴에서 속도를 바꿀 수 있어요'
    }
  ];

  var sel = 1;
  var shown = '';
  var mqWide = window.matchMedia('(min-width: 900px)');
  var mqCalm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mqFine = window.matchMedia('(hover: hover) and (pointer: fine)');

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  /* 메타버스는 주소에 # 없이 열면 자동 시연으로 시작해요. 무거운 3D 쪽이라 마우스가 있는 넓은 화면에서만 끼워 넣고,
     좁은 화면 · 손가락 화면 · 움직임 줄이기 · 데이터 절약에서는 정지 화면을 보여요(KUCE26 첫 화면과 같은 규칙). */
  function liveDemo() {
    var saver = navigator.connection && navigator.connection.saveData;
    return mqWide.matches && mqFine.matches && !mqCalm.matches && !saver;
  }
  /* 목차가 미리보기 아래로 내려가 있는지(기둥이 쌓인 화면). 화면 폭이 아니라 실제 놓인 자리로 판단해요 */
  function listBelowFeatured() {
    var c = document.querySelector('.col-c'), r = document.querySelector('.col-r');
    return !!(c && r) && r.getBoundingClientRect().top >= c.getBoundingClientRect().bottom - 1;
  }

  var VIEWS = {
    shot: function (g) {
      return '<div class="shot"><img src="' + esc(g.img) + '" width="960" height="600" alt="' + esc(g.alt) + '"></div>';
    },
    demo: function () {
      var live = liveDemo();
      return '<div class="demo' + (live ? ' live' : '') + '"><img src="assets/shots/metaverse.webp" width="960" height="600" alt="보문역 사거리 3D 메타버스 화면">' +
        (live ? '<iframe src="' + META + '" title="Right Guard 메타버스 자동 시연" loading="lazy" tabindex="-1" aria-hidden="true"></iframe>' : '') +
        '<span class="demo-pill"><i aria-hidden="true"></i>' + (live ? '자동 시연 재생 중' : '시연 화면') + '</span></div>';
    },
    /* 최종 포스터: 왼쪽 세로 포스터, 오른쪽 절 목록 */
    poster: function (g) {
      return '<div class="poster-view"><img src="' + esc(g.img) + '" width="640" height="905" alt="' + esc(g.alt) + '">' +
        '<div class="view"><span class="cap">포스터 구성</span><div class="doc-list">' + g.list.map(function (x) {
          return '<div><span class="n">' + esc(x[0]) + '</span><span class="t">' + esc(x[1]) + '</span></div>';
        }).join('') + '</div></div></div>';
    },
    video: function (g) {
      return '<div class="vid"><video controls preload="metadata" playsinline poster="' + esc(g.img) + '" src="' + esc(g.src) + '" aria-label="' + esc(g.label) + '"></video></div>';
    },
    list: function (g) {
      return '<div class="view"><span class="cap">문서 목차</span><div class="doc-list">' + g.list.map(function (x) {
        return '<div><span class="n">' + esc(x[0]) + '</span><span class="t">' + esc(x[1]) + '</span></div>';
      }).join('') + '</div></div>';
    }
  };

  function render() {
    var g = ROWS[sel];
    var rows = document.querySelectorAll('#toc-rows .row');
    for (var i = 0; i < rows.length; i++) rows[i].setAttribute('aria-pressed', String(i === sel));
    $('feat-title').textContent = g.feat;
    var key = sel + '|' + (g.view === 'demo' ? liveDemo() : '');
    if (key !== shown) {
      shown = key;
      var box = $('feat-view');
      box.className = 'well' + (g.view === 'list' || g.view === 'poster' ? ' text' : '');
      box.innerHTML = VIEWS[g.view](g);
    }
    $('feat-tags').textContent = g.tags;
    $('feat-action').innerHTML = g.links.map(function (l) {
      return '<a class="btn-link' + (l[2] ? ' ' + l[2] : '') + '" href="' + esc(l[0]) + '"' + (l[3] ? ' download="' + esc(l[3]) + '"' : '') + '>' + esc(l[1]) + '</a>';
    }).join('');
    $('detail-head').textContent = g.head;
    $('detail-rows').innerHTML = g.rows.map(function (r) {
      return '<div class="kv"><div class="kv-line"><span class="k">' + esc(r[0]) + '</span><b class="v">' + esc(r[1]) + '</b></div>' +
        (r.length > 2 ? '<div class="kv-bar"><i style="width: ' + r[2] + '%"></i></div>' : '<div class="kv-hair"></div>') + '</div>';
    }).join('');
    $('detail-foot').textContent = g.foot;
  }

  function start() {
    var list = $('toc-rows');
    if (!list || !$('feat-view')) return;
    list.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-i]') : null;
      if (!b) return;
      var i = parseInt(b.getAttribute('data-i'), 10);
      if (!(i >= 0 && i < ROWS.length)) return;
      sel = i;
      render();
      /* 줄 단추는 다시 만들지 않으니 키보드 위치는 그대로예요. 목차가 미리보기 아래에 놓인 화면에서는 바뀐 미리보기가 보이게 올려 줘요 */
      if (listBelowFeatured()) {
        var top = $('featured').getBoundingClientRect().top;
        if (top < 0 || top > window.innerHeight * 0.5) {
          $('featured').scrollIntoView({ behavior: mqCalm.matches ? 'auto' : 'smooth', block: 'start' });
        }
      }
    });
    var redraw = function () { render(); };
    if (mqWide.addEventListener) { mqWide.addEventListener('change', redraw); mqCalm.addEventListener('change', redraw); mqFine.addEventListener('change', redraw); }
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
