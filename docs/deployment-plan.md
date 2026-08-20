# JOB-3112 배포 계획 — 마지막 도서관: 지식을 보존하라

> 상태: first playable slice 및 GitHub Pages 배포 완료. 이후 변경은 `main` push로 검증 후 자동 배포된다.

## 1. 배포 목표

GitHub Pages에서 별도 서버·로그인·backend 없이 정적 게임을 제공한다.

- 정적 HTML/CSS/ES Module
- 브라우저에서 실행
- `localStorage` 기반 세이브
- Export/Import 백업
- SPA router·service worker·서버 API 없음
- 모바일·데스크톱 반응형

## 2. 배포 산출물

현재 프로젝트 저장소에는 다음 구조가 구현되어 있다.

```text
/
├─ index.html
├─ styles.css
├─ src/
│  ├─ app.js
│  ├─ game.js
│  └─ content.js
├─ tests/
│  ├─ game.test.js
│  └─ smoke.spec.js
├─ package.json
└─ .github/
   └─ workflows/
      └─ pages.yml
```

현재 workspace의 `package.json`에는 Playwright 의존성만 있으며, 런타임 build dependency는 사용하지 않는다.

## 3. 배포 방식

### 권장 방식: GitHub Actions + GitHub Pages artifact

1. `main` branch에 변경 반영
2. GitHub Actions에서 정적 파일을 Pages artifact로 업로드
3. Pages deployment action으로 배포
4. repository Settings에서 Pages source를 GitHub Actions로 지정

이 방식의 장점:

- 배포 과정이 workflow로 추적됨
- 테스트 성공 후에만 Pages artifact 생성 가능
- build tool 없이 정적 파일을 그대로 패키징 가능
- 실패한 배포가 live version을 자동으로 대체하지 않음

### 대안

- `gh-pages` branch에 정적 파일을 직접 배포
- 단, branch orphan/rewrite와 rollback 관리 부담이 커서 기본 방식으로 사용하지 않는다.

## 4. Base path 규칙

GitHub Pages project site는 일반적으로 repository subpath에서 실행될 수 있으므로 root 절대 경로를 사용하지 않는다.

- asset: `./styles.css`, `./src/app.js`
- import: `./src/game.js`
- export/download filename에는 base path를 넣지 않는다.
- SPA router를 사용하지 않는다.
- 페이지 내부 링크는 상대 경로 또는 fragment만 사용한다.

검증 대상:

- repository root에서 열었을 때 asset 로드
- Pages project subpath에서 열었을 때 asset 로드
- 404 없는 CSS/ES Module 요청
- ES Module MIME type 오류 없음

## 5. Workflow 단계

### A. 사전 승인 및 구현 상태

- v2 설계 승인 및 first playable slice 구현 승인은 완료
- `npm test` 7개, Playwright smoke 9개 통과
- Pages 배포 승인과 repository remote 정보 확인은 별도 남아 있음

### B. 구현

- `game.js`: 순수 상태·경제·오프라인·validation
- `content.js`: 9개 문서 manifest
- `app.js`: DOM render, native button, autosave, Export/Import
- `index.html`/`styles.css`: text/button UI와 2단계 responsive layout

### C. 로컬 검증

1. `npm install`
2. 단위 테스트 실행
3. Playwright smoke 실행
4. `320×640`, `375×812`, `767×900`, `768×900`, `1366×768` 및 Foldable fixture 확인
5. 상대 asset path 확인
6. Export/Import와 localStorage 확인

### D. Pages artifact 검증

배포 artifact에 다음만 포함한다.

- `index.html`
- `styles.css`
- `src/`
- 필요한 정적 asset

테스트·문서·개발용 파일은 artifact에서 제외하거나 별도 관리한다.

### E. 배포

- `main` push 또는 수동 workflow dispatch
- test job 성공 확인
- Pages artifact 업로드
- deployment status 확인
- 실제 Pages URL에서 smoke 실행

## 6. 배포 전 체크리스트

### 기능

- [ ] 첫 클릭이 `ruins.01`을 발견한다.
- [ ] `recordPower`와 `scribe` 구매가 동작한다.
- [ ] `archiveRoom`은 offline cap만 증가시킨다.
- [ ] active/offline 생산 단위가 초 단위로 일치한다.
- [ ] `totalKnowledge` 850/2200/4050/6400/9250/12600/16450/20800/25650에서 pending chapter가 생성되고 버튼 확인 후 한 단계씩 전환된다.
- [ ] 자동 생산만으로 문서가 발견되지 않는다.
- [ ] 최근 로그 10개, 터치한 지식 5개, 조합된 기록이 정상이다.

### 저장

- [ ] 새로고침 후 상태 유지
- [ ] 8시간 cap 및 `archiveRoom` cap 증가
- [ ] `productionRemainder` 보존
- [ ] 미래 timestamp 경고
- [ ] 정상 Export/Import
- [ ] malformed/unknown/trigger violation Import 거부
- [ ] 거부된 Import 후 기존 save 불변
- [ ] Import와 pagehide에서 중복 생산 없음

### UI·접근성

- [ ] 320px에서 horizontal overflow 없음
- [ ] 767/768 breakpoint 모두 정상
- [ ] 기록하기 최소 56px
- [ ] 기타 controls 최소 44px
- [ ] Enter/Space native button 동작
- [ ] 긴 한글·영문·숫자 wrap
- [ ] hover 없이 핵심 기능 사용 가능
- [ ] safe-area와 mobile keyboard에서 Import/Export 접근 가능
- [ ] Fold cover portrait `360×800`에서 단일 column과 P0 순서 유지
- [ ] Fold cover landscape `800×360`에서 horizontal overflow 없음
- [ ] Fold unfolded portrait `673×841`, `884×1104`에서 1/2 column 전환 정상
- [ ] Fold unfolded landscape `841×673`, `1104×884`에서 action/archive 분리
- [ ] 접힘·펼침·회전 후 state·문서·native section 유지
- [ ] hinge emulation 가능 시 component·기록하기·목표가 hinge 영역을 가로지르지 않음

### Pages

- [ ] project subpath에서 CSS 로드
- [ ] ES Module 로드 및 MIME type 정상
- [ ] console error 없음
- [ ] 정적 요청 404 없음
- [ ] 새로고침 시 SPA 404 없음

## 7. Rollback 계획

배포 실패 시:

1. 새 deployment를 live로 승격하지 않음
2. 마지막 정상 Pages deployment ID와 commit을 확인
3. workflow의 이전 성공 artifact를 재배포하거나 정상 commit을 다시 deploy
4. 문제가 세이브 호환성이라면 코드 rollback과 별도로 사용자에게 Export 백업 사용을 안내
5. schema 변경은 실제 필요가 생길 때 별도 migration 설계 후 배포

MVP에서는 schemaVersion 1을 사용하므로 초기 배포에서 migration을 추가하지 않는다.

## 8. 운영 한계

- localStorage는 브라우저·기기별 저장이며 계정 동기화가 아니다.
- 시크릿 모드, 브라우저 데이터 삭제, 저장소 quota 문제로 세이브가 사라질 수 있다.
- 클라이언트 게임이므로 저장 데이터 위조 방지나 경쟁형 leaderboard를 제공하지 않는다.
- GitHub Pages 장애나 repository 접근 제한 시 게임을 사용할 수 없다.
- 서버 로그·사용자 분석·원격 복구는 MVP에 포함하지 않는다.

## 9. 승인 경계

이 문서는 배포 계획이며 실제 배포 승인이 아니다.

실행 전 필요한 별도 승인:

1. v2 설계 승인
2. first playable slice 구현 승인
3. 로컬 테스트 통과
4. Pages 배포 승인

현재 Pages는 `main` push → verify → artifact → deploy workflow로 운영된다. 마지막 확인 URL은 `https://pheanor-agent.github.io/last-library-clicker/`이다.
