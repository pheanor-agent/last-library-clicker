# 마지막 도서관: 지식을 보존하라

GitHub Pages용 텍스트·버튼 중심 클리커 게임.

## 문서
- `docs/design.md` — 구현 기준 설계
- `docs/design-review.md` — v2 최종 설계 review PASS
- `docs/deployment-plan.md` — GitHub Pages 배포 계획
- `docs/design-and-background.md` — 통합 설계·배경 자료

## 구현 상태
first playable slice 구현 및 GitHub Pages 배포 완료. V1~V6 순수 규칙 테스트와 8개 responsive viewport + native interaction smoke가 통과했다.

Live: https://pheanor-agent.github.io/last-library-clicker/

## 파일 역할과 기준 위치

- `code/clicker-game/`는 프로젝트 deliverable repository다. 코드·테스트·정적 asset과 함께 장기 참고용 프로젝트 문서가 들어간다.
- `code/clicker-game/docs/`는 게임을 구현·검토·운영할 때 사용하는 프로젝트 문서의 SSOT다.
- `knowledge/projects/clicker-game/`는 Hermes catalog다. `project.yaml`의 metadata만 보관하며 설계 본문·코드·테스트를 저장하지 않는다.
- `project.yaml`의 `code_path`는 deliverable repository를 가리키고, `artifacts`는 그 안의 주요 문서 경로를 가리킨다.
- `~/.hermes/workspace/jobs/JOB-3112-clicker-game/`은 요청·workflow·승인·리뷰 audit 기록이다.
- 장기 문서 변경은 프로젝트 `docs/`에서만 수행한다. JOB 폴더의 동일 파일은 해당 시점의 불변 audit snapshot으로 취급하며 양쪽을 수동으로 함께 수정하지 않는다.
- 새로운 review/승인 단계가 끝날 때만 프로젝트 `docs/`를 기준으로 JOB snapshot을 새로 만든다. 현재 문서 매핑은 `docs/document-sources.md`에 기록한다.
- `src/`, `data/`, 루트 정적 파일은 사용자 구현 승인 후에만 작성한다.
