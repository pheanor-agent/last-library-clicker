# Review Report

- 대상: `design-refactored-v2.md` 최종 fresh independent review
- 입력: `request.md`, `investigation.md`, `design.md`, `scope-amendment.md`, `manifest.yaml`, `review.md`, `review-refactored-v2.md`, `design-refactored-v2.md`
- 검토 범위: timestamp/save failure atomicity, Import ordering, production remainder, exact 9-document requirement/selector contract, fail-closed matrix, archiveRoom cap-only behavior, V1~V6 completeness, R1~R6/G1~G4, text/button MVP, GitHub Pages, approval-before-execution
- 실행 제한 준수: 코드 작성·수정, 커밋, 배포, 브라우저/Playwright 실행, 게임 entrypoint 실행을 하지 않았다. 따라서 이 보고서는 **design approval readiness** 판정이며 runtime/native activation/Pages 실행 PASS 또는 사용자 실행 승인을 의미하지 않는다.

[STATUS: PASS]

## Requirements Coverage

| ID | 판정 | 근거 및 검증 경계 |
|---|---|---|
| R1 | PASS (design-only) | Idea 2와 단계별 승인 계약이 유지되고, 승인 전 코드·커밋·배포·브라우저 실행 금지가 명시되어 있다. 실제 사용자 승인 이벤트는 확인·수행하지 않았다. |
| R2 | PASS (design-only) | 정적 HTML/CSS/ES Module, 상대 asset 경로, SPA/backend/service-worker 제외, GitHub Pages 직접 실행 구조가 일관된다. 실제 Pages URL/base path 및 브라우저 smoke는 승인 후 V6 대상이다. |
| R3 | PASS (design-only) | 기록하기→지식→업그레이드→필경사 자동 생산→시대/문서 해금 코어 루프가 정의되어 있고, active 생산은 문서를 자동 발견하지 않으며 수동 기록은 최대 1개 문서만 발견한다. |
| R4 | PASS (design-only) | localStorage 자동 저장, canonical offline checkpoint, remainder, Export/Import, 미래 timestamp, fail-closed validation과 실패 시 현재 save 보존이 정의되어 있다. 실제 저장소·브라우저 결과는 아직 없다. |
| R5 | PASS (design-only) | JOB 산출물, 설계 범위, 단계별 승인 계약, V1~V6 검증 계획이 추적된다. 테스트 파일·receipt·코드 diff는 승인 전 산출하지 않는다. |
| R6 | PASS | 서버 계정·클라우드 동기화·리더보드·멀티플레이는 MVP 제외 및 후속 범위로 일관되게 분리되어 있다. |

## Canonical contract re-check

### Timestamp, save atomicity, and failure rollback

- `lastSavedAtMs`는 canonical save checkpoint, `lastUpdateAtMs`는 저장하지 않는 runtime active-tick clock으로 분리되어 있다 (`design-refactored-v2.md:234-238`).
- Load sequence가 정확히 `validate → offline apply → lastSavedAtMs=now checkpoint persist → runtime lastUpdateAtMs=now → render`로 고정되어 있다 (`:239`).
- Load checkpoint persist 실패 시 offline 보상을 메모리에 commit하지 않고 기존 save와 오류 상태를 유지하도록 명시되어 있어, 저장 실패가 부분 적용으로 변하지 않는다 (`:239`).
- Autosave/visibility/pagehide는 tick 선반영 후 `lastSavedAtMs=now`와 `lastUpdateAtMs=now`를 같은 snapshot 경계에서 갱신한다 (`:237`).
- V4에 pagehide 직후 reload, offline 적용 직후 즉시 reload, future timestamp, remainder 경계가 포함되어 있다 (`:533-542`). 따라서 직전 REVISION_REQUIRED의 재적용 blocker는 설계상 닫혔다.

### Import ordering and failure boundary

- 유효 Import는 현재 active tick을 먼저 checkpoint한 뒤 `validate envelope → imported offline apply → imported lastSavedAtMs=now persist → runtime lastUpdateAtMs=now → render` 순서로 고정되어 있다 (`:240`).
- Import persist 실패 시 기존 save를 유지한다 (`:240`). 유효하지 않은 envelope/payload는 현재 save를 변경하지 않고 전체 거부한다 (`:371-392`).
- V5가 Import 직후 runtime clock을 `now`로 초기화하고 즉시 active tick해도 imported 과거 구간을 재보상하지 않는지 검사한다 (`:544-552`).
- V4/V5의 immediate reload/tick fixture가 load·Import 각각의 no-dup 경계를 다루므로, Import ordering은 구현자 재량으로 남아 있지 않다.

### Remainder and offline/active parity

- active tick과 offline 계산 모두 `productionRemainder`를 raw에 더하고 `floor` 후 남은 소수를 저장한다 (`:216-221`, `:353-364`).
- 생산 단위는 초 단위로 고정되어 있어 `scribe=1`의 8시간 보상 28,800 지식 기준과 일치한다 (`:36-40`, `:536-537`).
- 미래 timestamp는 elapsed 0과 경고로 처리하고, cap은 `8 + archiveRoom*2`시간으로 제한된다 (`:358-369`).
- V2/V4가 0 및 0.999 remainder, 동일 active clock 재계산, cap, reload 경계를 직접 요구한다 (`:516-542`).

### Exact nine-document requirement and selector

- MVP 문서 ID는 `ruins.01`~`.03`, `survivors.01`~`.03`, `chronicle.01`~`.03`의 정확한 9개로 정의되어 있다 (`:258-270`).
- 제한된 requirement kind와 필드가 명시되고 (`:286-294`), canonical requirement matrix가 9개 각 ID에 대해 exact object를 제공한다 (`:298-309`).
- selector는 현재 stage를 먼저 계산하고, stage 내부 ID 오름차순으로 requirement를 만족하는 미발견 문서 중 최대 1개만 반환한다. milestone을 넘은 한 번의 click도 문서 1개로 제한하며 자동 생산은 selector를 호출하지 않는다 (`:296`).
- V3는 단순 ID/개수 검사가 아니라 실제 manifest와 matrix의 deep comparison, predecessor/threshold/순서, 중복 방지, 자동 생산 중 미발견을 검증한다 (`:524-532`).

### Fail-closed matrix

- Import는 수리하지 않으며 malformed JSON, schema 불일치, 비유한/음수/비정수 수치, unknown upgrade, archiveRoom 상한 초과, unknown/duplicate/대소문자 변형 document ID, trigger 순서 위반을 전체 거부하고 현재 save를 유지한다 (`:371-392`).
- manifest duplicate ID, 누락 필드, unknown requirement kind도 앱 시작/테스트에서 fail-closed다 (`:385-390`). V5는 각 negative case와 현재 save 보존을 별도 assertion으로 열거한다 (`:544-552`).
- raw save와 unknown `game` envelope도 허용하지 않아 Import envelope 경계가 닫혀 있다 (`:392`).

### archiveRoom cap-only

- archiveRoom은 최대 8레벨이며 효과는 offline cap +2시간/레벨뿐이다. scribe 자동 생산률은 별도이며 archiveRoom 구매로 변하지 않는다 (`:167-178`, `:182-194`).
- V2가 cap 증가와 scribe rate 불변을 확인하고, V4가 level 8 구매를 비용·레벨·cap·scribe rate 모두 불변인 no-op로 명시한다 (`:516-522`, `:533-540`). 직전 리뷰의 cap-only/no-op 누락은 해소됐다.

### V1~V6, MVP, Pages, and approval boundary

- V1은 empty save의 첫 기록·자원 증가·`ruins.01` 발견, V2는 구매/자동 생산/remainder/cap, V3는 threshold·exact sequence·manual-only discovery, V4는 reload/offline/checkpoint, V5는 Import fail-closed, V6는 대표 viewport·native button·archive/Export/Import·상대 asset smoke를 각각 분리한다 (`:509-575`).
- MVP는 텍스트/버튼 중심 단일 자원, 수동 기록, 필경사, 3종 업그레이드, 3시대/9문서, localStorage/offline/Export/Import로 제한되며 서버 sync·prestige·분기·Canvas 등은 제외된다 (`:94-127`).
- GitHub Pages 실행은 build tool 없이 정적 파일을 직접 제공하고, 상대 경로·SPA router 없음·service worker 없음·backend 없음으로 제한된다 (`:469-500`).
- 설계 상태에서 구현·커밋·배포를 하지 않으며, 다음 단계는 사용자 승인 후 first playable slice 구현과 V1~V6 실행으로 남겨 두었다 (`:4-6`, `:638-649`). 이 보고서의 PASS는 approval-before-execution 경계를 통과하는 설계 판정이지 실행 승인 자체가 아니다.

## Goal feasibility verdict

- G1: achievable
- G2: conditional
- G3: conditional
- G4: out_of_scope

| Goal | 판정 | 근거 |
|---|---|---|
| G1 | achievable | 단계별 아이디어 제안→설계→리뷰→사용자 승인→구현 순서와 승인 전 금지 경계가 명시되어 있다. |
| G2 | conditional | 정적 Pages 구조와 상대 asset 계약은 구현 가능하나 실제 Pages base path와 브라우저 V6는 아직 실행하지 않았다. |
| G3 | conditional | localStorage/offline/remainder/Import atomicity와 no-dup fixture 계약은 닫혔으나 실제 브라우저 저장소·clock·reload 실행은 승인 후 검증한다. |
| G4 | out_of_scope | 계정·기기 간 동기화는 MVP 이후 backend 범위로 명시적으로 제외되어 있다. |

### Design approval readiness

**PASS.** 직전 `review-refactored-v2.md`의 Major 항목(offline checkpoint 시점, Import runtime clock)과 Minor 항목(9개 exact matrix, archiveRoom level-8 no-op, immediate reload/tick fixtures)이 `design-refactored-v2.md`에 반영되어 계약과 V1~V6에 연결되어 있다. 남은 것은 구현 및 실행 증거이며 현재 설계의 결함으로 판정하지 않는다.

Overall: PASS

## Issues

### Design blockers

없음. 최종 설계 문서에서 요청된 timestamp/save failure atomicity, Import ordering, remainder, exact 9-document selector, fail-closed matrix, archiveRoom cap-only, V1~V6, R1~R6/G1~G4, text/button MVP, Pages, approval-before-execution 경계가 각각 명시되고 상호 충돌 없이 연결된다.

### Explicitly not run

- 게임 코드·테스트 파일은 아직 존재하지 않으며 생성하지 않았다.
- localStorage, offline clock, Import, browser/Playwright, GitHub Pages URL/base path, native runtime은 실행하지 않았다.
- 사용자 승인·커밋·배포·실행 승인은 수행하지 않았다.

## Verdict

PASS

이는 `design-refactored-v2.md`에 대한 **최종 설계 승인 readiness PASS**다. 구현·브라우저 검증·GitHub Pages 배포·사용자 실행 승인을 의미하지 않는다. 다음 단계는 별도의 사용자 승인 이후에만 V1~V6을 구현·실행하고, 그 결과를 execution/verification 산출물로 남기는 것이다.
