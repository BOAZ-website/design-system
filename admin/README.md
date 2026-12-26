# admin

관리자 콘솔(`frontend_admin`)의 확정된 명세·토큰을 옮겨 둘 자리입니다. 두 앱이 함께 쓰는 것은 `core/` 글꼴(글꼴 스택, 굵기)뿐이며, 관리자 콘솔은 `home/` 토큰을 쓰지 않습니다(engineering-playbook 결정 0017).

관리자 값·화면 조각은 확정 전까지 `frontend_admin`(`docs/05-design-system.md`, `theme.css`, `src/shared/ui/`)이 정합니다. 확정된 것부터 명세는 `admin/components/<이름>.md`·`admin/patterns/`로, 토큰은 `admin/tokens/`로 옮깁니다. 아직 옮긴 것이 없어 이 폴더는 비어 있습니다.

관리자 컴포넌트 코드는 이 저장소에 두지 않습니다. 코드의 정본은 `frontend_admin`의 `src/shared/ui/<이름>/`입니다(engineering-playbook 결정 0039). 명세 파일 첫머리에는 대응하는 코드 경로를 적습니다.

`core/`만 따로 받는 `./core/*` export는 아직 없습니다. 추가되기 전까지 관리자 콘솔은 글꼴 값(Pretendard, 굵기 4종)을 앱에 직접 적습니다. 범위는 [`docs/wbs/50-adopt.md`](../docs/wbs/50-adopt.md) ADOPT-02를 따릅니다.
