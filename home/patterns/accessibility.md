---
id: accessibility
name_ko: 접근성
ticket: PATTERN-03
status: review
figma: []
figma_verified: false     # review 조건의 figma_verified는 해당 없음: Figma 값을 새로 정하지 않고 컴포넌트 명세·20-token 대비표 값을 모은 문서임
tokens_version: v0.1.1
owner: 해당 티켓 담당
last_updated: 2026-10-23
---

# 접근성 (accessibility)

> 표기 규칙은 `home/components/_template.md` 상단 "표기 규칙"과 같음. 패턴은 여러 컴포넌트에 걸친 사용 규칙이라 값보다 "언제·어떻게"를 적음

## 1. 개요

- 목적: 컴포넌트 명세 8개(Phase 2)의 4·5·7절에 흩어진 포커스 링·대비·비활성·모션·터치 영역 규칙을 한 곳에 모으고, 명세 사이의 차이를 규칙과 예외로 정리함
- 적용 범위: frontend 전 화면(다크 테마 홈페이지). 기준은 WCAG 2.2 AA
- 값의 출처: 각 값은 `home/components/*.md`가 정함. 이 문서는 값을 새로 정하지 않고 모으며, 충돌하면 컴포넌트 명세를 따름
- 관련 명세: `home/components/button.md`, `home/components/text-field.md`, `home/components/select.md`, `home/components/checkbox.md`, `home/components/radio.md`, `home/components/tab.md`, `home/components/modal.md`, `home/components/card.md`, `docs/wbs/20-token.md`(대비표 원본)

## 2. 규칙

### 2.1 PATTERN-03-01 포커스 표시

1. 키보드로 도달하는 모든 요소에 `:focus-visible` 표시를 둠(마우스 클릭에는 나타나지 않음)
2. 전역 `outline: none`을 쓰지 않음. 포커스 표시를 바꾸려면 대체 표시를 같은 규칙에 함께 정의함
3. 굵기 2px, offset 2px. 요소 밖에 그림

| 상황 | 규칙 | 근거 |
| --- | --- | --- |
| 검정 캔버스·`color.bg.layer` 위 | outline `color.stroke.focus` (#68CBEC). 대비 11.34(캔버스), 9.40(layer) | `home/components/button.md` 4·7절, `home/components/card.md` 7절 |
| 흰 표면(`color.bg.surface-inverse`, 모달) 위 | outline `color.stroke.focus-inverse` (#7A64F9). 대비 4.18. `color.stroke.focus`는 흰색 위 1.85라 쓰지 않음 | `home/components/modal.md` 7절, `home/components/button.md` 7절 |
| 보라 버튼(`color.bg.brand-solid`) | 링을 버튼 안쪽에 그리지 않음. offset 2px로 바깥 캔버스 위에 놓음(안쪽은 2.26로 미달) | `home/components/button.md` 4절 |
| 숨긴 input(radio) | input이 아니라 보이는 원에 `input:focus-visible + circle`로 그림. 전역 `outline: none`이 input에 걸려도 영향 없게 함 | `home/components/radio.md` 4·7절 |
| checkbox | input을 숨기지 않고 `appearance: none`으로 그린 input 자체에 outline을 그림. 전문 보기 토글도 각각 그림 | `home/components/checkbox.md` 2·4절 |
| 카드 | 카드 모서리를 따라 `::after`에 `border-radius: inherit`로 그림. 제목 `<a>` 자체 outline은 지움(링 이중 방지) | `home/components/card.md` 7절 |
| 텍스트 필드(예외) | underline 모양: outline 대신 아래쪽 보더 `color.stroke.brand` (#7A64F9) 1px + 아래 그림자 1px(합계 2px) + label 이동·축소·`color.fg.brand`. 강제 색상 모드는 그림자가 지워져 outline `Highlight` 2px, offset 2px. 드롭다운 결합형도 같음. box 모양(관리자 콘솔용, 2026-10-30 추가)은 예외 없이 outline `color.stroke.focus` 2px, offset 2px | `home/components/text-field.md` 7절 |
| select option | 링 없음. 활성 바탕으로 표시(`aria-activedescendant`) | `home/components/select.md` 7절 |

- 텍스트 필드 예외의 한계: focus 보더와 빈 값 보더의 색 차이가 1.47로 작음. 색 조합으로는 3:1을 만들 수 없음(빈 값 보더를 어둡게 하면 보라와의 차이가 1.37로 더 줄어듦). focus 보더 대 검정 5.02라 SC 1.4.11은 통과하고, label 이동·색 변화와 함께 SC 2.4.7(포커스 표시)을 충족함. 상태 간 대비를 보는 SC 2.4.13(포커스 모양)은 AAA라 범위 밖. focus 밑줄은 2px로 그림(2026-12-12 결정, 2026-10-23의 1px 유지 결정을 바꿈). completed·invalid는 보더 색이 focus 색과 같아 1px로는 보더 모양이 바뀌지 않으므로 굵기로 포커스를 구분함(BOAZ-website/frontend#268)
- SC 번호 정정(2026-10-22): SC 2.4.11은 Focus Not Obscured(Minimum, 포커스된 요소가 가려지지 않음)이고 포커스 모양 기준은 SC 2.4.13(AAA)임. 이전 표기 "SC 2.4.11(포커스 표시)"는 오기

### 2.2 PATTERN-03-02 대비

기준(WCAG 2.2 AA): 본문 글자 4.5:1, 큰 글자(Bold 18.67px 이상 또는 Regular 24px 이상)·UI 요소(보더·아이콘·체크·포커스 링) 3:1. 비활성 요소는 적용 제외.

1. 글자 색 조합은 아래 표의 "사용 규칙"을 따름. "큰 글자 전용"인 조합을 작은 글자에 쓰지 않음
2. `color.fg.brand`는 `color.bg.layer` 위에서 4.16이라 큰 글자 전용, 검정 캔버스 위에서는 5.02로 제한 없음
3. `color.fg.on-brand`는 `color.bg.brand-solid` 위에서 4.18이라 큰 글자에서만 통과함. 라이브 보라 버튼 중 18px 이하 글자는 아래 "알려진 미달"에 기록함(값은 바꾸지 않음)
4. 새 색 조합을 쓰는 명세는 대비를 계산해 `docs/wbs/20-token.md` 대비표에 추가하는 PR과 함께 올림(TOKEN-05-05)

#### 대비표(`docs/wbs/20-token.md` "대비표"를 옮김, 2026-10-05 계산)

| 전경 | 배경 | 대비 | 판정 | 사용 규칙 |
| --- | --- | --- | --- | --- |
| `color.fg.default` #FFFFFF | `color.bg.canvas` #000000 | 21.00 | 통과 | 제한 없음 |
| `color.fg.neutral` #CCCCCC | `color.bg.layer` #1A1A1A | 10.84 | 통과 | 제한 없음 |
| `color.fg.muted` #999999 | `color.bg.layer` #1A1A1A | 6.11 | 통과 | 제한 없음 |
| `color.fg.muted` #999999 | `color.bg.canvas` #000000 | 7.37 | 통과 | 제한 없음 |
| `color.fg.brand` #7A64F9 | `color.bg.layer` #1A1A1A | 4.16 | 큰 글자만 통과 | 큰 글자 전용 |
| `color.fg.brand` #7A64F9 | `color.bg.canvas` #000000 | 5.02 | 통과 | 제한 없음(text-field 라벨 14px 포함) |
| `color.fg.critical` #F96466 | `color.bg.layer` #1A1A1A | 5.84 | 통과 | 제한 없음 |
| `color.fg.critical` #F96466 | `color.bg.canvas` #000000 | 7.04 | 통과 | 제한 없음 |
| `color.fg.accent` #68CBEC | `color.bg.layer` #1A1A1A | 9.40 | 통과 | 제한 없음 |
| `color.fg.accent` #68CBEC | `color.bg.canvas` #000000 | 11.34 | 통과 | 제한 없음 |
| `color.fg.on-brand` #FFFFFF | `color.bg.brand-solid` #7A64F9 | 4.18 | 큰 글자만 통과 | 큰 글자(Bold 18.67px 이상)에서만 통과. 18px 이하 라이브 버튼은 아래 "알려진 미달" |
| `color.fg.on-brand` #FFFFFF | `color.bg.brand-solid-hover` #493C95 | 8.88 | 통과 | 제한 없음 |
| `color.fg.muted` #999999 | `color.bg.brand-solid-press` #2C2459 | 4.90 | 통과 | 보라 버튼 press 글자 |
| `color.fg.on-inverse` #000000 | `color.bg.neutral-solid` #FFFFFF | 21.00 | 통과 | 제한 없음 |
| `color.fg.on-inverse` #000000 | `color.bg.neutral-solid-hover` #999999 | 7.37 | 통과 | 토큰 기록용. 라이브 neutral 버튼 hover는 `color.palette.gray.100` #E6E6E6(16.83) |
| `color.fg.on-inverse` #000000 | `color.bg.neutral-solid-press` #666666 | 3.66 | 큰 글자만 통과 | 일시 상태(누르는 동안). Figma 값 유지 |
| `color.fg.disabled` #999999 | `color.bg.disabled` #666666 | 2.02 | 적용 제외 | 비활성. 기록용 |
| `color.stroke.focus` #68CBEC | `color.bg.canvas` #000000 | 11.34 | 통과 | 포커스 링은 offset 2px로 캔버스 위에 놓임 |
| `color.stroke.focus` #68CBEC | `color.bg.layer` #1A1A1A | 9.40 | 통과 | 카드 포커스 링 |
| `color.stroke.focus` #68CBEC | `color.bg.brand-solid` #7A64F9 | 2.26 | 미달 | 보라 버튼 안쪽에 링을 그리지 않음(offset 2px 필수) |
| `color.stroke.focus` #68CBEC | `color.bg.surface-inverse` #FFFFFF | 1.85 | 미달 | 흰 표면 위에서는 `color.stroke.focus-inverse` 사용 |
| `color.stroke.focus-inverse` #7A64F9 | `color.bg.surface-inverse` #FFFFFF | 4.18 | 통과 | 모달 안 버튼 포커스 링 |
| 모달 설명 글자 `color.fg.muted` #999999 | `color.bg.surface-inverse` #FFFFFF | 2.85 | 미달 | 쓰지 않음. 모달 설명은 `color.palette.gray.600`(아래 행, 2026-10-23 결정) |
| `color.fg.default` #FFFFFF | `color.palette.gray.800` #333333 | 12.63 | 통과 | tab box default 글자(2026-10-23 결정, 2026-10-23 계산) |
| `color.palette.gray.600` #666666 | `color.bg.surface-inverse` #FFFFFF | 5.74 | 통과 | 모달 설명 글자(2026-10-23 결정, 2026-10-23 계산) |
| `color.palette.gray.600` #666666 | `color.bg.canvas` #000000 | 3.66 | UI 요소 통과 | progress-bar segment 테두리(2026-10-23 결정, 2026-10-23 계산). 글자로 쓰면 큰 글자만 통과 |
| `color.stroke.weak` #333333 | `color.bg.layer` #1A1A1A | 1.38 | 장식 | 카드 경계를 보더에만 의존하지 않음(배경색 차이로 구분) |

#### ADOPT에서 고칠 항목(2026-10-23 결정)

라이브 값 원칙의 예외로 아래 항목만 명세 값을 바꾸고 frontend는 ADOPT에서 고침. 범위: 포커스 표시, 라이브 UI 중 대비가 크게 낮은 tab box 글자, 라이브에 없어 변경 비용이 없는 UI의 대비, 24×24 누르는 영역, 색 이외의 선택 표시. 대비는 WCAG 상대 휘도 공식으로 2026-10-23 계산함.

| 항목 | 바뀐 값 | 대비·크기 | ADOPT 행 |
| --- | --- | --- | --- |
| 포커스 표시(frontend 전 화면) | 전역 `outline: none` → `:focus-visible` + `color.stroke.focus` (#68CBEC) 2px, offset 2px(2.1 규칙 그대로) | 11.34(캔버스) | ADOPT-01-03 |
| tab box default 글자 | #000000 → `color.fg.default` (#FFFFFF), 바탕 #333333 | 1.66 → 12.63 | ADOPT-03-14 |
| modal 설명 글자 | `color.fg.muted` (#999999) → `color.palette.gray.600` (#666666), 흰 표면 위 | 2.85 → 5.74 | ADOPT-04(모달 신규 구현) |
| modal 신청 버튼 hover 바탕 | `color.bg.brand-solid` (#7A64F9) → `color.bg.brand-solid-hover` (#493C95), 흰 글자 18/400 | 4.18 → 8.88 | ADOPT-04(모달 신규 구현) |
| progress-bar segment 테두리 | `color.stroke.weak` (#333333) → `color.palette.gray.600` (#666666), 검정 위 | 1.66 → 3.66 | ADOPT-03-18 |
| pagination 점 버튼·모바일 화살표 누르는 영역 | 원·아이콘 크기 유지, `::before`로 24×24. 모바일 점 사이 gap 10 → 12 | 20×20·12×12·16×16 → 24×24 | ADOPT-03-17 |
| checkbox 약관 toggle 누르는 영역 | 겉 높이 22(모바일 18) 유지, `::before`로 높이 24 | 22·18 → 24 | ADOPT-03-12 |
| form-add-button add 행·삭제 버튼 누르는 영역 | 겉 높이 14 유지, 위아래 5px 투명 padding + 음수 margin | 14 → 24 | ADOPT-03-21 |
| select option selected 선택 표시 | 보라 글자색만 → 보라 글자색 + check 아이콘 20px `color.fg.brand` (#7A64F9). 라이브 코드·Figma에 없는 아이콘이 새로 생겨 라이브 모습이 바뀜 | 아이콘 대 `color.bg.layer` 4.16, 키보드 활성 바탕 위 3.02(UI 요소 3:1 통과) | ADOPT-03-11 |
| button text-link 모바일 누르는 영역 | 겉 높이 16 유지, 위아래 4px 투명 padding + 음수 margin | 16 → 24 | ADOPT-03-09 |

#### 알려진 미달(2026-10-22 라이브 기준으로 정정)

위 "ADOPT에서 고칠 항목" 외에는 명세 값이 라이브 값(라이브에 없는 UI는 Figma 값)을 쓰고, 대비·크기 기준을 이유로 값을 바꾸지 않음. 아래는 그 결과 기준에 못 미치는 항목을 모은 것이며, 고치지 않고 알려진 미달로 확정함(2026-10-23 결정. 고칠 범위는 위 "ADOPT에서 고칠 항목" 표로 한정). 비활성 요소(SC 1.4.3·1.4.11 예외)는 넣지 않음.

| 값(전경 / 배경) | 대비·크기 | 기준 | 위치 | 출처 | 근거 |
| --- | --- | --- | --- | --- | --- |
| `color.fg.on-brand` #FFFFFF / `color.bg.brand-solid` #7A64F9, 18/700 | 4.18 | 4.5(큰 글자 18.67px에 0.67px 부족) | button brand-small 데스크톱 "지원하기", brand-small + 아이콘 "카카오톡 문의하기"(데스크톱·모바일) | 라이브 | `home/components/button.md` 3·7절 |
| `color.fg.on-brand` #FFFFFF / `color.bg.brand-solid` #7A64F9, 모바일 16/700·10/400 | 4.18 | 4.5 | button brand-small 모바일, brand-pill-md 모바일 "사전 알림 신청" | 라이브 | `home/components/button.md` 6·7절 |
| `color.fg.on-inverse` #000000 / `color.bg.neutral-solid-press` #666666, 모바일 8/700 | 3.66 | 4.5 | button neutral-md 모바일 press | 라이브(크기)·Figma(press) | `home/components/button.md` 7절 |
| `color.palette.gray.600` #666666 / `color.bg.canvas` #000000, 모바일 16/400 | 3.66 | 4.5 | button text-link 모바일 press | 코드(크기)·Figma(press) | `home/components/button.md` 7절 |
| `color.fg.default` #FFFFFF 대 `color.fg.muted` #999999 글자색 차이 | 2.85 | 색 이외 단서(SC 1.4.1) | tab category 데스크톱 default·selected(FAQ·아카이빙 분류 탭) | 라이브 | `home/components/tab.md` 7절 |
| `color.fg.brand` #7A64F9 / `color.bg.layer` #1A1A1A, 18/700·모바일 10/700 | 4.16 | 4.5(큰 글자 18.67px에 0.67px 부족) | card review 기수·부문("25기 분석") | 라이브 | `home/components/card.md` 3·7절 |
| `color.fg.brand` #7A64F9 / `color.bg.layer` #1A1A1A, 16/400·18/400 | 4.16 | 4.5 | select option selected(field-list 16, chip-list 18) | 라이브·코드 | `home/components/select.md` 7절 |
| `color.fg.brand` #7A64F9 / `color.palette.gray.800` #333333 | 3.02 | 4.5 | select option selected 키보드 활성 | 라이브·Figma | `home/components/select.md` 7절 |
| `color.fg.muted` #999999 / `color.palette.gray.800` #333333, 모바일 12px | 4.43 | 4.5 | search-autocomplete 모바일 결과 행 키보드 활성(결과 패널은 2026-10-23 결정으로 보류) | Figma(결과 패널은 라이브 없음) | `home/components/search-autocomplete.md` 7·11절 |
| 텍스트 필드 focus 보더 #7A64F9 대 빈 값 보더 #999999 색 차이 | 1.47 | 3(SC 2.4.13, AAA라 AA 범위 밖) | text-field focus. 라벨 이동·축소가 함께 일어나 SC 2.4.7·1.4.11은 충족 | Figma | `home/components/text-field.md` 7절 |
| `prefers-reduced-motion` 규칙 없음, 무한 애니메이션 5개(20~40s) | — | SC 2.3.3·2.2.2 | 리크루팅 배경 | 라이브 | 2.4, 코드 `src/shared/components/gradient-background/gradient-background.css.ts` |

- reduced-motion 행은 값이 아니라 동작이 없는 경우임. 명세는 "없음"을 값으로 삼지 않고 2.4 규칙을 유지하며, frontend 수정은 ADOPT-01-04에서 다룸. 포커스 표시는 위 "ADOPT에서 고칠 항목"으로 옮김(ADOPT-01-03)
- 출처 열: 라이브 = 라이브 사이트 측정값과 같은 frontend 코드 값, 코드 = 라이브에서 볼 수 없는 지원서 화면의 frontend 코드 값, Figma = 라이브에 없는 UI의 Figma 값

### 2.3 PATTERN-03-03 색만으로 상태를 구분하지 않음(SC 1.4.1)

1. 선택·오류·완료 상태는 색 변화에 더해 모양·굵기·아이콘·문구 중 하나 이상을 함께 바꿈
2. 상태는 색뿐 아니라 속성으로도 노출함(`aria-selected`, `aria-current`, `aria-invalid`, `aria-expanded`, `checked`)

| 상황 | 색 외 단서 | 근거 |
| --- | --- | --- |
| select selected option | check 아이콘 + `aria-selected="true"` | `home/components/select.md` 7절 |
| 체크박스 checked | 상자 안 체크 표시 + `checked` | `home/components/checkbox.md` 7절 |
| 라디오 selected | 원 안 점 + `checked` | `home/components/radio.md` 7절 |
| 탭 text variant selected | 글자 굵기(Regular → Bold) + `aria-current="page"` | `home/components/tab.md` 5·7절 |
| 탭 underline selected | 아래 선 + `aria-selected` | `home/components/tab.md` 7절 |
| 탭 box selected | 흰 바탕 + 검정 글자 + `aria-selected` | `home/components/tab.md` 7절 |
| 텍스트 필드 invalid | 오류 문구 + `aria-invalid` + `aria-describedby`. 빨간 색만으로 표시하지 않음 | `home/components/text-field.md` 7·8절 |
| 비활성 | `disabled`·`aria-disabled` + 비활성 사유 문구(2.5) | `home/components/button.md` 7절 |
| 탭 category(예외, 미충족) | 글자색만 다름. 색 외 단서 없음. 2.2 미달 표 참조 | `home/components/tab.md` 7절 |

### 2.4 PATTERN-03-04 reduced-motion(SC 2.3.3, 2.2.2 참고)

사용자가 운영체제에서 동작 줄이기를 설정하면 `@media (prefers-reduced-motion: reduce)`에서 아래를 적용함. 현재 `frontend/src`에는 이 미디어 쿼리가 0건임(`home/docs/design-reference.md` 4.5).

1. 전환(`transition`)은 모두 제거함. 상태 변화는 즉시 일어남. 색 변화는 유지하고 시간만 없앰
2. 무한 반복 애니메이션은 `animation: none`으로 멈춤. 멈춘 모습은 각 요소의 첫 프레임(정지 상태)
3. 뷰포트 크기를 바꾸는 이동·회전·확대 효과(transform 기반)는 제거함
4. 정보 전달에 쓰이던 움직임(스피너)은 정지 이미지 + `aria-busy`·`role="status"` 문구로 대체함
5. 열림·닫힘 높이 전환(accordion `grid-template-rows 300ms`)은 즉시 전환함. 펼침 상태는 `aria-expanded`로 유지됨

| 대상 | 기본 동작 | reduced-motion | 근거 |
| --- | --- | --- | --- |
| 버튼 색 전환 | 0.2s ease-in-out | 전환 제거 | `home/components/button.md` 5절 |
| text-field·select·checkbox·radio·tab·card 전환 | 각 명세의 0.2s 계열 | 전환 제거 | 각 명세 5절 |
| radio 원 transform | 0.2s cubic-bezier | 제거(점이 즉시 나타남) | `home/components/radio.md` 5절, design-reference 4.3 |
| accordion 열림·닫힘 | 300ms ease | 즉시 전환 | design-reference 4.3 |
| 모달 열기·닫기 | 전환 없음 | 변화 없음 | `home/components/modal.md` 5절 |
| 모달 로딩 스피너 | `raw:1s` linear 무한 회전 | 회전 중지, 정지 이미지 표시. 제목 "지원서를 제출 중입니다."와 `aria-busy="true"`가 진행 중임을 전달 | `home/components/modal.md` 5절 |
| gradient-background 5개 레이어(g1 moveVertical 30s, g2 moveInCircle 20s reverse, g3 moveInCircle 40s linear, g4 moveHorizontal 40s, g5 moveInCircle 20s) | 모두 infinite | 5개 모두 `animation: none`. 레이어 위치는 keyframes 0% 상태 | design-reference 4.4·4.5 |
| progress-bar 폭 전환 | 0.1s | 제거 | design-reference 4.3 |
| 테마·login-overlay opacity 전환 | 0.2~0.3s | 제거 | design-reference 4.3 |

- 스피너 처리: 래스터 이미지라 회전을 CSS `animation`으로 줌. reduced-motion에서는 같은 이미지를 회전 없이 보임
- SC 2.2.2(5초 넘게 자동으로 움직이는 정보는 멈추는 수단 필요): 배경 장식 5개에 상시 일시정지 버튼을 두지 않음. 일시정지 버튼은 라이브 모습을 바꾸는 항목이라 "ADOPT에서 고칠 항목" 밖이고, 2.2 "알려진 미달" reduced-motion 행으로 둠(2026-10-23 결정). reduced-motion 대응(위 표)은 ADOPT-01-04에서 적용

### 2.5 PATTERN-03-05 비활성 표시

1. 네이티브 요소(`<button>`, `<input>`, `<select>`, `<fieldset>`)는 `disabled` 속성을 씀
2. 그 밖의 요소(커스텀 role: combobox, option, tab)는 `aria-disabled="true"`를 씀
3. 색만으로 비활성을 알리지 않음. `color.fg.disabled`와 `color.fg.muted`가 같은 색(#999999)이라 색으로는 구분되지 않음(TOKEN-05-02). 비활성 사유를 화면에 문구로 표시함
4. 비활성 요소의 대비는 WCAG 적용 제외(SC 1.4.3·1.4.11 비활성 예외)이나 바탕과 구분되는 값을 씀

| 컴포넌트 | 속성 | 색 | 근거 |
| --- | --- | --- | --- |
| button 전 variant | 네이티브 `disabled` | brand: `color.palette.gray.400` (#999999) + `color.fg.on-brand` (#FFFFFF). neutral: `color.palette.gray.800` (#333333) + `color.fg.on-inverse` (#000000). outlined: rest와 같음. glass: rest 바탕 + `color.fg.disabled`. text-link: `color.fg.disabled`(라이브 값, 2026-10-22 라이브 기준으로 정정) | `home/components/button.md` 4·7절 |
| checkbox | 네이티브 `disabled` | 보더 #333333, 글자 `color.fg.disabled` 등(명세 4절). 보더 #333333 대 검정 1.66은 비활성 예외(SC 1.4.11)로 수정 불필요 | `home/components/checkbox.md` 4·7절 |
| radio | 네이티브 `disabled`(묶음 전체는 `<fieldset disabled>`) | `color.palette.gray.600` (#666666). 예외: default 테두리가 이미 #999999라 `color.fg.disabled`로는 구분되지 않아 한 단계 어두운 gray.600을 씀 | `home/components/radio.md` 4·7절 |
| select trigger·option | `aria-disabled="true"`. 포커스 유지, 열지 않음(trigger). option은 이동 시 건너뛰지 않고 선택만 막음 | 명세 4절 | `home/components/select.md` 7절 |
| tab(예외) | 비활성 탭을 두지 않음. 필요하면 `aria-disabled="true"`로 포커스 유지 | — | `home/components/tab.md` 7절 |
| modal·card | 비활성 상태 없음. text-field는 box 모양에만 disabled가 있음(2026-10-30 추가, `home/components/text-field.md` 4절) | — | 각 명세 7절 |

예외 정리

- tab: 네이티브 `<button>`이지만 `disabled`를 쓰지 않고 `aria-disabled`를 씀. WAI-ARIA 탭 패턴이 비활성 탭도 방향키 이동 대상으로 남겨 존재를 알리도록 권고하기 때문임
- select: 같은 이유로 포커스를 잃지 않게 `aria-disabled`를 씀
- radio: 색 토큰이 다름(위 표)
- button 비동기 중(pending): `disabled`로 바꾸지 않음. `aria-busy="true"` + 핸들러에서 중복 실행 차단 + 라벨 유지. 포커스 소실 방지(`home/components/button.md` 5절)

### 2.6 터치·포인터 영역(SC 2.5.8, 티켓 외 모음)

1. 최소 24×24 CSS px(SC 2.5.8). 요소가 작으면 `padding`으로 누르는 영역을 넓히고 음수 margin으로 겉 크기를 유지함
2. 24px 미만이어도 인접 24px 원이 겹치지 않는 간격이면 통과(SC 2.5.8 간격 예외)
3. 모바일 권장 44×44. 미달은 허용하되 아래 목록에 모아 디자이너 확인 대상으로 둠
4. 같은 동작을 여는 라벨(`<label>`)이 있으면 라벨 영역까지 누르는 영역으로 침

| 컴포넌트 | 대상 | 최소 24×24 | 모바일 44×44 | 처리 | 근거 |
| --- | --- | --- | --- | --- | --- |
| button | 전 size | 통과(모바일 text-link는 높이 16에 padding + 음수 margin으로 24 확보, 2026-10-23 결정) | brand-small 115×36, 카카오 198×40, brand-pill-md 91×28, neutral-md 높이 28, glass 132×40 미달 | 크기 유지(라이브·Figma 값). 2.2 알려진 미달 | `home/components/button.md` 7절 |
| text-field | 필드 | 통과(높이 56~60) | 통과 | — | `home/components/text-field.md` 7절 |
| select | 모바일 chip(높이 32), chip-list 모바일 항목(28·32) | 통과 | 미달 | 유지(라이브 값) | `home/components/select.md` 7절 |
| select | 모바일 clear 아이콘 16×16 | 미달 | 미달 | 누르는 영역을 24×24 이상으로 넓힘 | `home/components/select.md` 7절 |
| checkbox | 모바일 상자 20×20 | 미달 | 미달 | label 또는 투명 영역으로 24×24 이상 확보 | `home/components/checkbox.md` 7절 |
| checkbox | 약관 동의 행 높이 24 | 통과 | 미달 | 라벨까지 클릭 영역, 가로 충분 | `home/components/checkbox.md` 7절 |
| checkbox | 약관 toggle 높이 22(모바일 18) | 통과(`::before`로 높이 24, 2026-10-23 결정) | 미달 | 겉 크기 유지, 누르는 영역만 확장. ADOPT-03-12 | `home/components/checkbox.md` 7절 |
| form-add-button | add 행·삭제 버튼 높이 14 | 통과(padding + 음수 margin으로 24, 2026-10-23 결정) | 미달 | 겉 크기 유지, 누르는 영역만 확장. ADOPT-03-21 | `home/components/form-add-button.md` 7절 |
| pagination | 점 20×20(모바일 12×12), 모바일 화살표 16×16 | 통과(`::before`로 24×24, 모바일 점 gap 12, 2026-10-23 결정) | 미달 | 겉 크기 유지, 누르는 영역만 확장. ADOPT-03-17 | `home/components/pagination.md` 7절 |
| radio | 행 높이 18 | 간격 예외로 통과 | 미달 | 위아래 `raw:10px` 패딩 + 음수 margin | `home/components/radio.md` 7절 |
| tab | box 모바일 100×49, text 높이 18, underline 높이 35.5 | 통과(text는 위아래 `raw:3px` 이상 추가) | underline 미달 | 유지(라이브 값) | `home/components/tab.md` 7절 |
| card | project 아이콘 링크 24×24 | 통과(최소값과 같음, gap 12 줄이지 않음) | 미달 | `padding`으로 44까지 확장 | `home/components/card.md` 7절 |
| modal | 버튼 130×44 | 통과 | 통과 | — | `home/components/modal.md` 7절 |

## 3. 적용 컴포넌트

| 컴포넌트 | 이 패턴에서 쓰는 방식 | 명세 |
| --- | --- | --- |
| button | 포커스 링(캔버스·흰 표면 구분, 보라 버튼 offset), `disabled`, pending `aria-busy`, 큰 글자 전용 대비 | `home/components/button.md` |
| text-field | 아래 보더 포커스 표시(예외), `aria-invalid`, 색 외 오류 문구 | `home/components/text-field.md` |
| select | `aria-disabled`, check 아이콘 선택 표시, 모바일 clear 영역 확장 | `home/components/select.md` |
| checkbox | 네이티브 `disabled`, 체크 표시, 모바일 영역 확장 | `home/components/checkbox.md` |
| radio | circle 포커스 링, 비활성 gray.600 예외, 영역 확장 | `home/components/radio.md` |
| tab | `aria-disabled` 예외, 굵기·아래 선·바탕 선택 표시, category 미충족 | `home/components/tab.md` |
| modal | 흰 표면 포커스 링, 스피너 reduced-motion, 설명 글자·신청 hover 대비(2026-10-23 결정으로 값 바꿈) | `home/components/modal.md` |
| card | `::after` 포커스 링, 보더 비의존 경계, 아이콘 링크 영역 확장 | `home/components/card.md` |

## 4. 예시

| 상황 | 예 | 근거 |
| --- | --- | --- |
| 모달 안 닫기 버튼에 포커스 | 흰 표면 위이므로 outline `color.stroke.focus-inverse` 2px, offset 2px | `home/components/modal.md` 7절 |
| 보라 버튼에 포커스 | `color.stroke.focus` outline을 버튼 밖 offset 2px에 그림(검정 캔버스 위 11.34) | `home/components/button.md` 4절 |
| 탭이 선택됨 | text: 글자를 Bold로 + `aria-current="page"`. 색만 바꾸지 않음 | `home/components/tab.md` 5·7절 |
| 비활성 지원하기 버튼 | `<button disabled>` + 회색 바탕(#999999) + "모집 기간이 아닙니다." 같은 사유 문구 | `home/components/button.md` 7절 |
| reduced-motion 켠 사용자의 제출 중 모달 | 스피너 정지 이미지 + "지원서를 제출 중입니다." + `aria-busy="true"` | `home/components/modal.md` 5·7절 |

## 5. Do / Don't

| Do | Don't |
| --- | --- |
| 포커스 링은 2px, offset 2px, 흰 표면 위는 `color.stroke.focus-inverse` | 전역 `outline: none`, 흰 표면 위에 `color.stroke.focus` |
| 새 화면에서 `color.fg.brand`·`color.fg.on-brand`는 큰 글자에만. 라이브 값의 미달은 2.2 알려진 미달에 기록 | 미달 조합을 기록 없이 새 화면에 추가 |
| 선택은 색 + 굵기·아이콘·모양 | 선택을 색 하나로만 구분 |
| 네이티브 요소는 `disabled`, 그 밖은 `aria-disabled="true"` + 사유 문구 | 색만 회색으로 바꿔 비활성 표시 |
| `prefers-reduced-motion`에서 전환 제거, 무한 애니메이션 정지 | 동작 줄이기 설정을 무시하고 배경 애니메이션 상시 실행 |
| 작은 요소는 `padding`으로 누르는 영역을 24×24 이상(모바일 44) 확보 | 16×16 아이콘만 누르게 둠 |

## 6. 코드 대응

| 대상 | 파일 | 비고 |
| --- | --- | --- |
| frontend | `src/shared/styles/global.css.ts` | `button , input`에 전역 `outline: none`. `:focus-visible` 대체 없음 → ADOPT-01-03에서 제거하고 `:focus-visible` 적용 |
| frontend | `src/shared/components/textfield/textfield.css.ts` | `outline: 'none'` 별도 지정, `:focus`에 보라 아래 보더(명세와 같음). 라벨 이동 없음 → ADOPT-03-10 |
| frontend | `src/shared/components/archive/active-card.css.ts`, `project-card.css.ts` | hover의 `outline: 1px solid #2C3F61`은 라이브 값이라 명세 hover 효과 A로 채택. 키보드 포커스 링 없음 → ADOPT-03-15(카드) |
| frontend | `src/shared/components/gradient-background/gradient-background.css.ts` | infinite 애니메이션 5개. `prefers-reduced-motion` 쿼리 0건(`frontend/src` 전체) → ADOPT-01-04에서 2.4 규칙 적용 |
| frontend | `src/shared/components/button/button.css.ts` | `:focus-visible`·`:active`·disabled 일부 없음 → ADOPT-03-01·03·09 |
| frontend | 라디오·체크박스·탭·select | 숨긴 input 포커스 미표시(ADOPT-03-13), 체크박스(ADOPT-03-12), 탭(ADOPT-03-14), select(ADOPT-03-11) 각 티켓의 명세 차이 항목에서 해소 |
| frontend | `alert()` 10곳 | 모달 `alertdialog`로 교체(ADOPT-04) |
| frontend_admin | 없음 | 관리자 콘솔은 이 명세를 따르지 않음. 포커스는 `--ring` 통일(ADOPT-06-04), 상태 색 외 단서(ADOPT-05-04, ADOPT-06-02), 대비는 ADOPT-05 기준 |

## 7. 미확인

- 해당 없음.
