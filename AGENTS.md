# AGENTS.md

사람과 AI 에이전트가 이 저장소에서 작업할 때 지키는 규칙입니다. 개발 환경과 협업 규약(브랜치·제목·커밋)은 CONTRIBUTING.md를 따릅니다.

## 필수: engineering-playbook 먼저 받기

- 이 저장소에서 처음 작업하기 전에 engineering-playbook을 이 저장소와 같은 상위 폴더에 클론한다. 이미 있으면 작업 전에 최신으로 받는다.
  ```bash
  git clone https://github.com/BOAZ-website/engineering-playbook.git ../engineering-playbook
  git -C ../engineering-playbook pull --ff-only   # 이미 있을 때
  ```
- 브랜치·커밋·이슈·PR·리뷰·권한을 포함한 모든 개발 규칙은 engineering-playbook의 지침을 따른다. 이 파일과 playbook 내용이 다르면 playbook이 우선한다.
- AI 도구는 `../engineering-playbook`이 없거나 최신으로 받지 못하면 개발 작업(코드 수정, 커밋, 이슈·PR 생성)을 시작하지 않고 사용자에게 클론을 요청한다. playbook 없이 AI로 개발할 수 없다.

## 원칙

- 이 저장소는 **기준(토큰·명세)과 두 앱이 함께 쓰는 React 컴포넌트**를 만듭니다. 소비 앱(`frontend`, `frontend_admin`) 코드는 여기서 고치지 않고, 각 앱 저장소에 이슈를 따로 냅니다.
- 원천은 `core/tokens/`(공통 글꼴), `home/tokens/`, `home/components/`와 `home/patterns/`(명세), `home/src/`(컴포넌트 코드)입니다. 관리자 디자인 시스템은 `admin/`에 같은 구성으로 둡니다. 지금은 폴더만 있고 내용은 이슈 #97에 따라 채웁니다. `home/`과 `admin/`은 `core/`만 참조하고 서로 참조하지 않습니다. `dist/`는 생성물이므로 직접 고치지 않습니다.
- 공개 저장소입니다. 개인 정보(지원자 이름·이메일 등)·시크릿을 문서나 이미지에 넣지 않습니다. 외부 자료는 출처와 라이선스를 적습니다.

## 토큰 작업 절차

1. `core/tokens/**/*.json`(글꼴 스택, 굵기) 또는 `home/tokens/**/*.json`을 DTCG 형식(`$value`, `$type`)으로 수정합니다.
2. `npm run build`로 `dist/`를 다시 만듭니다.
3. 토큰 원본과 `dist/`를 같은 커밋에 넣습니다. CI `Tokens Build`가 둘이 다르면 실패시킵니다.
4. 토큰을 참조하는 명세(`home/components/`, `home/patterns/`)가 있으면 함께 고칩니다.
5. 컴포넌트 명세 작업 중 토큰에 없는 값이 나오면 명세에는 `raw:` 값으로 적고, 토큰 추가는 별도 이슈로 냅니다. 이름 삭제·변경도 별도 이슈로 디자인 시스템 리드 승인을 받습니다.

## 명세 작업 절차

`home/components/<id>.md` 컴포넌트 명세를 새로 쓸 때의 절차입니다.

값의 우선순위: 라이브 사이트(`www.bigdataboaz.com`)에 있는 UI는 라이브 값, 라이브에 없는 UI는 Figma 값을 씁니다. 토큰과 다르면 토큰 이름이 아니라 `raw:` 값으로 적고 토큰 추가는 별도 이슈로 냅니다. 라이브에서 볼 수 없는 화면(모집 기간 밖 지원서 등)은 frontend 코드 값을 라이브 값으로 봅니다.

1. 배정받은 이슈 번호를 확인합니다. 없으면 커밋하지 않습니다(CONTRIBUTING.md "이슈 / PR").
2. `home/components/_template.md`를 `home/components/<id>.md`로 복사해 채웁니다. 절 구성·표 열·표기 규칙은 템플릿을 그대로 둡니다.
3. 쓰는 토큰 이름이 모두 토큰 원본에 있는지 `dist/home/tokens.d.ts`와 대조합니다. CI `Tokens Build`도 백틱 안 토큰 이름을 `dist/home/tokens.css`와 대조해, 없는 이름·짧은 표기(`bg.layer`)·Figma 링크가 있으면 실패시킵니다. 같은 PR에서 토큰을 추가했다면 `npm run build`로 만든 `dist/`도 함께 커밋해야 통과합니다. 토큰에 없는 값은 `radius.8`처럼 지어 쓰지 않고 `raw:8px`로 적습니다. "이런 토큰은 없음"을 설명할 때도 이름을 백틱에 넣지 않습니다.
4. `docs/wbs/30-component.md`의 해당 티켓 "완료 확인 방법"을 하나씩 대조합니다.
5. PR 제목은 `[Docs] COMPONENT-01 button 명세` 꼴, 커밋 type은 `docs`입니다. 머지 전 status 전이 조건은 `docs/wbs/30-component.md` "status 전이"입니다.

## 컴포넌트 구현 절차

`home/src/components/<id>/` 컴포넌트를 구현할 때의 절차입니다. 파일 구성·스타일·접근성 규칙은 `docs/wbs/30-component.md` "구현 규칙"을 따릅니다.

1. 배정받은 구현 티켓 이슈 번호를 확인합니다. 없으면 커밋하지 않습니다.
2. `home/components/<id>.md` 명세를 먼저 읽습니다. 값·상태·동작·접근성은 명세가 기준입니다. 명세와 다르게 구현해야 할 이유가 생기면 구현 PR에서 바꾸지 말고 명세 수정 이슈를 먼저 냅니다.
3. 값은 `var(--boaz-*)` 토큰 변수로만 씁니다. 명세의 `raw:` 값만 CSS에 직접 적습니다.
4. 상태 조합별 story와 키보드·aria 테스트(`home/src/components/<id>/<Name>.test.tsx`, Vitest·Testing Library)를 함께 씁니다. story 규칙은 아래와 같습니다.
   - title은 `Components/<PascalName>`입니다. variant별 story와 모든 상태를 한 화면에 모은 `AllStates` story를 하나 둡니다.
   - `AllStates`에서 hover·press·focus-visible을 고정해 보일 때는 CSS에 별도 선택자나 `data-*` 속성을 만들지 않고 `storybook-addon-pseudo-states`의 `parameters.pseudo`(`hover`·`active`·`focusVisible`에 셀 id 선택자 배열)를 씁니다. 컴포넌트 CSS에는 실제 의사 클래스(`:hover`·`:active`·`:focus-visible`)만 둡니다.
   - 참·거짓 상태를 나타내는 `data-*` 속성은 켜져 있으면 `''`(속성만 있음), 꺼져 있으면 속성을 빼서 렌더링하고, CSS는 `[data-x]`로 고릅니다. `data-x="false"`는 쓰지 않습니다.
   - 컴포넌트 CSS 변수 목록은 `parameters.docs.description.component`에 표로 적습니다.
   - 툴바 "바탕"에서 홈페이지(검정)와 관리자(흰색)를 전환해 두 바탕에서 모두 확인합니다. 관리자 색·크기 덮어쓰기 값은 `.storybook/admin-preset.css`에 있고, 컴포넌트를 구현하면 명세 9절의 크기 변수를 컴포넌트별 주석 소절로 묶어 추가합니다. 이 값은 Storybook 전용이며 패키지에 넣지 않습니다.
   - 바탕 전환은 `html`에도 `data-boaz-theme`을 붙이므로 Modal처럼 포털로 그리는 컴포넌트도 따로 설정하지 않아도 관리자 덮어쓰기가 적용됩니다.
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

- `dev` → `main` 머지 후 `package.json`의 `version`을 올리고 `vX.Y.Z` 태그를 겁니다. 소비 앱은 이 태그로 설치합니다. 릴리스는 디자인 시스템 리드가 합니다.
- `v*` 태그는 한 번 걸면 삭제·이동할 수 없습니다(태그 보호 규칙). 태그 push 때 `Release Check`가 빌드·`dist/` 일치·version 일치를 검사하며, 실패하면 고친 뒤 patch 버전을 올려 새 태그를 겁니다.

## 이슈 / Milestone

- 작업 기준은 노션 WBS입니다(티켓 키 `REPO-`, `TOKEN-`, `COMPONENT-`, `PATTERN-`, `ADOPT-`). GitHub 이슈는 티켓과 1:1입니다.
- Milestone과 이슈는 Phase를 시작할 때 디자인 시스템 리드(현재 인프라 담당)의 승인을 받고 그 Phase 것만 만듭니다. 구현 담당과 AI 도구는 직접 만들지 않습니다.
- 리드가 이슈를 만들 때도 engineering-playbook의 이슈 필수 6값을 모두 지정합니다(`conventions/issue-pr.md` "이슈").

## 문서 작성 규칙

Notion 문서, PR·이슈 본문, 저장소 안 문서(`docs/`, `home/components/`, `home/patterns/` 명세 포함)를 쓰거나 고칠 때 적용합니다. AI 도구에 문서 작성을 맡길 때도 이 절을 따르게 합니다.

- 문서만 읽고 이해할 수 있게 씁니다. 작성 당시 맥락(회의, 대화)을 모르는 팀원이 처음 읽어도 뜻이 통해야 합니다.
- 비유 표현을 쓰지 않습니다. 뜻 그대로의 말로 씁니다.
- 팀에서 만들어 붙인 말은 쓰지 않습니다. 써야 하면 무엇인지 풀어 씁니다. BOAZ 도메인 용어(기수, 트랙, BASE·ADV·스터디, HOST 계정 등)와 WBS 티켓 ID는 그대로 씁니다.
- 업계 표준 기술 용어는 그대로 씁니다(API, 스키마, 토큰, PR 등). 과하게 풀어 써서 산출물 이름이 사라지게 하지 않습니다.
- 작성자만 뜻을 아는 식별자를 쓰지 않습니다: 커밋 해시, 워크플로 실행 번호, 개인 GitHub 계정명. 팀원이 찾아갈 수 있는 대상(저장소·브랜치 이름, 파일 경로, PR·이슈 번호와 링크)은 써도 됩니다. 단, CI 장애·검증 기록처럼 추적이 목적인 기록에는 커밋 해시와 워크플로 실행 URL을 적을 수 있습니다.
- 담당은 실명 대신 역할로 씁니다. 예: 프론트엔드 담당, 운영진
- 날짜는 `2026-09-30` 형식의 절대 날짜로 씁니다. "다음 주", "금일" 같은 상대 표현을 쓰지 않습니다.
- 영어 설정 이름은 무엇을 하는 설정인지 한국어로 풀고, 필요하면 괄호에 원래 이름을 적습니다. 예: 관리자에게도 규칙 적용(enforce admins)
- PR·이슈 본문은 저장소 템플릿(`.github/PULL_REQUEST_TEMPLATE.md`, `.github/ISSUE_TEMPLATE/`)의 섹션 이름과 순서를 그대로 지킵니다. 템플릿이 내용이 없으면 삭제하라고 안내한 섹션만 지울 수 있습니다. 템플릿에 없는 섹션을 만들지 않고, 문서 작업 중에 템플릿 파일 자체를 고치지 않습니다.
- 이 저장소는 공개이므로 Notion·Figma 링크는 적지 않습니다. 템플릿의 티켓 키 칸에 티켓 키(예: `COMPONENT-01`)만 적고, Figma는 노드 ID만 적습니다. 명세 PR의 "스크린샷 / 근거" 절에는 Figma 노드 ID와 대비 계산 결과만 적고 캡처는 넣지 않습니다.
- 고치지 않는 것: 회의 발언 기록 원문, 외부 자료 인용, 코드 블록, 다른 문서가 링크하는 파일·폴더 이름
- `docs/wbs/` 문서와 `home/components/`, `home/patterns/` 명세는 개조식 명사형 종결(`~함`, `~됨`)을 씁니다.

## 협업 규칙

브랜치·이슈·PR·리뷰는 engineering-playbook을 따른다.
- 공통: conventions/issue-pr.md, conventions/git.md, conventions/code-review.md
- 이 저장소의 차이: conventions/repos.md의 design-system 행
- 이슈 생성: engineering-playbook 저장소의 tools/new-issue.sh(playbook을 클론해 실행, 필수 6값), PR은 Closes 1개
- AI 도구 사용: conventions/ai-usage.md
이 저장소 고유 규칙(여기에만 둠):
- 커밋: `type: 설명 (#이슈번호)`, 훅 있음(`commit-msg`. `git config core.hooksPath .githooks`)
- PR 저장소별 확인: 개인 정보 없음, 외부 자료 출처·라이선스

## GitHub 이슈 생성 규칙 (BOAZ-website 공통)

사람과 AI 도구가 이 저장소에 이슈를 만들 때 따르는 규칙. 기준 문서는 engineering-playbook `conventions/issue-pr.md` "분류 방식"과 "분류 기준"이다.

- 이슈는 `gh issue create`가 아니라 engineering-playbook의 `tools/new-issue.sh`로 만든다. 필수 값 6개(Assignee, 작업 종류 라벨, Type, Priority, 보드 편입, Project)를 한 번에 지정하고, 하나라도 빠지면 이슈를 만들지 않는다. 로컬 클론 기준 경로는 `../engineering-playbook/tools/new-issue.sh`이고 `gh auth refresh -s project` 권한이 필요하다.
  ```bash
  bash ../engineering-playbook/tools/new-issue.sh -R <저장소> -t "[Type] 내용" -P <Urgent|High|Medium|Low> -j "<Project 값>" -b body.md [-p 상위이슈]
  ```
- 이유: 이슈 검사 워크플로(repo-rule-keeper)의 토큰은 조직 보드 필드를 쓸 수 없어 누락 알림만 남긴다. 값은 이슈를 만들 때 넣어야 한다.
- 작업 종류 라벨과 Type: 제목 접두어로 정해진다. `[Feat]`는 Feature, `[Fix]`·`[Hotfix]`는 Bug, 나머지(`[Docs]`·`[Refactor]`·`[Style]`·`[Test]`·`[Chore]`)는 Task.
- Priority: 아래 기준으로 정하고, 애매하면 PM에게 묻는다.
  - `Urgent`(긴급): 장애나 모집·운영이 막힌 경우만
  - `High`(높음): 이번 스프린트 목표. 중요성과 시급성이 둘 다 높음
  - `Medium`(중간): 다음 스프린트 대상. 중요성과 시급성 중 하나만 높거나 둘 다 중간
  - `Low`(낮음): 여유가 있을 때. 둘 다 낮음
- Project(보드 "BOAZ-website project"의 필드): 이 저장소 기본값은 Design System 구축. 배포·CI/CD·운영 작업은 SRE & 장애 대응이고, 판정 순서는 기준 문서의 판정 표를 따른다.
- 보드 편입: 스크립트가 함께 처리한다. 이미 만든 이슈에 값이 비어 있으면 `-r <이슈 번호>`로 남은 값만 채운다.
- 작업이 PR 여러 개로 나뉘면 `-p <상위 이슈 번호>`로 하위 이슈를 만들고, PR마다 이슈 하나를 `Closes`로 닫는다.
