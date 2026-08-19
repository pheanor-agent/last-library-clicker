# JOB-3112 — 마지막 도서관: 지식을 보존하라

> 설계 리뷰 및 리팩토링 보완본 v2
> 원칙: **플레이 가능한 MVP에 필요한 복잡성만 유지한다.**
> 상태: 설계 승인 후 first playable slice 구현 완료. 커밋·배포는 아직 수행하지 않았다.

스토리 중심 UI 개편의 상세 설계는 [`story-driven-ux-design.md`](./story-driven-ux-design.md)를 기준으로 한다. 이 문서는 설명 패널을 줄이고 문서·목표·업그레이드의 순서로 플레이 규칙을 전달하는 후속 설계다.

---

## 1. 결론

기존 설계의 **게임 컨셉과 텍스트 기반 서사 전달 방식은 유지할 가치가 높다.**
특히 `기록하기 → 지식 획득 → 자동화 → 시대/문서 해금`의 흐름과, 클릭 보상을 새 문서 발견으로 연결한 점은 이 프로젝트의 핵심 차별점이다.

반면 다음 영역은 MVP에 비해 과도하게 설계되어 있어 축소한다.

1. rapid-tap queue / backpressure / inputSequenceId / receipt
2. save schema v1→v2 migration과 processedEventKeys ledger
3. stateDigest와 import canonicalization/backfill
4. 18개 acceptance criteria와 과도한 viewport geometry matrix
5. custom pointer/keyboard dedupe와 custom disclosure focus state
6. tall viewport 전용 정량 규칙

리팩토링 후 MVP는 **정적 HTML/CSS/ES Module + 순수 게임 상태 + localStorage** 수준으로 유지한다.

---

## 2. 기존 설계에서 반드시 수정할 문제

### 2.1 오프라인 생산 단위 오류 — P0

필경사는 `+1 지식/초/레벨`인데 기존 오프라인 식은 `scribe.level * elapsedHours`로 되어 있다.
그대로 구현하면 오프라인 생산량이 의도보다 3,600배 작아진다.

수정:

```text
offlineSeconds = min(max(0, now - lastSavedAtMs), offlineCapMs) / 1000
raw = scribeLevel * offlineSeconds + productionRemainder
reward = floor(raw)
productionRemainder = raw - reward
```

### 2.2 보존실의 역할 표현 불일치 — P1

기존 문서에서 보존실은 일부 구간에서 “자동화”로 표현되지만 실제 효과는 초당 생산이 아니라 **오프라인 진행 상한 증가**다.

MVP 용어를 다음으로 고정한다.

- 수동 생산: 기록하기
- 자동 생산: 필경사
- 진행 보조: 보존실

### 2.3 서사적 번호 누락과 시스템 ID 혼동 — P1

`ruins.01 → ruins.02 → ruins.04` 같은 연출을 시스템 manifest ID 자체의 누락으로 구현하지 않는다.
시스템 ID는 항상 연속적이고 안정적으로 유지한다.

번호가 사라진 미스터리는 문서 본문이나 표시용 문서 번호 안에서만 표현한다.
예: “보관 목록에는 04번 문서가 없다.”

### 2.4 아직 존재하지 않는 과거 schema migration 제거 — P1

현재 게임 코드와 실제 v1 세이브가 존재하지 않으므로 v1→v2 migration을 선설계하지 않는다.
첫 구현을 `schemaVersion: 1`로 시작하고, 실제 schema 변경이 생길 때 migration을 추가한다.

---

## 3. MVP 목표

플레이어가 별도 설명을 읽지 않아도 다음 경험을 할 수 있으면 성공이다.

```text
기록하기
  ↓
지식 획득 + 첫 문서 발견
  ↓
기록 효율 또는 필경사 구매
  ↓
자동 생산 시작
  ↓
문서의 이상 징후 발견
  ↓
100 누적 지식: 생존자 문서 해금
  ↓
1000 누적 지식: 잊힌 시대의 연대기 해금
  ↓
“이 도서관은 무엇을 숨기고 있는가?”라는 질문을 남김
```

MVP는 결말을 제공하지 않는다.

---

## 4. 범위

### 포함

- GitHub Pages 정적 실행
- 텍스트/버튼 중심 UI
- 단일 자원 `지식`
- 수동 기록
- 필경사 자동 생산
- 3종 업그레이드
- 3개 시대 / 9개 핵심 문서
- 최근 이벤트 로그 10개
- 문서 보관함
- localStorage 자동 저장
- 오프라인 진행
- Export / Import
- 모바일/데스크톱 반응형
- 키보드 기본 접근성

### 제외

- prestige / 리셋
- 다중 자원
- 스킬 트리
- 선택형 역사 분기
- 세력 평판
- 문서 신뢰도 판정
- 서버 계정 / 클라우드 동기화
- 리더보드 / 멀티플레이
- Canvas / 애니메이션
- 자체 입력 queue
- custom event receipt ledger
- checksum
- 미사용 schema migration

---

## 5. 코어 게임 설계

### 5.1 상태

Canonical save state는 다음 값만 가진다.

```json
{
  "schemaVersion": 1,
  "knowledge": 0,
  "totalKnowledge": 0,
  "upgrades": {
    "recordPower": 0,
    "scribe": 0,
    "archiveRoom": 0
  },
  "discoveredTextIds": [],
  "productionRemainder": 0,
  "lastSavedAtMs": 0
}
```

저장하지 않고 계산하는 값:

```text
stage
clickPower
autoRatePerSec
offlineCapHours
currentGoal
unlockedUpgrades
recentEventLog
```

파생 규칙:

```text
clickPower = 1 + recordPower
autoRatePerSec = scribe
offlineCapHours = 8 + archiveRoom * 2
stage =
  totalKnowledge < 100   -> ruins
  totalKnowledge < 1000  -> survivors
  else                   -> chronicle
```

`archiveRoom`은 최대 8레벨로 제한한다.
따라서 오프라인 상한은 8시간 → 최대 24시간이다.

### 5.2 업그레이드

| ID | 기본 비용 | 효과 | 최대 레벨 | 해금 |
|---|---:|---|---:|---|
| `recordPower` | 10 | 클릭당 지식 +1 | 없음 | 시작 |
| `scribe` | 25 | 초당 지식 +1 | 없음 | `ruins.01` 발견 후 |
| `archiveRoom` | 100 | 오프라인 상한 +2시간 | 8 | survivors 해금 |

비용:

```text
cost = floor(baseCost * 1.15 ^ level)
```

구매는 `knowledge`만 소비하며 `totalKnowledge`는 감소하지 않는다.

### 5.3 기록하기

native `<button>`의 `click` 이벤트 하나만 사용한다.

한 번의 기록하기:

1. `clickPower`만큼 knowledge 증가
2. 같은 양만큼 totalKnowledge 증가
3. milestone 재계산
4. 발견 가능한 새 문서가 있으면 최대 1개 발견
5. 이벤트 로그 추가
6. UI render

브라우저의 native button이 pointer/mouse/keyboard activation을 처리하도록 한다.
별도 pointer queue, synthetic mouse dedupe, inputSequenceId를 만들지 않는다.

### 5.4 자동 생산

필경사가 1명 이상이면 경과시간 기반으로 생산한다.

```text
deltaSec = max(0, now - lastUpdateAtMs) / 1000
raw = scribe * deltaSec + productionRemainder
gain = floor(raw)
productionRemainder = raw - gain
```

`gain > 0`일 때만 knowledge와 totalKnowledge를 증가시킨다.

Timer 주기는 정확성의 근거가 아니다.
브라우저 throttling을 고려해 항상 실제 경과시간을 사용한다.

자동 생산은 **새 핵심 문서를 자동 발견하지 않는다.**
새 문서 발견은 플레이어가 `기록하기`를 눌렀을 때만 발생한다.
이렇게 해야 중요한 서사가 백그라운드 tick 중 지나가지 않는다.

시간 기준은 두 종류로 분리한다.

- `lastSavedAtMs`: canonical save에 저장하는 마지막 checkpoint
- `lastUpdateAtMs`: 저장하지 않는 런타임 active-tick 기준 시각
- 앱 로드 시 `lastSavedAtMs` 기준 offline production을 한 번 적용한 뒤 `lastUpdateAtMs = now`로 초기화한다.
- active tick은 `lastUpdateAtMs`부터 계산한다. `visibilitychange`, `pagehide`, autosave에서는 tick을 먼저 반영하고 `lastSavedAtMs = now`, `lastUpdateAtMs = now`를 같은 snapshot 경계로 갱신한다.
- 같은 시각 재계산은 `deltaSec = 0`이며 미래 timestamp는 elapsed 0으로 보정한다.
- `load(now)`는 `validate → offline apply → lastSavedAtMs=now checkpoint persist → runtime lastUpdateAtMs=now → render` 순서의 원자 흐름이다. checkpoint persist가 실패하면 offline 보상을 메모리에도 commit하지 않고 기존 save와 오류 상태를 유지한다.
- 유효한 Import는 현재 active tick을 먼저 checkpoint한 뒤 `validate envelope → imported offline apply → imported lastSavedAtMs=now persist → runtime lastUpdateAtMs=now → render` 순서로 처리한다. persist 실패 시 기존 save를 유지한다.

---

## 6. 서사 및 콘텐츠

### 6.1 유지할 핵심 설정

- 세계의 기록이 사라지는 현상: 백지화
- 기록은 세계를 붙잡는 고정점
- 플레이어: 마지막 사서 이안
- 첫 자동화 동료: 마라
- 관리국 기록과 생존자 증언의 모순
- 후반부: 7번 서가와 최초 명령의 진실

이 설정은 **게임 시스템이 아니라 콘텐츠 작성 가이드**다.
세력 평판·캐릭터 상태 머신으로 구현하지 않는다.

### 6.2 MVP 문서 9개

| ID | 단계 | 핵심 역할 | 해금 조건 |
|---|---|---|---|
| `ruins.01` | ruins | 첫 소실 기록 | 첫 기록하기 |
| `ruins.02` | ruins | 마라 등장 | scribe ≥ 1 이후 기록하기 |
| `ruins.03` | ruins | 첫 번호/날짜 이상 | ruins.02 발견 후 기록하기 |
| `survivors.01` | survivors | 관리국 공문 | totalKnowledge ≥ 100 이후 기록하기 |
| `survivors.02` | survivors | 복사할 수 없는 문장 | survivors.01 발견 후 기록하기 |
| `survivors.03` | survivors | 상충하는 증언 | survivors.02 발견 후 기록하기 |
| `chronicle.01` | chronicle | 최초 명령 | totalKnowledge ≥ 1000 이후 기록하기 |
| `chronicle.02` | chronicle | 7번 서가의 고백 | chronicle.01 발견 후 기록하기 |
| `chronicle.03` | chronicle | 미완성 색인 | chronicle.02 발견 후 기록하기 |

manifest에는 구현에 필요한 정보만 둔다.

```js
{
  id,
  stage,
  title,
  author,
  type,
  body,
  requirement
}
```

`requirement`는 자유 문자열이 아니라 다음 제한된 객체 중 하나로 고정한다.

```js
{ kind: "first-record" }
{ kind: "upgrade-level", upgrade: "scribe", level: 1, predecessor: "ruins.01" }
{ kind: "milestone", totalKnowledge: 100, predecessor: null }
{ kind: "milestone", totalKnowledge: 1000, predecessor: "survivors.03" }
{ kind: "document", predecessor: "ruins.02" }
```

순수 함수 `selectNextDocument(state, manifest)`는 현재 stage를 먼저 계산한 뒤, 현재 stage의 ID를 오름차순으로 순회해 requirement를 만족하는 미발견 문서 중 최대 1개만 반환한다. 한 번의 수동 기록에서 milestone을 새로 넘겨도 문서 발견은 한 개만 수행하고, 다음 기록에서 새 stage 문서를 선택한다. 자동 생산은 이 selector를 호출하지 않는다.

### Canonical requirement matrix
| document ID | exact requirement object |
|---|---|
| `ruins.01` | `{ kind: "first-record" }` |
| `ruins.02` | `{ kind: "upgrade-level", upgrade: "scribe", level: 1, predecessor: "ruins.01" }` |
| `ruins.03` | `{ kind: "document", predecessor: "ruins.02" }` |
| `survivors.01` | `{ kind: "milestone", totalKnowledge: 100, predecessor: null }` |
| `survivors.02` | `{ kind: "document", predecessor: "survivors.01" }` |
| `survivors.03` | `{ kind: "document", predecessor: "survivors.02" }` |
| `chronicle.01` | `{ kind: "milestone", totalKnowledge: 1000, predecessor: "survivors.03" }` |
| `chronicle.02` | `{ kind: "document", predecessor: "chronicle.01" }` |
| `chronicle.03` | `{ kind: "document", predecessor: "chronicle.02" }` |

V3는 실제 manifest를 이 표와 깊은 비교하며 검증한다.

`faction`, `eventKey`, `foreshadowTarget`, 별도 character state는 MVP manifest 필수 필드에서 제거한다.
필요한 암시는 실제 `body` 콘텐츠로 표현한다.

### 6.3 이벤트 로그

최근 10개만 메모리에 유지하며 save하지 않는다.

로그 유형은 5개면 충분하다.

```text
document
upgrade
milestone
offline
system
```

문서 본문은 archive에 영구 보존되므로 로그 replay ledger는 필요하지 않다.

---

## 7. 저장 / 오프라인 / Import

### 7.1 localStorage

key:

```text
last-library.save.v1
```

자동 저장:

- 약 10초마다
- `visibilitychange`로 hidden 전환 시
- `pagehide` 시
- Export 직전

저장 직전 현재까지의 자동 생산을 먼저 반영한다.

### 7.2 오프라인 진행

로드 성공 후:

```text
elapsedMs = max(0, now - lastSavedAtMs)
capMs = (8 + archiveRoom * 2) hours
effectiveMs = min(elapsedMs, capMs)
raw = scribe * (effectiveMs / 1000) + productionRemainder
reward = floor(raw)
productionRemainder = raw - reward
```

미래 timestamp는 오류로 게임을 막지 않는다.
`elapsedMs = 0`으로 처리하고 시스템 경고만 표시한다.

cap을 초과한 경우 실제 적용된 시간과 버려진 시간을 UI에 보여준다.

### 7.3 Import

Import는 **수리하지 않는다.**
유효하면 전체 교체하고, 유효하지 않으면 현재 save를 그대로 유지한다.

검증 항목:

- JSON parse 가능
- `schemaVersion === 1`
- 숫자 값 finite / non-negative
- knowledge / totalKnowledge / upgrade level / timestamp는 정수
- `productionRemainder`는 `0 <= x < 1`
- upgrade key는 알려진 3개만 존재
- `archiveRoom <= 8`
- discoveredTextIds는 manifest에 존재하는 ID만 허용
- discoveredTextIds 중복·대소문자 변형·unknown ID는 전체 Import 거부
- manifest 자체의 duplicate ID, 누락 필드, unknown requirement kind도 앱 시작/테스트에서 fail-closed

trigger 순서를 위반하는 discovered ID는 자동 repair하지 않고 Import를 거부한다.
MVP에서는 “마법 같은 복구”보다 명확한 실패가 안전하다.

Import envelope는 `{ game: "last-library", exportedAtMs: finite integer, save: schemaVersion 1 payload }` 하나만 허용한다. raw save와 unknown game 값은 거부하며, 유효하지 않은 입력은 현재 save를 변경하지 않는다.

### 7.4 Export

현재 canonical state를 JSON 파일로 내보낸다.

```json
{
  "game": "last-library",
  "exportedAtMs": 0,
  "save": { }
}
```

checksum과 receipt는 후속 필요가 생길 때만 도입한다.

---

## 8. UI 구조

### 8.1 화면 우선순위

상단에서 다음 순서를 유지한다.

```text
제목 / 저장 상태
현재 목표
지식 / 초당 생산량
기록하기
업그레이드
최근 기록
문서 보관함
저장 / Export / Import
```

첫 화면에서 반드시 보여야 하는 것은 다음 4개다.

- 현재 목표
- 지식
- 초당 생산량
- 기록하기

### 8.2 반응형

MVP는 2단계만 사용한다.

```text
< 768px  : 1 column
>= 768px : main + side 2 column
```

공통:

- `max-width: 1100px`
- 320px 폭에서 horizontal overflow 없음
- primary button 최소 높이 56px
- 다른 interactive control 최소 44px
- 중요 정보는 hover에 의존하지 않음
- 긴 텍스트는 wrap
- 고정 높이 UI 사용하지 않음
- 하단 fixed bar 사용하지 않음
- safe-area inset은 CSS env() 수준으로만 대응

별도 tall viewport profile, safe rectangle 계산, orientation 후 activeElement ID 복원은 MVP에서 제외한다.

### 8.2.1 Foldable / Galaxy Fold 대응

Foldable은 하나의 고정 해상도가 아니라 접힘 상태와 펼침 상태가 별도 viewport로 동작한다고 보고 검증한다.

| 상태 | 대표 fixture | 기대 layout |
|---|---|---|
| cover folded portrait | 360×800 | `<768px` 단일 column |
| cover folded landscape | 800×360 | `<768px` 규칙에 따른 단일 흐름, horizontal overflow 없음 |
| unfolded portrait | 673×841, 884×1104 | viewport width에 따라 1/2 column, P0 순서 유지 |
| unfolded landscape | 841×673, 1104×884 | `>=768px` main + side, action과 archive 분리 |
| hinge-adjacent | device fold/hinge emulation 가능 시 | 한 component를 hinge 영역 양쪽에 걸치지 않음 |

- 앱은 특정 Galaxy Fold 모델명이나 고정 해상도를 분기 조건으로 사용하지 않고 실제 viewport width와 콘텐츠 흐름만 사용한다.
- dual-screen/hinge CSS 환경 변수가 제공되는 경우 panel 경계와 버튼을 hinge 안전 영역 안에 배치한다. 환경 변수가 없는 경우 일반 단일 흐름으로 fallback한다.
- 기록하기·현재 목표·지식은 한 viewport segment 안에 함께 배치한다. 하나의 카드나 버튼을 두 segment에 걸쳐 늘리지 않는다.
- 접힘·펼침·회전으로 layout이 바뀌어도 game state, discovered documents, 입력 결과, 열린 native section은 유지한다.
- cover 화면에서 Import/Export와 archive는 페이지 흐름으로 접근 가능해야 하며 하단 fixed bar를 사용하지 않는다.

### 8.3 접근성

가능한 한 브라우저 기본 요소를 사용한다.

- `<button>`
- `<details>/<summary>` 또는 단순 section
- `<label>` + file input

native semantics를 사용해 custom ARIA state machine을 만들지 않는다.

---

## 9. 구현 구조

빌드 도구와 프레임워크 없이 GitHub Pages에서 직접 실행한다.

```text
/
├─ index.html
├─ styles.css
├─ src/
│  ├─ app.js       # DOM, render, event binding, autosave
│  ├─ game.js      # 순수 게임 규칙 / 상태 변화 / validation
│  └─ content.js   # 9개 문서 manifest
├─ tests/
│  ├─ game.test.js
│  ├─ save.test.js
│  └─ smoke.spec.js
└─ package.json    # 테스트 실행용, 런타임 빌드 없음
```

역할 원칙:

- `game.js`는 DOM을 모른다.
- `app.js`는 경제 규칙을 직접 계산하지 않는다.
- `content.js`는 상태를 변경하지 않는다.
- 별도 state manager / event bus / repository layer는 만들지 않는다.

GitHub Pages 대응:

- asset 경로는 상대 경로 `./...` 사용
- SPA router 없음
- service worker 없음
- backend 없음

---

## 10. 검증 계획

18개 AC를 유지하지 않는다.
다음 6개 시나리오면 MVP 승인에 충분하다.

### V1. 첫 플레이

- empty save
- 기록하기 1회
- knowledge와 totalKnowledge 증가
- ruins.01 발견

### V2. 업그레이드 / 자동 생산

- recordPower 구매 후 클릭량 증가
- scribe 구매 후 경과시간에 맞춰 자동 생산
- 구매 비용 부족 시 상태 불변
- `productionRemainder`가 `0`과 `0.999` 경계에서 보존되고, active tick의 `lastUpdateAtMs`가 같은 구간을 중복 계산하지 않음
- archiveRoom 구매는 scribe의 초당 생산량을 바꾸지 않고 offline cap만 레벨당 2시간 증가

### V3. 마일스톤 / 콘텐츠

- 99→100에서 survivors 해금
- 999→1000에서 chronicle 해금
- 문서가 정의된 순서와 trigger를 지킴
- 같은 문서는 중복 발견되지 않음
- 9개 문서의 exact sequence와 각 predecessor/threshold를 검증
- 자동 생산만 실행했을 때 `discoveredTextIds`가 변하지 않음

### V4. Save / reload / offline

- 새로고침 후 상태 유지
- 9시간 경과 + archiveRoom 0이면 8시간만 보상
- `scribe=1`이면 8시간 보상은 약 28,800 지식이어야 함
- archiveRoom 증가 시 cap 증가
- `archiveRoom=8`에서 추가 구매는 비용·레벨·cap·scribe rate 모두 변경하지 않는 no-op
- pagehide 저장 직후 reload하면 active 생산과 offline 생산이 중복·누락되지 않음
- remainder가 0인 경우와 0.999에 가까운 경우를 각각 검증하고, 미래 timestamp는 0초 처리+경고만 수행
- offline 적용 직후 즉시 재로드해도 동일 구간 보상이 다시 지급되지 않음

### V5. Import fail-closed

- 정상 export/import 복원
- malformed JSON 거부
- unknown document ID 거부
- duplicate discovered ID, trigger-violation ID, unknown upgrade key, negative/non-finite/non-integer 값, `archiveRoom > 8`, schemaVersion 불일치, duplicate manifest ID 각각 거부
- unknown `game` envelope와 raw save 형식 거부
- 현재 save가 손상되지 않음
- Import 직후 runtime clock을 `now`로 초기화하고 즉시 active tick했을 때 imported 과거 구간이 재보상되지 않음

### V6. 브라우저 smoke

Playwright 대표 viewport만 사용한다.

```text
320×640
375×812
767×900
768×900
1366×768
```

확인:

- 가로 overflow 없음
- 기록하기 클릭 가능
- keyboard Enter/Space로 native button 동작
- archive / Export / Import 접근 가능
- Pages 상대 경로 asset 정상 로드
- 320px 및 767/768 breakpoint에서 keyboard로 native controls 접근 가능
- native button 한 activation이 정확히 한 game action을 호출하고 autosave/pagehide 직전에도 중복되지 않음

---

## 11. 플레이 밸런스 기준

정확한 시간은 hard gate가 아니라 튜닝 목표다.

- 첫 문서: 첫 클릭 즉시
- 첫 업그레이드: 1~2분 이내
- 필경사: 3~5분 이내
- 첫 이상 징후: 필경사 직후
- survivors: 첫 세션에서 도달 가능
- chronicle: 첫 세션 후반 또는 첫 짧은 복귀에서 도달 가능

구현 후 실제 플레이 속도를 보고 `baseCost`, milestone threshold만 조정한다.
새 시스템을 추가해 밸런스를 맞추지 않는다.

---

## 12. 구현 중 추가하지 말아야 할 것

다음 문제를 발견해도 즉시 새 계층이나 subsystem을 추가하지 않는다.

| 문제 | MVP 대응 |
|---|---|
| 빠른 연속 클릭 | native click 직렬 처리로 충분한지 먼저 측정 |
| 로그 중복 | 로그는 비영속, 문서는 discovered ID로만 dedupe |
| Import 충돌 | repair하지 않고 reject |
| viewport 예외 | CSS reflow 수정 |
| 세이브 버전 변경 | 실제 변경이 생길 때 migration 추가 |
| 콘텐츠 확장 | manifest 항목 추가 |
| 서버 요구 | 별도 후속 JOB |

**원칙: 실제 실패가 관측되기 전에는 그 실패를 위한 인프라를 만들지 않는다.**

---

## 13. 최종 판정

### 유지

- “마지막 도서관” 컨셉
- 텍스트 수집이 보상인 클리커 구조
- `totalKnowledge` 기반 시대 해금
- 3단계 / 9문서 MVP
- localStorage + offline + Export/Import
- GitHub Pages 정적 배포
- 서버 / prestige / 분기 deferred

### 제거

- input queue 120
- pointer/keyboard canonicalization layer
- inputSequenceId
- effect receipt
- processedEventKeys
- stateDigest
- Import repair/backfill/canonicalization pipeline
- 선제 schema v2 migration
- 4 breakpoint + tall profile
- 18개 AC와 geometry micro-contract
- approval-boundary용 실행 테스트

### 보완

- 오프라인 계산 단위 수정
- 보존실 역할 명확화
- archiveRoom 최대 8레벨
- 문서 발견은 manual action에서만 수행
- manifest 필드 축소
- 구현 파일 구조 명시
- 6개 핵심 검증 시나리오로 축소

**설계 판정: 구현 가능한 MVP 수준으로 정리됨.**
다음 단계는 사용자 승인 후 first playable slice를 구현하고, 실제 브라우저에서 V1~V6을 검증하는 것이다.
