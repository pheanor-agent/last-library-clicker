# Document Sources and Snapshot Policy

## Source of truth

장기적으로 참고하거나 구현에 사용하는 문서의 canonical source는 이 프로젝트의 `docs/`다.

## `code/docs`와 `knowledge/projects`의 차이

- `~/.hermes/code/clicker-game/`는 프로젝트가 실제로 배포하거나 함께 유지하는 deliverable 영역이다.
- `~/.hermes/code/clicker-game/docs/`는 해당 deliverable의 설계·운영·배경 문서 SSOT다.
- `~/.hermes/knowledge/projects/clicker-game/project.yaml`는 Hermes가 프로젝트를 찾고 연결하기 위한 catalog metadata다. 문서 본문을 복사해 보관하는 장소가 아니다.
- 따라서 같은 설계 문서를 `knowledge/projects/`에 추가로 만들지 않는다. 필요한 경우 `project.yaml`의 `code_path` 또는 `artifacts`만 갱신한다.

| Project SSOT | JOB snapshot / audit 용도 |
|---|---|
| `docs/design.md` | `jobs/JOB-3112-clicker-game/design.md` — review 당시 snapshot |
| `docs/design-review.md` | `jobs/JOB-3112-clicker-game/review-refactored-v2.md` — review receipt |
| `docs/deployment-plan.md` | `jobs/JOB-3112-clicker-game/deployment-plan.md` — 계획 snapshot |
| `docs/scope-amendment.md` | `jobs/JOB-3112-clicker-game/scope-amendment.md` — 범위 변경 audit |
| `docs/investigation.md` | `jobs/JOB-3112-clicker-game/investigation.md` — 조사 snapshot |
| `docs/request.md` | `jobs/JOB-3112-clicker-game/request.md` — 원 요청 audit |
| `docs/manifest.yaml` | `jobs/JOB-3112-clicker-game/manifest.yaml` — JOB metadata/manifest snapshot |
| `docs/design-and-background.md` | `jobs/JOB-3112-clicker-game/JOB-3112-design-and-background.md` — 통합 자료 snapshot |
| `docs/story-driven-ux-design.md` | 신규 UX 설계 — 스토리 기반 목표·문서·시대 표시 기준 |

## Rules

1. 구현·장기 참고 문서는 `code/clicker-game/docs/`만 직접 수정한다.
2. JOB 폴더의 문서는 과거 review와 승인 근거를 보존하기 위한 snapshot이다.
3. JOB snapshot을 수정해 프로젝트 SSOT를 역으로 덮어쓰지 않는다.
4. 설계 변경 후 review가 필요하면 project docs를 먼저 수정하고, review 입력 시점에 새 JOB snapshot을 생성한다.
5. 두 위치가 다르면 최신 승인된 project docs와 그에 연결된 최신 review를 기준으로 하며, 임의 수동 merge를 하지 않는다.

이 정책은 장기 문서와 작업 audit을 분리해 복사본 drift가 구현 기준을 바꾸지 못하게 한다.