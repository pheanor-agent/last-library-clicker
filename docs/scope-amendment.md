# Scope Amendment — Text/Button Concept

- Reason: 사용자가 그래픽 없이 텍스트와 버튼 위주로 구현 가능한 컨셉을 요청함.
- Previous candidate: Idea 1 「시간의 흔적을 키우는 정원」
- Decision: 그래픽 성장 연출 의존도가 높은 기존 후보는 구현 승인 대상에서 제외.
- New candidate: Idea 2 「마지막 도서관: 지식을 보존하라」
- Execution impact: 코드·커밋·배포 없음. 설계 재검토 후 새 승인 요청 필요.
- Preserved constraints: GitHub Pages 정적 실행, localStorage 세이브, 오프라인 진행, Export/Import, 서버 동기화 deferred.
- Additional design request: novel-writing system principles are used as a narrative layer only (world rules, factions, character arcs, staged reveals, tone); no standalone novel manuscript is produced and no novel execution gate is activated.
- Additional narrative delivery scope: story is delivered through diegetic UI, upgrade semantics, deterministic document anomalies, automation/offline logs, delayed reveals, and text manifest metadata. Player-choice branching remains deferred.
- Additional accessibility scope: first-run premise is explicit and intuitive, while terminology, contradiction density, and information indirection increase gradually. MVP uses a curiosity ramp rather than immediate lore exposition.
- Detailed design scope: player journey, text-first screen contract, UI behavior, content pacing, narrative event state machine, and AC1~AC10 handoff criteria are design-only until approval.
- Responsive design scope: v2의 2단계 layout(`<768px`/`>=768px`), native button input, 320px overflow 방지, 44px/56px hit area, text wrapping, safe-area, keyboard 기본 접근성, 767/768 경계 및 V6 viewport 검증은 구현 승인 전 설계-only다.
- Tall/Foldable scope: v2는 별도 tall geometry subsystem 없이 콘텐츠 흐름을 사용하며, cover/unfolded portrait·landscape fixture, hinge-safe boundary, orientation 후 state 보존은 구현 승인 후 V6에서 검증한다.
- Refactored v2 promotion: MVP complexity was reduced to native button input, schemaVersion 1 save, fail-closed Import, two responsive layout modes, six verification scenarios, manual-only document discovery, and archiveRoom offline-cap assistance. `design-refactored-v2.md` received final independent review `PASS (design approval readiness)` and is promoted to `design.md`; implementation remains approval-gated.
