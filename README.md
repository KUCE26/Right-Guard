# Right Guard

고려대학교 차세대통신학과 CRP 공감형 Right Guard팀 웹사이트예요. 주소: https://kuce26.github.io/Right-Guard/

우회전하는 운전자에게 건너려는 보행자를 먼저 알려 주는 장치(레이더 + LED)의 소개, 3D 메타버스 시연, 효과 비교를 모았어요.

## 쪽 구성

| 파일 | 내용 |
|---|---|
| `index.html` | 대시보드(첫 화면). 오른쪽 목차 줄을 누르면 가운데 미리보기와 세부 칸이 바뀌어요(`assets/home.js`) |
| `about.html` | Right Guard란? — 프로젝트 소개 · 기기 설명 · 걸어온 길 · 팀 |
| `RightGuard_Metaverse.html` | 보문역 사거리 3D 메타버스. 주소 끝 `#drive` 직접 운전, `#sandbox` 관제 모드, 없으면 자동 시연 |
| `compare.html` | 효과 비교 — 장치 있을 때 vs 없을 때 |
| `Right_Guard_모형데모_설계가이드.html` | 모형 데모 설계 가이드(인쇄용 문서) |
| `Right_Guard_실행일정_체크리스트.html` | 실행 일정 & 체크리스트(체크 상태 저장 키 `rg_checklist_v2`) |
| `files/right-guard-poster.pdf` | 최종 학술 포스터(A3). 첫 화면 목차 06에서 미리보기 · 받기 |
| `media/right-guard-final.mp4` | 최종 발표 영상(6분 58초, 1080p, 84.3MB · 앞쪽 색인). 첫 화면 목차 07에서 재생 · 받기. GitHub에는 100MB 넘는 파일이 올라가지 않아요 |

## 고친 뒤 다시 만들기

`RightGuard_Metaverse.html` 과 `compare.html` 은 만들어지는 파일이라 직접 고치지 않아요. 원본과 명령은 [`metaverse/README.md`](metaverse/README.md)에 있어요.

```
cd metaverse
npm run build:site      # 메타버스 (src/ → RightGuard_Metaverse.html)
npm run build:compare   # 효과 비교 (compare/compare.src.html → compare.html, Python 3)
```

## 디자인

KUCE26 사이트들과 같은 「대시보드 양식」이에요: 크림슨 머리띠, 남색 바탕, 금색 선, 크림색 목차 줄.

- `assets/dash.css` — 공통 정본(v4.1.0). 다른 KUCE26 저장소와 같은 사본이라 이 저장소에서 고치지 않아요.
- `assets/site.css` — 이 사이트 전용(대시보드 미리보기, 내용 쪽의 제목 띠 · 판, 좁은 화면 머리띠, 인쇄). 색은 맨 위 `:root` 토큰으로만 써요.
- 내용 쪽(about · compare · 두 문서)은 머리띠 → 제목 띠 → 판 한 장 안에 원래 내용을 그대로 둬요. 쪽마다 있는 `<style>` 은 색만 토큰으로 바꿨고, 두 문서는 인쇄하면 원래 모양(밝은 종이)으로 나와요.
- 메타버스는 자체 화면을 그대로 써요.
- CSS · JS 를 바꾸면 불러오는 HTML 의 `?v=` 숫자를 올려요.
- `assets/book.css` · `book.js` 는 예전 「책상 위 책」 첫 화면이에요. 지금은 불러오지 않지만 남겨 뒀어요.
