# AGENTS.md

사람과 AI 에이전트가 이 저장소에서 작업할 때 지키는 규칙입니다. 개발 환경과 협업 규약(브랜치·제목·커밋)은 CONTRIBUTING.md를 따릅니다.

<!-- playbook-block:start 2026-11-29f -->
## 필수: engineering-playbook 먼저 받기

- 이 저장소에서 작업하기 전에 이 저장소 폴더에서 아래 명령을 그대로 실행한다. engineering-playbook 공식 저장소의 `main`을 같은 상위 폴더(`../engineering-playbook`)에 받고 확인한다. 처음이면 클론하고, 이미 있으면 최신으로 맞춘다.
  ```bash
  (
    set -e
    P=../engineering-playbook
    fail() { echo "중단: $1" >&2; exit 1; }
    [ -d "$P" ] || git clone -q https://github.com/BOAZ-website/engineering-playbook.git "$P" || fail "클론 실패"
    cdup=$(git -C "$P" rev-parse --show-cdup) || fail "저장소를 읽지 못함"
    [ -z "$cdup" ] || fail "${P}가 저장소 최상위 폴더가 아님"
    url=$(git -C "$P" remote get-url origin) || fail "origin을 읽지 못함"
    u=${url%/}; u=${u%.git}
    case "$u" in
      https://github.com/BOAZ-website/engineering-playbook|git@github.com:BOAZ-website/engineering-playbook|ssh://git@github.com/BOAZ-website/engineering-playbook) ;;
      *) fail "origin이 공식 저장소가 아님(허용: https://github.com/BOAZ-website/engineering-playbook, git@github.com:BOAZ-website/engineering-playbook, ssh://git@github.com/BOAZ-website/engineering-playbook)" ;;
    esac
    hidden() {
      lf=$(git -C "$P" ls-files -v) || fail "파일 목록을 읽지 못함"
      rc=0; printf '%s\n' "$lf" | LC_ALL=C grep -q '^[a-zS] ' || rc=$?
      [ "$rc" -ne 0 ] || fail "변경을 숨기는 표시(assume-unchanged·skip-worktree)가 있음"
      [ "$rc" -eq 1 ] || fail "검사 실패(grep 종료 코드 $rc)"
    }
    st=$(git -C "$P" status --porcelain -uno) || fail "상태를 읽지 못함"
    [ -z "$st" ] || fail "수정한 파일이 있음"
    hidden
    git -C "$P" fetch -q origin +refs/heads/main:refs/remotes/origin/main || fail "받기 실패"
    want=$(git -C "$P" rev-parse --verify refs/remotes/origin/main) || fail "origin/main을 읽지 못함"
    git -C "$P" switch -q main || fail "main으로 바꾸지 못함"
    git -C "$P" merge -q --ff-only "$want" || fail "main을 공식 main으로 맞추지 못함"
    head=$(git -C "$P" rev-parse --verify HEAD) || fail "HEAD를 읽지 못함"
    [ "$head" = "$want" ] || fail "HEAD가 공식 main과 다름"
    st=$(git -C "$P" status --porcelain -uno) || fail "상태를 읽지 못함"
    [ -z "$st" ] || fail "수정한 파일이 있음"
    hidden
    echo "확인 완료: $want"
  )
  ```
- 확인 기준: 명령이 `확인 완료`를 출력하고 종료 코드 0으로 끝났을 때만 그 내용을 따른다. 어느 단계든 실패하면 그 자리에서 멈추고 0이 아닌 종료 코드를 낸다. `../engineering-playbook`이 저장소 최상위 폴더가 아니거나 origin이 공식 저장소가 아니거나 수정한 파일·변경을 숨기는 표시가 있으면 받기 전에 멈춰 기존 `main`을 바꾸지 않는다.
- 공식 저장소 주소로 인정하는 것은 `https://github.com/BOAZ-website/engineering-playbook`, `git@github.com:BOAZ-website/engineering-playbook`, `ssh://git@github.com/BOAZ-website/engineering-playbook` 세 가지(끝의 `.git`, `/`는 있어도 됨)뿐이다. 포크나 다른 주소로 받은 폴더는 기준으로 쓰지 않는다.
- 브랜치·커밋·이슈·PR·리뷰·권한·문서 작성을 포함한 모든 개발 규칙은 engineering-playbook의 지침을 따른다. 이 파일과 playbook 내용이 다르면 playbook이 우선한다.
- AI 도구는 위 확인 기준을 만족하지 못하면 개발 작업(코드 수정, 커밋, 이슈·PR 생성)을 시작하지 않고 사용자에게 알린다. playbook 없이 AI로 개발할 수 없다.
- 파일 수정, 커밋, 푸시, 이슈·PR 생성, 댓글·리뷰 게시를 하지 않는 읽기·리뷰·질문 답변은 위 확인 없이 할 수 있다. 읽기 전용 환경에서는 받기 명령을 실행하지 않는다.
- 확인 없이 한 리뷰는 playbook 기준을 확인하지 못했음을 결과에 밝히고, playbook 규칙 위반 여부는 단정하지 않는다. 결과를 댓글로 올리거나 파일을 고치려면 먼저 위 확인 기준을 만족해야 한다.
<!-- playbook-block:end -->

<!-- playbook-block:start 2026-11-29e -->
## 작업별로 먼저 읽을 playbook 문서

공통 규칙은 아래 문서에만 있고 이 파일에 복사하지 않는다. 이 저장소 고유 규칙은 아래 "협업 규칙" 절에만 둔다. 해당 작업을 하기 전에 표의 문서와 "협업 규칙" 절을 함께 읽고 따른다.

| 작업 | 먼저 읽을 곳(`../engineering-playbook/` 기준) |
|---|---|
| 이슈 만들기 | `conventions/issue-pr.md` "이슈", "분류 방식", "분류 기준". 이슈는 `gh issue create`가 아니라 `tools/new-issue.sh`로 만든다 |
| 브랜치·커밋 | `conventions/git.md`, 이 저장소 값은 `conventions/repos.md`의 이 저장소 행 |
| PR 올리기·머지 | `conventions/issue-pr.md` "PR 제목과 이슈 연결", "PR", "체크리스트 완료와 머지·종료" |
| 리뷰 | `conventions/code-review.md` |
| 문서 작성(README, 주석, 이슈·PR 본문 포함) | `conventions/doc-writing.md` |
| AI 도구 사용 | `conventions/ai-usage.md` |

- 이 저장소의 Project 기본값: Design System 구축
<!-- playbook-block:end -->

## 협업 규칙

이 저장소에만 있는 규칙이다. 공통 규칙은 위 "작업별로 먼저 읽을 playbook 문서"를 따른다.
- 커밋: `type: 설명 (#이슈번호)`, 훅 있음(`commit-msg`)
- 커밋 훅: 클론한 뒤 `git config core.hooksPath .githooks`를 한 번 실행해 켠다. AI 도구는 커밋하기 전에 `git config core.hooksPath`가 `.githooks`인지 확인하고, 아니면 이 명령을 실행한다. 훅은 건너뛰지 않는다.
- PR 저장소별 확인: 개인 정보 없음, 외부 자료 출처·라이선스

## 원칙

- 이 저장소는 **홈페이지 기준(토큰·명세)과 React 컴포넌트, 두 앱이 함께 쓰는 글꼴(`core/`)**을 만듭니다. 소비 앱(`frontend`, `frontend_admin`) 코드는 여기서 고치지 않고, 각 앱 저장소에 이슈를 따로 냅니다.
- 원천은 `core/tokens/`(공통 글꼴), `home/tokens/`, `home/components/`와 `home/patterns/`(명세), `home/src/`(컴포넌트 코드)입니다. 두 앱이 함께 쓰는 것은 `core/` 글꼴뿐입니다(engineering-playbook 결정 0017). 관리자 값·화면 조각은 확정 전까지 `frontend_admin`(`docs/05-design-system.md`, `theme.css`, `src/shared/ui/`)이 정하고, 확정된 명세·토큰부터 `admin/`으로 옮깁니다. 관리자 컴포넌트 코드는 `frontend_admin`에 두고 이 저장소로 옮기지 않습니다(결정 0039, [`admin/README.md`](./admin/README.md)). `dist/`는 생성물이므로 직접 고치지 않습니다.
- 공개 저장소입니다. 개인 정보(지원자 이름·이메일 등)·시크릿을 문서나 이미지에 넣지 않습니다. 외부 자료는 출처와 라이선스를 적습니다.

## 토큰 작업 절차

1. `core/tokens/**/*.json`(글꼴 스택, 굵기) 또는 `home/tokens/**/*.json`을 DTCG 형식(`$value`, `$type`)으로 수정합니다.
2. `npm run build`로 `dist/`를 다시 만듭니다.
3. 토큰 원본과 `dist/`를 같은 커밋에 넣습니다. CI `Tokens Build`가 둘이 다르면 실패시킵니다.
4. 토큰을 참조하는 명세(`home/components/`, `home/patterns/`)가 있으면 함께 고칩니다.
5. 컴포넌트 명세 작업 중 토큰에 없는 값이 나오면 명세에는 `raw:` 값으로 적고, 토큰 추가는 별도 이슈로 PM에게 요청합니다. 이름 삭제·변경도 별도 이슈로 PM 승인을 받습니다.

## 명세 작업 절차

`home/components/<id>.md` 컴포넌트 명세를 새로 쓸 때의 절차입니다.

값의 우선순위: 라이브 사이트(`www.bigdataboaz.com`)에 있는 UI는 라이브 값, 라이브에 없는 UI는 Figma 값을 씁니다. 토큰과 다르면 토큰 이름이 아니라 `raw:` 값으로 적고 토큰 추가는 별도 이슈로 PM에게 요청합니다. 라이브에서 볼 수 없는 화면(모집 기간 밖 지원서 등)은 frontend 코드 값을 라이브 값으로 봅니다.

1. 배정받은 이슈 번호를 확인합니다. 없으면 커밋하지 않습니다(CONTRIBUTING.md "이슈 / PR").
2. `home/components/_template.md`를 `home/components/<id>.md`로 복사해 채웁니다. 절 구성·표 열·표기 규칙은 템플릿을 그대로 둡니다.
3. 쓰는 토큰 이름이 모두 토큰 원본에 있는지 `dist/home/tokens.d.ts`와 대조합니다. CI `Tokens Build`도 백틱 안 토큰 이름을 `dist/home/tokens.css`와 대조해, 없는 이름·짧은 표기(`bg.layer`)·Figma 링크가 있으면 실패시킵니다. 같은 PR에서 토큰을 추가했다면 `npm run build`로 만든 `dist/`도 함께 커밋해야 통과합니다. 토큰에 없는 값은 `radius.8`처럼 지어 쓰지 않고 `raw:8px`로 적습니다. "이런 토큰은 없음"을 설명할 때도 이름을 백틱에 넣지 않습니다.
4. `docs/wbs/30-component.md`의 해당 티켓 "완료 확인 방법"을 하나씩 대조합니다.
5. PR 제목은 `[Docs] COMPONENT-01 button 명세` 꼴, 커밋 type은 `docs`입니다. 머지 전 status 전이 조건은 `docs/wbs/30-component.md` "status 전이"입니다.

## 컴포넌트 구현 절차

`home/src/components/<id>/` 컴포넌트를 구현할 때의 절차입니다. 파일 구성·스타일·접근성 규칙은 `docs/wbs/30-component.md` "구현 규칙"을 따릅니다.

1. 배정받은 구현 티켓 이슈 번호를 확인합니다. 없으면 커밋하지 않습니다.
2. `home/components/<id>.md` 명세를 먼저 읽습니다. 값·상태·동작·접근성은 명세가 기준입니다. 명세와 다르게 구현해야 할 이유가 생기면 구현 PR에서 바꾸지 말고 명세 수정 이슈를 먼저 PM에게 요청합니다(이슈는 PM 승인으로 만듦).
3. 값은 `var(--boaz-*)` 토큰 변수로만 씁니다. 명세의 `raw:` 값만 CSS에 직접 적습니다.
4. 상태 조합별 story와 키보드·aria 테스트(`home/src/components/<id>/<Name>.test.tsx`, Vitest·Testing Library)를 함께 씁니다. story 규칙은 아래와 같습니다.
   - title은 `Components/<PascalName>`입니다. variant별 story와 모든 상태를 한 화면에 모은 `AllStates` story를 하나 둡니다.
   - `AllStates`에서 hover·press·focus-visible을 고정해 보일 때는 CSS에 별도 선택자나 `data-*` 속성을 만들지 않고 `storybook-addon-pseudo-states`의 `parameters.pseudo`(`hover`·`active`·`focusVisible`에 셀 id 선택자 배열)를 씁니다. 컴포넌트 CSS에는 실제 의사 클래스(`:hover`·`:active`·`:focus-visible`)만 둡니다.
   - 참·거짓 상태를 나타내는 `data-*` 속성은 켜져 있으면 `''`(속성만 있음), 꺼져 있으면 속성을 빼서 렌더링하고, CSS는 `[data-x]`로 고릅니다. `data-x="false"`는 쓰지 않습니다.
   - 컴포넌트 CSS 변수 목록은 `parameters.docs.description.component`에 표로 적습니다.
   - 홈페이지(검정) 바탕에서 확인합니다. 툴바 "바탕"의 관리자(흰색) 전환과 `.storybook/admin-preset.css`는 관리자 콘솔이 `home/` 컴포넌트를 쓰지 않게 되어(결정 0017) design-system#98 "앞으로 진행 순서" 7번에서 `Home/*`·`Admin/*` 목록으로 나누며 정리합니다. 정리 전에는 관리자 덮어쓰기 값을 새로 추가하지 않습니다.
   - 정리 전까지 바탕 전환은 `html`에도 `data-boaz-theme`을 붙이므로 Modal처럼 포털로 그리는 컴포넌트도 따로 설정하지 않아도 같은 바탕이 적용됩니다.
   - 접근성 패널은 위반을 표시만 합니다(`a11y.test: 'todo'`). COMPONENT-33까지 구현한 뒤 알려진 대비 미달 story만 예외로 두고 `'error'`로 바꿉니다.
5. 공개할 컴포넌트는 `home/src/index.ts`에서 export합니다. 컴포넌트 CSS는 `dist/home/styles.css` 하나로 묶여 나옵니다.
6. `npm run typecheck`, `npm test`, `npm run build`, `npm run build-storybook`이 통과해야 합니다(`storybook-static/`은 커밋하지 않음). `npm run build`는 토큰(`dist/home/tokens.*`)과 컴포넌트(`dist/home/index.js`, `index.d.ts`, `styles.css`)를 함께 만들며, 이 `dist/`를 같은 커밋에 넣습니다. CI `Tokens Build`가 `dist/`가 다르면 실패시킵니다.
7. `docs/wbs/30-component.md`의 해당 티켓 "완료 확인 방법"을 하나씩 대조합니다. PR 제목은 `[Feat] COMPONENT-19 Button` 꼴, 커밋 type은 `feat`입니다.

## 토큰 이름 규칙

| 계층 | 경로 | 예 | CSS 변수 |
| --- | --- | --- | --- |
| 팔레트(원시) | `color.palette.{group}.{step}` | `color.palette.purple.100` | `--boaz-color-palette-purple-100` |
| 시맨틱 | `color.{fg\|bg\|stroke}.{role}[-state]` | `color.bg.brand-solid-hover` | `--boaz-color-bg-brand-solid-hover` |
| 글꼴 원시 | `font.{size\|weight\|line-height\|family}.{scale}` | `font.size.18` | `--boaz-font-size-18` |
| 타이포 스타일 | `typography.{style}.{size\|weight\|line-height}` | `typography.body-3.size` | `--boaz-typography-body-3-size` |
| 그 외 | `{radius\|spacing}.{scale}` | `radius.md` | `--boaz-radius-md` |

- 원시 → 용도 2계층만 둡니다. 색은 팔레트 → 시맨틱, 글꼴은 `font.*` → `typography.*`입니다. 컴포넌트 전용 토큰 계층은 만들지 않습니다.
- 앱 코드는 용도 계층(시맨틱·`typography.*`)을 우선 참조합니다. 원시 계층 직접 참조는 용도 토큰이 없을 때만 씁니다.
- 팔레트 `{step}`은 숫자만 씁니다. 숫자가 클수록 어둡고, 결번(예: gray 500·700)은 허용합니다. 흰색·검정은 `gray.0`·`gray.1000`입니다.
- state: `hover`, `press`, `focus`, `disabled`, `selected`. 경로의 마지막 조각이 이 목록에 있으면 state로 봅니다(`brand-solid-hover`의 state는 `hover`, role은 `brand-solid`).
- state 단어를 role 자리에 단독으로 쓸 수 있습니다: `stroke.focus`(포커스 링), `bg.disabled`·`fg.disabled`(비활성). 이때는 기본 상태의 색이 따로 없다는 뜻입니다.
- 흰 표면(`bg.surface-inverse`) 위에서 쓰는 변형은 같은 용도의 기존 role 뒤에 `-inverse`를 붙입니다(`stroke.focus-inverse`). 흰 표면 위 글자 기본색만 `fg.on-inverse`입니다.
- 명세·문서에서는 토큰을 전체 경로를 백틱으로 감싸 적습니다(`color.stroke.focus`, `typography.body-2`, `radius.md`). CSS 변수(`--boaz-*`)와 Tailwind 이름은 코드 대응 절에서만 씁니다. `docs/wbs/`의 기존 문서는 시맨틱 색을 `color.` 없이 `bg.layer` 꼴로 적어 두었고 그대로 둡니다.

## breaking 변경

- 토큰 이름 삭제·변경, 컴포넌트 export 이름·prop 이름 삭제·변경은 소비 앱을 깨뜨립니다. PR 본문에 대체 이름과 영향 앱을 적고, 버전의 minor(0.x) 또는 major를 올립니다.
- 값만 바뀌는 변경은 patch입니다.
- 토큰 추가는 breaking이 아니며 patch입니다(0.x에서 minor는 breaking 전용). 추가한 토큰을 앱이 쓰려면 릴리스가 필요하므로 PR 본문에 쓸 앱과 티켓을 적습니다.
- 이름 삭제·변경 여부는 `git diff dev -- dist/home/tokens.d.ts`로 확인합니다. 소비 앱에서는 새 버전 설치 후 타입 검사(frontend `pnpm check-types`, frontend_admin `npm run check-types`)로 깨지는 곳을 찾습니다.

## 릴리스

- 릴리스 절차의 기준은 engineering-playbook `contracts/design-system-versioning.md` "릴리스 절차"입니다. 아래 순서와 다르면 playbook을 따릅니다.
  1. `package.json`의 `version`을 올리는 PR을 `dev`에 먼저 머지합니다.
  2. `dev` → `main` 릴리스 PR(`[Release] 내용`)을 머지합니다.
  3. PM 승인을 받고 `main`에 `vX.Y.Z` 태그를 겁니다. 태그는 `version`과 같아야 합니다.
- 릴리스는 릴리스를 맡은 Product Engineer가 합니다. 소비 앱은 이 태그로 설치합니다.
- `v*` 태그는 한 번 걸면 삭제·이동할 수 없습니다(태그 보호 규칙). 태그 push 때 `Release Check`가 빌드·`dist/` 일치·version 일치를 검사하며, 실패하면 고친 뒤 patch 버전을 올려 새 태그를 겁니다.

## 이슈 / Milestone

- 작업 기준(WBS·작업 정의서·명세)의 정본은 이 저장소 `docs/wbs/`와 명세입니다. Notion 작업 정의서·WBS는 이전 기록 사본이라 갱신하지 않습니다(티켓 키 `REPO-`, `TOKEN-`, `COMPONENT-`, `PATTERN-`, `ADOPT-`). GitHub 이슈는 티켓과 1:1입니다.
- Milestone과 이슈는 Phase를 시작할 때 PM의 승인을 받고 그 Phase 것만 만듭니다. 구현 담당과 AI 도구는 직접 만들지 않습니다.

## 이 저장소 고유 문서 규칙

- 이 저장소는 공개이므로 Notion·Figma 링크는 적지 않습니다. 템플릿의 티켓 키 칸에 티켓 키(예: `COMPONENT-01`)만 적고, Figma는 노드 ID만 적습니다. 명세 PR의 "스크린샷 / 근거" 절에는 Figma 노드 ID와 대비 계산 결과만 적고 캡처는 넣지 않습니다.
- `docs/wbs/` 문서와 `home/components/`, `home/patterns/` 명세는 개조식 명사형 종결(`~함`, `~됨`)을 씁니다.
