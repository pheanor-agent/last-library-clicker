# JOB-3112 — 마지막 도서관: 지식을 보존하라
> 설계 전체 내용 및 배경 자료 통합본
> 상태: 설계 문서 통합 완료 / 독립 최종 review receipt는 위임 인프라 오류로 미확정 / 구현·커밋·배포 미실행

## 목차
1. 요청 및 요구사항
2. 조사 결과
3. 전체 설계
4. 범위 변경 및 추가 설계
5. Manifest 원본
6. 최신 Review 기록


---

# 요청 및 요구사항

# JOB-3112: GitHub Pages 기반 클리커 게임을 아이디어 단계부터 승인 기반으로 구현

## 요청 (원문)
> 아이디어부터 하나씩 제안하면서 구현해가는 작업을 프로젝트 기반으로 프로세스대로 진행하고 승인요청 해

## 목표 (Goal)
아이디어를 한 단계씩 제안하고 사용자의 승인 후 다음 단계로 진행하며, GitHub Pages에서 실제 플레이 가능한 클리커 게임 MVP를 설계·구현·검증한다. 브라우저 기반 장기 세이브(localStorage + export/import)와 오프라인 진행을 MVP에 포함하되, 서버 기반 계정 동기화는 후속 범위로 분리한다.

goal_review: required
domain: D1
content: false

## 요구사항
| ID | 요구사항 | 우선순위 | 상태 |
|---|---|---|---|
| R1 | 클리커 게임의 차별화된 핵심 아이디어를 단계적으로 제안하고 각 단계마다 승인받는다. | P0 | 정의 |
| R2 | GitHub Pages 정적 호스팅에서 실행 가능한 게임 구조로 설계한다. | P0 | 정의 |
| R3 | 클릭→재화→업그레이드→자동화→메타 진행의 코어 루프를 구현한다. | P0 | 정의 |
| R4 | localStorage 자동 저장, 오프라인 진행, Export/Import 세이브를 제공한다. | P1 | 정의 |
| R5 | 아이디어·설계·구현·검증을 프로젝트와 JOB 산출물로 추적한다. | P0 | 정의 |
| R6 | 서버 기반 장기 메모리/계정 동기화는 MVP 이후 범위로 명시한다. | P1 | 정의 |

## 범위
- 포함: 아이디어 제안, 시장/장르 근거 정리, 게임 설계, 승인 게이트, 정적 웹 구현, 로컬 장기 세이브, 오프라인 진행, 브라우저 검증, GitHub Pages 배포 설계 및 실행(승인 범위 내).
- 제외: 사용자 승인 전 코드 작성·커밋·배포, 초기 MVP의 서버 계정·클라우드 동기화·리더보드·실시간 멀티플레이.

## 진행 원칙
- 한 번에 하나의 핵심 아이디어만 제안한다.
- 설계 검토와 사용자 승인 전에는 실행/코드 변경을 하지 않는다.
- 승인 범위를 벗어나는 기능은 별도 제안과 재승인 대상으로 둔다.
---
## 지식 탐색 결과 (자동)
*키워드: `GitHub
Pages
클리커
게임을
아이디어
단계부터
기반으로`*

### 1. FTS5 세션 검색 (과거 유사 JOB)
```
{"content": "14|## [hit]GitHub[/hit] Repos\n15|- [[[hit]github[/hit]/aicrawl.md]] - aicrawl (AI 대화 내역 로컬 SQLite 아카이브, Go)\n16|- [[[hit]github[/hit]/AT
## ENTITIES
- superpowers | TDD 워크플로우와 스킬 라이브러리를 제공하는 [hit]GitHub[/hit] 프로젝트 | [hit]GitHub[/hit]
- skills | 스킬 구조와 문서 생성 기능을 갖춘 [hit]GitHub[/hit] 프로젝트
{"output": "# Reference Index (L2 - 원본 소스)\n\n## Agent Patterns\n- [[agent-patterns/anthropic-tools.md]] - anthropic-tools\n\n## [hit]GitHub[/hit] Rep
...13, "files": ["/home/pheanor/.hermes/knowledge/references/[hit]github[/hit]/officecli.md", "/home/pheanor/.hermes/knowledge/references/[hit]github[
...[hit]github[/hit]/forrestchang-andrej-karpathy-skills.md]] - forrestchang-andrej-karpathy-skills\n27|- [[[hit]github[/hit]/garrytan-gstack.md]] - g
```

### 2. Wiki / Knowledge 통합 검색
```
17:## GitHub Repos
63:- [[civitai/orbitsheets.md]] - OrbitSheets (Civitai 2861120 + GitHub, character/location reference-sheet pattern, conditional H3 integration, JOB-3066)
21:- [[github/ATLAS.md]] - ATLAS
23:- [[github/HKUDS-ClawTeam.md]] - HKUDS-ClawTeam
24:- [[github/Q00-ouroboros.md]] - Q00-ouroboros
252:- [[github/aaabench.md]] - AAABench (MIT, Unreal Engine 5.8 + MCP 기반 장기 게임 제작 harness, 조건부 활용)
25:- [[github/ai-book-writer.md]] - ai-book-writer
26:- [[github/ai-novel-generator-yangqi.md]] - ai-novel-generator-yangqi
27:- [[github/ai-novel-writing-assistant.md]] - ai-novel-writing-assistant
28:- [[github/ai-writer-blinkdl.md]] - ai-writer-blinkdl
20:- [[github/aicrawl.md]] - aicrawl (AI 대화 내역 로컬 SQLite 아카이브, Go)
29:- [[github/anthropics-skills.md]] - anthropics-skills
30:- [[github/arscontexta.md]] - arscontexta
22:- [[github/browser-harness.md]] - browser-harness (Chrome CDP 브라우저 자동화, LLM Agent self-healing, ⭐15.6k, MIT, Alpha)
31:- [[github/codegraph.md]] - codegraph
```

### 3. Wiki Pages — 관련 페이지

**`Q00-ouroboros`**: (head 15줄)
```
# Q00-ouroboros.md

> **출처**: https://github.com/Q00/ouroboros
> **원작성일**: 미상
> **수집일**: 2026-03-25
> **카테고리**: github
> **요약**: 명세 우선 AI 개발 도구 Ouroboros - 소크라테스 싸 질문과 존재론적 분석을 통한 AI 코딩

## 핵심 내용
Claude Code 플러그인으로, AI가 코드를 작성하기 전에 명세를 검증하는 시스템이다. 소크라테스 싸 질문과 존재론적 분석을 통해 숨겨진 가정을 노출한다. "Stop prompting. Start specifying." 철학을 기반으로 함.

## 상세 내용

# Ouroboros - Specification-First AI Development

```

**`addyosmani-good-spec`**: (head 15줄)
```
# addyosmani-good-spec.md

> **출처**: https://addyosmani.com/blog/good-spec/
> **원작성일**: 미상
> **수집일**: 2026-03-25
> **카테고리**: skills
> **요약**: AI 에이전트를 위한 좋은 명세서 작성 가이드 - 5가지 원칙과 PRD 구조

## 핵심 내용
AI 에이전트에 명확한 명세서를 제공하는 방법. 상위 비전으로 시작하고 AI가 상세 내용을 작성하게 하며, PRD/SRS처럼 구조화된 문서로 작성. 명령어, 테스트, 프로젝트 구조, 코드 스타일, Git 워크플로우, 경계 6가지 핵심 영역 포함.

## 상세 내용

> **출처**: https://addyosmani.com/blog/good-spec/
> **수집일**: 2026-03-25
```

**`agent-2026-05`**: (head 15줄)
```
---
type: synthesis
topic: agent
period: 2026-05
sessions: 126
priority: P2
domain: agent
tags: [synthesis, agent, 2026-05]
---

# 2026년 5월 agent 주제 종합

## 개요

- 관련 세션: 126개
```

**`agent-architecture`**: (head 15줄)
```
---
topic: 에이전트 아키텍처
sources:
  lessons: [agent-operations]
  jobs: [JOB-370, JOB-420, JOB-828, JOB-831, JOB-832]
created: 2026-04-07
updated: 2026-05-18
tags: [에이전트, 아키텍처]
---
# 에이전트 아키텍처

## 핵심 개념
에이전트 설계, 아키텍처 패턴, 멀티 에이전트 시스템, ACP 하네스 등 에이전트 전반의 설계 원칙과 실제 사례.

## 관련 교훈
```

**`agent-reach`**: (head 15줄)
```
# Agent-Reach: AI Agent 인터넷 접근 도구

> **출처**: https://github.com/Panniantong/Agent-Reach
> **추가일**: 2026-04-07
> **Star**: 1.2K+

---

## 개요

Agent-Reach는 AI Agent에게 인터넷 접근 능력을 부여하는 도구 모음입니다. Twitter, Reddit, YouTube, GitHub, Bilibili, XiaoHongShu 등 다양한 플랫폼에서 데이터를 읽고 검색할 수 있게 해줍니다.

**핵심 가치**: "각 플랫폼의 진입 장벽(API 비용, 로그인, 차단)을 한 번에 해결"

---
```

### 4. 관련 교훈 (Lessons Learned)
```
149:### JOB-1502: 지식 시스템 세미나 자료 정리 및 GitHub Pages 배포
150:- GitHub Pages API는 X-GitHub-Api-Version 헤더 필수
151:- gh-pages 브랜치 orphan 생성 시 파일 백업 필수
153:### JOB-1502: 지식 시스템 세미나 자료 정리 및 GitHub Pages 배포
366:### JOB-1542: Hermes 전체 구조 문서화 및 GitHub 리포/페이지 구성 (재설계)
```

### 5. 시스템 상태 (자동 스캔)
- **모델**: DeepSeek-V4-Flash (custom:airouter)
- **커스텀 스킬**: 22개
- **Cron 활성 작업**: 32개
- **GPU 메모리**: [N/A]MiB 사용 중



---

# 조사 결과

# Investigation Report — JOB-3112

## Current State
- 프로젝트 메타데이터: `~/.hermes/knowledge/projects/clicker-game/project.yaml` 생성됨.
- 코드 경로: `~/.hermes/code/clicker-game/` 초기 디렉토리만 존재하며 게임 코드는 아직 없음.
- 배포 대상: GitHub Pages 정적 사이트. 서버 런타임 없이 HTML/CSS/JavaScript로 실행 가능.
- 장르 근거: incremental/clicker 게임은 단순 입력으로 재화를 얻고, 업그레이드·자동화·오프라인 진행·prestige로 확장하는 구조가 일반적이다.

## Findings
1. GitHub Pages는 클라이언트 실행 모델이므로 코어 게임 루프와 브라우저 세이브는 적합하다.
2. “장기 메모리”는 MVP에서 서버 메모리로 해석하면 범위와 운영비가 커진다. 우선 브라우저 영속 저장(localStorage), 오프라인 경과시간 계산, Export/Import 세이브를 결합하는 것이 적절하다.
3. 계정 간 동기화·리더보드·서버 검증은 정적 사이트만으로 제공할 수 없으며 별도 backend가 필요하다. MVP에서 제외하고 후속 아이디어로 보류한다.
4. 클리커 장르의 차별화는 클릭 자체보다 “무엇을 생산하고, 어떤 선택으로 자동화하며, 리셋 후 무엇이 영구적으로 남는가”에 둬야 한다.

## Risks
- localStorage는 브라우저 프로필·기기 단위이며 데이터 삭제/시크릿 모드에서 소실될 수 있다.
- 클라이언트 게임은 사용자가 저장 데이터를 조작할 수 있으므로 경쟁형 랭킹에는 부적합하다.
- 자동화와 지수 성장만 구현하면 기존 클리커와 차별성이 약하다. 테마와 선택 구조를 먼저 확정해야 한다.

## Recommendations
- 첫 아이디어는 서버 없는 MVP에 맞춰 “플레이어가 단순히 돈을 버는 것이 아니라, 시간이 흐를수록 변화하는 대상을 관리한다”는 방향으로 제안한다.
- 구현 순서는 `아이디어 승인 → 코어 루프 설계 승인 → 세이브 계약 설계 승인 → 최소 구현 → 브라우저 검증`으로 고정한다.
- 각 단계의 승인 범위를 넘는 기능은 구현하지 않는다.

## Evidence
- Machinations, “How to design idle games”: 낮은 진입장벽의 코어 루프, 경제 설계, 생산량 카운터, 메타 루프, active/idle mode의 결합을 설명.
- Wikipedia, “Incremental game”: 자동화, 급격한 비용/보상 증가, 업적, prestige, 오프라인 진행을 장르의 대표 메커니즘으로 정리.
- 조사 시점: 2026-08-19. 외부 출처의 장르 설명은 설계 근거이며, 아직 로컬 구현 검증 결과는 아님.


---

# 전체 설계

# Design Proposal — JOB-3112

## Goal feasibility
| G-ID | User outcome | Design mapping | Feasibility | Dependencies | Evidence | Verification |
|---|---|---|---|---|---|---|
| G1 | 아이디어를 하나씩 승인하며 게임을 만든다 | 아이디어 1개 단위로 설계→검토→사용자 승인→구현 | achievable | 사용자 승인 | request.md 진행 원칙 | 승인 전 코드 변경 0건, 승인 기록 존재 |
| G2 | GitHub Pages에서 플레이한다 | 정적 HTML/CSS/JS + 브라우저 저장 | achievable | GitHub 저장소/Pages 설정 | investigation.md | 배포 URL에서 코어 루프 실행 |
| G3 | 장기 진행을 유지한다 | localStorage + 오프라인 진행 + Export/Import | conditional | 브라우저 저장소 | investigation.md | 새로고침·재방문·세이브 복원 테스트 |
| G4 | 기기 간/계정 간 동기화 | MVP 제외, 후속 backend 설계로 분리 | out_of_scope | 별도 인증/DB/backend | investigation.md | 설계 범위에서 명시적으로 제외 |

## Scope amendment — 텍스트·버튼 중심 컨셉으로 변경

- 기존 Idea 1의 정원 컨셉은 성장 상태를 시각 그래픽으로 보여주는 비중이 높아, 사용자가 요청한 텍스트·버튼 중심 MVP와 적합도가 낮다.
- 따라서 기존 Idea 1을 구현 승인 대상에서 제외하고, 아래 Idea 2를 새 승인 후보로 검토한다.
- 이번 변경은 코드 실행이 아닌 설계 범위 수정이다. 승인 전 구현·커밋·배포 금지는 유지한다.

## Idea 2 — “마지막 도서관: 지식을 보존하라”

### One-line pitch
사라지는 세계의 지식 조각을 버튼으로 기록하고, 필경사·보존실을 운영해 마지막 도서관의 기록량을 끝없이 늘리는 텍스트 기반 클리커 게임.

### Why this fits a text/button MVP
- 핵심 보상이 이미지가 아니라 **새로 발견한 기록 문장, 사건 로그, 시대명, 도서관 상태 메시지**다.
- 버튼과 텍스트만으로도 “기록하기”, “필경사 고용”, “다음 시대 열기”의 선택을 명확히 전달할 수 있다.
- 오프라인 진행은 필경사가 계속 필사했다는 서술로 자연스럽게 표현된다.
- 그래픽 자산 없이도 타이포그래피, 색상, 로그, 숫자 변화만으로 완성도 있는 프로토타입을 만들 수 있다.

### Proposed core loop
```
기록하기 버튼 → 지식 조각 획득 → 필경사/보존실 구매
→ 초당 기록량 증가 → 새로운 시대·문서 유형 해금 → 더 효율적인 보존 선택
```

### Text-first interaction model
| UI 영역 | 역할 |
|---|---|
| 기록 헤더 | 현재 시대, 수집한 문서 수, 초당 기록량 표시 |
| Primary action | `기록하기` 버튼. 클릭마다 지식 조각과 짧은 기록 문장 생성 |
| Upgrade list | `필경사 고용`, `색인표 개선`, `보존실 확장` 버튼 |
| Event log | 최근 발견한 문장, 자동화 사건, 마일스톤 기록 |
| Milestone panel | `첫 문서`, `백 권의 기록`, `잊힌 시대 복원` 등 해금 상태 |
| Save panel | 저장 시각, 오프라인 보상, Export/Import 버튼 |

### First playable slice (승인 후 구현할 최소 범위)
- 단일 자원: `지식 조각`
- 수동 행동: `기록하기` 버튼
- 자동화 2종: 필경사, 보존실
- 업그레이드 3종: 기록 효율, 필경사 수, 보존실 확장(오프라인 상한)
- 텍스트 해금 3단계: 폐허의 기록 → 생존자 문서 → 잊힌 시대의 연대기
- 이벤트 로그: 최근 10개 기록을 텍스트로 표시
- 저장: Save contract(schemaVersion 2) 적용. schemaVersion 1은 migration으로 승격한다.

### Upgrade contract
| ID | 기본 비용 | 효과 | 저장 필드 | 해금 조건 |
|---|---:|---|---|---|
| recordPower | 10 | 수동 기록량 +1/레벨 | `upgrades.recordPower` | 시작부터 |
| scribe | 25 | 자동 기록 +1/초/레벨 | `upgrades.scribe` | `ruins` 해금 |
| archiveRoom | 100 | 오프라인 상한 +2시간/레벨 | `upgrades.archiveRoom` | `survivors` 해금 |
- 구매 비용은 `floor(baseCost * 1.15^level)`로 계산한다.
- 구매 불가(자원 부족·미해금·상한 초과)는 상태를 변경하지 않고 안내 문구만 기록한다.

### Milestone and text collection contract
| ID | deterministic trigger | one-time unlock payload |
|---|---|---|
| ruins | 시작 시 자동 활성화 | 폐허 문서 풀 3개, `scribe` 구매 활성화 |
| survivors | 누적 `totalKnowledge >= 100` | 생존자 문서 풀 3개, `archiveRoom` 구매 활성화 |
| chronicle | 누적 `totalKnowledge >= 1000` | 연대기 문서 풀 3개, 기록 로그 접두사 해금 |
- 각 milestone은 false→true로 한 번만 전이한다. 이미 true이면 보상·로그를 중복 지급하지 않는다.
- `기록하기`는 현재 해금된 문서 풀에서 다음 미발견 텍스트 ID를 우선 선택한다. 모두 발견한 뒤에는 순환 표시하되 중복 발견은 자원만 지급하고 수집 수는 늘리지 않는다.
- 텍스트 수집은 영속 상태로 보존한다: `discoveredTextIds`에 ID를 저장하고 Export/Import에도 포함한다. 이벤트 로그 최근 10개는 파생 UI 상태이며 세이브하지 않는다.

### Deliberately deferred
- 이미지·일러스트·Canvas 애니메이션
- prestige/리셋
- 다중 자원·분기형 스토리
- 로그인·클라우드 동기화·리더보드

### Core differentiation
일반 클리커가 숫자와 그래픽 성장에 집중한다면, 이 컨셉은 클릭 보상 자체가 **새로운 텍스트 기록을 수집하는 행위**다. 따라서 콘텐츠 확장은 이미지 추가가 아니라 문서 조각·사건 로그·시대 해금 데이터 추가로 가능하다.

## Narrative layer — 소설 시스템 적용안

### Story premise
대륙 전체에서 과거의 기록이 물리적으로 지워지는 현상인 **백지화**가 진행된다. 마지막 도서관의 사서인 플레이어는 남은 기록을 필사하고 색인해, 무엇이 사라졌는지와 누가 백지화를 시작했는지를 복원해야 한다.

### World rules
1. 기록은 단순한 정보가 아니라 세계를 붙잡는 **고정점**이다. 문서가 완전히 사라지면 해당 사건은 사람들의 기억에서도 지워진다.
2. 기록할수록 지식 조각이 생긴다. MVP에서는 해금된 문서 풀을 정해진 순서로 보존하며, 무엇을 먼저 남길지 선택해 역사가 갈라지는 분기 시스템은 후속 범위다.
3. 백지화는 자연재해가 아니라 오래된 보존 장치의 작동 결과다. 장치의 목적은 파괴가 아니라 “단 하나의 공식 역사”를 남기는 것이었다.
4. 플레이어가 수집한 문서는 서로 모순될 수 있다. 모순은 오류가 아니라 서로 다른 생존자의 관점이 남은 흔적이다.

### Factions
| 세력 | 표면 목표 | 숨은 이해관계 | 텍스트 표현 |
|---|---|---|---|
| 마지막 도서관 | 가능한 많은 기록 보존 | 무엇을 남길지 결정해야 함 | 사서의 작업일지, 보존 규칙 |
| 회색 필경사단 | 효율적인 자동 필사 | 기록을 늘리되 의미는 해석하지 않음 | 건조한 작업 보고서, 숫자 중심 로그 |
| 무명 증언자들 | 지워진 사람들의 이름 회복 | 공식 역사에 편입되지 않은 기억 보존 | 짧고 감정적인 편지, 구술 기록 |
| 백지화 관리국 | 혼란 방지와 역사 통제 | 최초의 백지화 명령을 은폐 | 정제된 공문, 삭제 흔적이 있는 문서 |

### Key characters
| 인물 | 역할 | 감정선 | 게임 내 등장 방식 |
|---|---|---|---|
| 이안 — 마지막 사서 | 플레이어의 기록 주체 | 효율을 중시하는 관리자 → 삭제된 이름 하나도 포기하지 않는 증언자 | 시대 전환 로그, 선택형 기록 우선순위 |
| 마라 — 회색 필경사 | 첫 자동화 동료 | 명령을 복사함 → 복사할 수 없는 진실을 구분함 | 자동 생산 해금 문장, 작업 보고서 |
| ‘7번 서가’ | 인물이자 도서관의 기억 장치 | 침묵하는 보관함 → 스스로 누락된 기록을 지적함 | 마일스톤 알림, 숨은 문장 |
| 관리국의 발신자 | 대립축 | 적대자로 보임 → 백지화의 최초 피해자였음이 드러남 | 검열된 공문, 후반 반전 문서 |

### Three-act background progression
| 단계 | 플레이어가 믿는 것 | 실제로 드러나는 것 | 해금 텍스트 |
|---|---|---|---|
| 폐허의 기록 | 세계가 자연스럽게 망하고 있다 | 특정 이름과 날짜만 반복적으로 지워짐 | 생존 기록, 작업일지, 첫 삭제 목록 |
| 생존자 문서 | 관리국이 범인이다 | 관리국은 오래된 장치의 명령을 수행할 뿐임 | 검열 공문, 무명 증언, 필경사 보고 |
| 잊힌 시대의 연대기 | 장치를 끄면 모든 것이 해결된다 | 장치는 과거의 대량 학살 기록이 다시 왜곡되지 않도록 만든 봉인임 | 최초 명령서, 7번 서가의 고백, 미완성 결말 |

### Narrative mechanics mapped to the clicker loop
- **수동 클릭:** 이안이 아직 분류되지 않은 기록을 직접 판독한다. 클릭 결과는 자원 증가와 문서 한 줄을 함께 만든다.
- **필경사 자동화:** 마라는 문장을 복사하지만, 일정 마일스톤 이후 “복사 불가” 문장을 발견해 새 텍스트 풀을 연다.
- **보존실 확장:** 더 많은 지식을 보관하는 기능인 동시에, 과거 문서의 모순을 함께 보존할 수 있게 한다.
- **마일스톤:** 숫자 임계치 도달이 배경의 새 국면을 여는 사건으로 처리된다. MVP의 문서 수집 순서는 deterministic하며, 선택형 역사 분기는 후속 아이디어로 보류한다.
- **Export/Import:** 플레이어의 도서관 기록을 하나의 ‘보존 목록’으로 내보내고 복원한다. 파일 자체에 세계관 문구를 섞지 않고, 게임 save payload와 UI 안내로 분리한다.

### Foreshadowing and reveal rules
- 각 시대 문서 풀 3개 중 1개는 다음 시대의 인물·세력·사건을 암시한다.
- 같은 사건을 서로 다른 세력이 기록한 문서를 최소 2개 제공해 정보 비대칭을 만든다.
- 반전은 “관리국이 백지화를 만들었다”에서 “관리국도 봉인의 일부였다”로 전환한다.
- 결말은 MVP에서 확정하지 않는다. `chronicle` 해금은 진실의 구조를 공개하는 지점이며, 실제 장치 선택과 결말은 후속 아이디어로 보류한다.

### Narrative content manifest contract
각 텍스트 항목은 아래 필드를 갖는 정적 manifest로 관리한다. `discoveredTextIds`에는 `id`만 저장하고, 나머지는 manifest에서 재구성한다.

| ID | stage | faction | character | documentType | eventKey | foreshadowTarget | trigger | status |
|---|---|---|---|---|---|---|---|---|
| `ruins.01` | ruins | library | ian | worklog | erasure-pattern | `survivors.01` | 시작 | mvp |
| `ruins.02` | ruins | scribes | mara | report | copy-order | `survivors.02` | `scribe.level >= 1` | mvp |
| `ruins.03` | ruins | witnesses | unnamed-witness | letter | paired-account | `survivors.03` | `ruins.02` 발견 후 | mvp |
| `survivors.01` | survivors | administration | admin-sender | memo | official-cause | `chronicle.01` | `totalKnowledge >= 100` | mvp |
| `survivors.02` | survivors | scribes | mara | report | uncopiable-line | `chronicle.02` | `survivors` 해금 | mvp |
| `survivors.03` | survivors | witnesses | unnamed-witness | testimony | paired-account | `chronicle.03` | `survivors` 해금 | mvp |
| `chronicle.01` | chronicle | administration | admin-sender | order | first-command | `chronicle.02` | `totalKnowledge >= 1000` | mvp |
| `chronicle.02` | chronicle | library | shelf-7 | confession | missing-shelf | `chronicle.03` | `chronicle.01` 발견 후 | mvp |
| `chronicle.03` | chronicle | library | ian | unfinished-index | sealed-truth | null | `chronicle.02` 발견 후 | mvp |

- 현재 해금 stage의 manifest 항목을 ID 오름차순으로 하나씩 반환한다. 미해금 stage의 ID는 절대 반환하지 않는다.
- stage 내부에서도 각 항목의 trigger를 만족한 뒤에만 다음 ID를 반환한다. 따라서 `ruins.02`는 scribe 최초 구매 이후, `ruins.03`은 `ruins.02` 발견 이후에만 노출된다.
- `foreshadowTarget`은 다음 stage 또는 같은 stage의 후속 항목을 가리키며, `null`은 MVP manifest의 마지막 문서에서만 허용한다. validator는 null이 아닌 참조 대상의 존재를 확인한다.
- 같은 `eventKey`를 가진 문서는 최소 2개일 때만 “교차 증언”으로 표시한다. MVP에서는 `paired-account`를 해당 규칙의 deterministic fixture로 사용한다.
- `mara`는 `survivors.02`에서 “복사 불가 문장”을 처음 노출하고, `shelf-7`은 `chronicle.02`에서 처음 발화한다. 관리국 발신자는 `survivors.01`에서 등장하고 `chronicle.01`에서 최초 명령을 공개한다.
- 장치 선택·최종 결말 전용 ID(`device-choice.*`, `ending.*`)는 manifest에 등록하지 않으며 후속 아이디어에서 별도 추가한다.

### Tone and presentation
- 기본 톤: 조용한 기록 노동 → 불안한 누락 발견 → 윤리적 선택의 압박.
- 문체: 사서 작업일지는 절제된 문장, 증언은 호흡이 불규칙한 짧은 문장, 관리국 공문은 정형화된 문장으로 구분한다.
- 그래픽 대신 문서 유형별 텍스트 레이블, 발신자, 날짜, 삭제 표시(`[말소됨]`)를 사용한다.

## Narrative delivery strategy — 게임 구성 요소를 통한 전달

### 핵심 원칙
스토리를 별도의 긴 설명창으로 전달하지 않는다. 플레이어가 **기록하고, 자동화하고, 저장하고, 해금하는 과정에서 이상 징후를 발견**하도록 만든다.

```text
행동의 의미 변화
기록량 증가 → 보존 노동
업그레이드 구매 → 무엇을 보존할 수 있는가의 범위 확장
자동화 → 해석 없는 복사의 위험
오프라인 보상 → 플레이어가 없는 동안에도 계속되는 역사
문서 해금 → 세계의 진실에 대한 증거 수집
```

### 1. Diegetic UI — 인터페이스 자체를 세계관으로 만들기
| 일반 UI 요소 | 게임 내 의미 | 전달되는 서사 |
|---|---|---|
| 지식 조각 | 아직 분류되지 않은 기억의 잔여량 | 세계가 계속 지워지고 있음 |
| 초당 기록량 | 도서관이 초당 고정하는 기억의 수 | 효율과 의미 보존 사이의 긴장 |
| `기록하기` 버튼 | 사서가 직접 문장을 판독하는 행위 | 플레이어가 역사의 편집자가 됨 |
| 업그레이드 비용 | 보존에 필요한 노동과 공간 | 기록에는 항상 자원이 듦 |
| 오프라인 보상 | 부재 중 필경사가 수행한 작업 | 플레이어가 없어도 역사는 진행됨 |
| 저장 시각 | 마지막으로 봉인된 기록 시점 | 세이브가 도서관의 보존 봉인처럼 기능 |

### 2. 버튼 이름과 구매 결과의 서사화
업그레이드는 단순한 수치 증가로 표시하지 않는다.

- `기록 효율 +1` → “이안이 삭제 직전의 문장을 한 줄 더 읽어낸다.”
- `필경사 고용` → “마라가 지워지는 문장을 복사하기 시작한다.”
- `보존실 확장` → “서로 모순되는 증언을 폐기하지 않고 함께 보관할 수 있다.”

구매 후에는 수치 변화와 함께 짧은 상태 문장을 남긴다. 긴 설명을 강제하지 않고, 반복 플레이 중 자연스럽게 누적되도록 한다.

### 3. 이상 징후를 이용한 흥미 유발
초반에는 정상적인 방치형 게임처럼 보이게 하고, 반복 속에 작은 불일치를 배치한다.

- 문서 번호가 `ruins.01 → ruins.02 → ruins.04`처럼 한 번 건너뜀
- 같은 날짜의 문서가 서로 다른 사건을 기록함
- 관리국 공문에서 발신자 이름만 `[말소됨]`으로 표시됨
- 마라의 작업량은 증가하지만 특정 문장만 계속 복사하지 못함
- 오프라인 복귀 시 보상이 평소보다 적고 “일부 기록은 봉인되지 않았습니다”라는 로그가 남음
- `chronicle` 해금 직전, 7번 서가가 플레이어가 누르지 않은 것처럼 보이는 경고 문장을 표시

이상 징후는 랜덤이 아니라 manifest의 `eventKey`, `foreshadowTarget`, `trigger`로 결정론적으로 배치한다.

### 4. 정보의 지연 공개
같은 사실을 한 번에 설명하지 않고 세 가지 층으로 나눈다.

1. **표면 단서:** 문서 번호 누락, 삭제 표시, 이상한 작업 보고
2. **관계 단서:** 서로 다른 세력이 같은 사건을 다르게 기록
3. **구조 단서:** 백지화가 파괴 현상이 아니라 보존 장치였다는 사실

플레이어는 먼저 “무언가 잘못되었다”를 느끼고, 이후 “누가 거짓말하는가”를 추적하며, 마지막에 “거짓말처럼 보였던 이유”를 이해한다.

### 5. 자동화의 감정적 의미
자동화는 편의 기능이면서 서사적 질문을 만든다.

- 필경사 수가 늘수록 기록량은 증가한다.
- 동시에 자동화는 문장의 의미를 읽지 않고 복사한다.
- `scribe` 레벨이 올라갈수록 작업 로그가 짧아지고 기계적으로 변한다.
- `survivors.02`에서 처음으로 마라가 자동 복사를 멈추며, “복사할 수 없는 문장”을 남긴다.

이렇게 플레이어는 자동화 효율을 올리는 행동을 통해 자동화의 한계도 체험한다.

### 6. 오프라인 진행을 서사 이벤트로 활용
복귀 보상은 단순히 “지식 +N”으로 끝내지 않는다.

- 정상 복귀: “필경사들이 밤새 12개의 문서를 봉인했습니다.”
- cap 도달: “보존실이 가득 차 이후 기록은 임시 봉인되었습니다.”
- 시계 이상: “봉인 시각이 현재보다 늦습니다. 도서관은 시간을 신뢰하지 않습니다.”
- 손상 세이브 복구: “일부 서가의 목록이 손상되었습니다. 남아 있는 문서만 복원했습니다.”

기술적 예외도 세계관의 언어로 표현하되, 실제 오류 원인과 복구 안내는 별도 UI에서 명확히 제공한다.

### 7. 플레이어의 몰입을 유지하는 템포
| 구간 | 플레이 경험 | 스토리 전달 밀도 |
|---|---|---|
| 첫 1분 | 버튼·숫자·첫 문서 발견 | 낮음, 규칙 학습 중심 |
| 첫 5분 | 필경사 구매와 첫 이상 문서 | 작은 불일치 1~2개 |
| 첫 복귀 | 오프라인 보상과 작업 로그 | 세계가 플레이어 없이 움직인다는 감각 |
| 100 지식 | 생존자 문서와 마라의 보고 | 중간, 범인 가설 형성 |
| 1000 지식 | 연대기와 7번 서가의 고백 | 높음, 진실 구조 공개 |

### MVP에서 실제로 전달할 범위
- 플레이어가 직접 선택해 분기하는 구조는 구현하지 않는다.
- 대신 `기록 순서`, `문서 간 모순`, `자동화 로그`, `오프라인 복귀`, `누락된 번호`를 통해 해석과 추리를 유도한다.
- MVP의 목표는 결말 제공이 아니라 **“이 도서관은 무엇을 숨기고 있는가?”라는 질문을 플레이어가 스스로 갖게 만드는 것**이다.
- 최종 장치 선택, 역사 분기, 결말은 후속 아이디어로 분리한다.

## Narrative accessibility and curiosity ramp

### 첫 진입 원칙
초반에는 `백지화`, `고정점`, `관리국` 같은 고유명사를 설명하지 않는다. 플레이어가 즉시 이해할 수 있는 한 문장과 행동 하나만 제공한다.

> **“오늘도 책 한 권이 사라졌습니다. 사라지기 전에 기록하세요.”**

첫 화면은 `기록하기` 버튼, `사라진 책: 0권`, 첫 기록 문장 하나만 보여준다. 플레이어는 세계관을 공부하지 않고도 무엇을 해야 하는지 바로 이해한다.

### 호기심 계단
| 단계 | 플레이어가 이해하는 것 | 새로 생기는 질문 | 전달 방식 |
|---|---|---|---|
| 0. 생존 | 책이 사라지고 있어 기록해야 한다 | 왜 사라지는가? | 첫 문장·단일 버튼 |
| 1. 이상 | 번호와 날짜가 맞지 않는다 | 누가 기록을 지우는가? | 누락 번호·짧은 작업 로그 |
| 2. 의심 | 서로 다른 문서가 같은 사건을 다르게 말한다 | 누구의 기록이 진짜인가? | 교차 증언·세력 레이블 |
| 3. 탐색 | 관리국도 더 오래된 명령을 따르고 있다 | 백지화의 목적은 무엇인가? | 최초 명령서·7번 서가의 고백 |

### 난이도 상승 방식
- **초반 난이도:** 버튼을 누르고 자원을 모으는 것만으로 진행된다. 텍스트는 짧고 명확하다.
- **중반 난이도:** 문서 간 관계를 기억해야 한다. 같은 날짜·사건·인물의 기록이 서로 어긋난다.
- **후반 난이도:** 문서 하나가 직접 설명하지 않는 정보를 이전 문서와 대조해야 한다. 플레이어가 로그를 다시 읽을 이유가 생긴다.
- 난이도 상승은 숫자 인플레이션만으로 만들지 않고, **읽어야 하는 관계의 수와 정보의 간접성**으로 만든다.

### 관심 유지 장치
1. **첫 30초 보상:** 첫 클릭 직후 사라진 책의 제목과 한 문장을 공개한다.
2. **첫 5분 갈고리:** 필경사 구매 직후 문서 번호 하나가 누락된다.
3. **첫 복귀 갈고리:** 오프라인 보상에 정상 작업 보고와 함께 짧은 이상 로그를 섞는다.
4. **첫 마일스톤 갈고리:** `survivors` 해금 시 관리국 공문의 일부가 공개되지만 발신자만 말소되어 있다.
5. **후반 탐색 보상:** `chronicle` 문서는 새 자원보다 이전 문서의 의미를 뒤집는 정보를 제공한다.

### 이해 가능성 안전장치
- 한 번에 새로운 고유명사는 1개만 도입한다.
- 모든 문서에는 `발신자 / 날짜 / 문서 유형`을 표시한다.
- 문서 본문은 1~3문장으로 제한하고, 상세 기록은 다시 열어 읽을 수 있게 한다.
- 세계관 문구와 시스템 오류 문구를 분리한다.
- 플레이어가 잠시 이탈해도 현재 목표(`다음 시대 해금까지 N 지식`)를 항상 확인할 수 있게 한다.

### 후속 난이도 확장
MVP에서는 결정론적 수집과 문서 비교 경험까지만 제공한다. 이후 별도 승인으로 다음 기능을 추가할 수 있다.

- 문서 우선순위 선택
- 모순 문서 판정
- 누락된 사건 복원
- 세력별 기록 신뢰도 관리
- 선택에 따른 역사 분기와 결말

## Detailed MVP design

### Player journey
| 구간 | 예상 행동 | 시스템 변화 | 서사 변화 | 성공 기준 |
|---|---|---|---|---|
| 0~30초 | `기록하기` 3~5회 클릭 | knowledge 증가, `ruins.01` 발견 | “책이 사라진다” 이해 | 첫 행동을 안내 없이 수행 |
| 1~3분 | recordPower 구매 | 클릭당 생산량 증가 | 사서의 작업 문장 추가 | 첫 업그레이드 구매 이유가 명확 |
| 3~5분 | scribe 구매 | active production 시작 | 마라의 작업 보고 등장 | 자동화가 실제 숫자와 로그를 동시에 변화 |
| 5~10분 | 문서 로그 재열람 | discoveredTextIds 누적 | 번호 누락·날짜 불일치 발견 | 첫 질문 “누가 지우는가?” 유발 |
| 첫 이탈 후 | 재방문 | offline production 적용 | 필경사 야간 작업 로그 | 복귀 보상과 로그가 함께 표시 |
| totalKnowledge 100 | survivors 해금 | archiveRoom 구매 가능 | 관리국 공문·말소 발신자 등장 | 새 시대가 수치와 서사를 동시에 확장 |
| totalKnowledge 1000 | chronicle 해금 | 마지막 MVP 문서 풀 | 7번 서가·최초 명령 구조 공개 | 결말 없이도 다음 탐색 동기 생성 |

### Text-first screen contract
```text
[마지막 도서관]                         [저장됨 12초 전]
오늘의 목표: 생존자 문서까지 37 지식

지식 조각       63        초당 기록량       2
수집한 문서     4/9       현재 기록         폐허의 기록

[ 기록하기 ]
“이름이 지워진 자리에는 날짜만 남아 있었다.”

업그레이드
[ 기록 효율 +1 ]  비용 10   현재 레벨 2
[ 필경사 고용 ]   비용 25   현재 레벨 1
[ 보존실 확장 ]   잠김 — 생존자 문서 해금 필요

최근 기록
• 마라 / 작업 보고 / 방금 전
• 문서 번호 03 다음에 05가 보관됨

문서 보관함     저장/복원
```

### UI behavior rules
- 첫 화면의 primary action은 `기록하기` 하나로 제한한다. 첫 세션에 보조 메뉴를 자동으로 펼치지 않는다.
- 잠긴 기능은 숨기지 않고 `잠김 + 해금 조건`을 보여줘 다음 목표를 만든다.
- 숫자 변화와 서사 로그는 같은 이벤트에서 발생해야 한다. 숫자만 변하고 로그가 없는 구매는 허용하지 않는다.
- 로그는 최근 10개를 유지하며, 문서 수집·구매·마일스톤·오프라인 복귀·오류 복구를 서로 다른 message type으로 분류한다.
- 세계관 로그는 몰입용 보조 텍스트이고, 오류 메시지는 항상 별도 영역에서 원인·현재 세이브 보존 여부·복구 방법을 표시한다.

### Content pacing contract
| content type | 노출 시점 | 길이 | 목적 |
|---|---|---:|---|
| first record | 첫 클릭 | 1문장 | 생존 문제 제시 |
| worklog | `recordPower` 첫 구매 | 1~2문장 | 이안의 역할 정립 |
| scribe report | scribe 첫 구매 | 1~2문장 | 마라 소개 |
| anomaly log | `ruins.03` / `paired-account` 발견 | 1문장 | 첫 미스터리 |
| administration memo | survivors 해금 | 2~3문장 | 범인 가설 형성 |
| uncopiable line | `survivors.02` 발견 | 1~2문장 | 자동화의 한계와 마라의 변화 |
| shelf confession | `chronicle.02` 발견 | 2~3문장 | 7번 서가의 정체 암시 |
| unfinished index | `chronicle.03` 발견 | 2~3문장 | MVP 종료 질문 제시 |

### Narrative event state machine
```text
START
  → first_record_seen
  → record_power_unlocked
  → scribe_active
  → first_anomaly_seen
  → survivors_unlocked
  → uncopiable_line_seen
  → chronicle_unlocked
  → shelf_confession_seen
  → mvp_question_open
```
- 각 상태는 한 번만 전이하며 canonical source(`discoveredTextIds`, milestone, upgrade payload, `processedEventKeys`)로 재구성 가능해야 한다.
- 앱 재실행·Import 후에도 이미 본 이벤트는 중복으로 강제 표시하지 않는다.
- 상태가 누락되었지만 선행 문서 ID가 존재하면 manifest trigger를 재평가해 다음 상태를 복구한다.

### Event state derive contract
이벤트 상태는 별도 save 필드로 저장하지 않고, 다음 predicate를 순서대로 계산한다.

| state | derive predicate | 재실행 규칙 |
|---|---|---|
| `first_record_seen` | `discoveredTextIds`에 `ruins.01` 포함 | 이미 true면 로그 재생성 금지 |
| `record_power_unlocked` | `upgrades.recordPower >= 1` | `upgrade:recordPower:1`이 있으면 lore no-op, 없으면 원자적으로 추가 후 1회 표시 |
| `scribe_active` | `upgrades.scribe >= 1` | level 증가마다 생산량만 갱신 |
| `first_anomaly_seen` | `discoveredTextIds`에 `ruins.03` 포함 | `eventKey=paired-account` 1회만 표시 |
| `survivors_unlocked` | `milestones.survivors == true` | milestone transition에서만 로그 생성 |
| `uncopiable_line_seen` | `discoveredTextIds`에 `survivors.02` 포함 | `eventKey=uncopiable-line` 1회만 표시 |
| `chronicle_unlocked` | `milestones.chronicle == true` | milestone transition에서만 로그 생성 |
| `shelf_confession_seen` | `discoveredTextIds`에 `chronicle.02` 포함 | `eventKey=missing-shelf` 1회만 표시 |
| `mvp_question_open` | `discoveredTextIds`에 `chronicle.03` 포함 | 후속 분기 상태로 승격하지 않음 |

- Import 순서: schema migrate → save validation → milestone 재평가 → manifest trigger 재평가 → derived state 계산 → 필요한 one-time log만 복원한다.
- 충돌 처리: `discoveredTextIds`가 milestone보다 앞서 있으면 문서 evidence를 우선해 milestone을 true로 보정하고, 업그레이드가 trigger보다 앞서 있으면 trigger를 만족한 것으로 처리한다.
- derived state는 저장하지 않으므로 schemaVersion을 올리지 않고도 재구성할 수 있다.

### Detailed acceptance criteria for design-to-execution handoff
- AC1: 첫 화면만 보고 플레이어가 10초 안에 primary action을 식별할 수 있다.
- AC2: 첫 클릭 후 자원 수치와 첫 문장 로그가 동시에 변한다.
- AC3: 업그레이드 구매 후 수치·버튼 상태·관련 서사 로그가 함께 갱신된다.
- AC4: scribe 구매 후 active tick이 지식과 `totalKnowledge`를 같은 규칙으로 증가시킨다.
- AC5: 오프라인 복귀 시 보상 수치, 적용 cap, 서사 로그, 새 `lastSavedAtMs`가 일치한다.
- AC6: 문서 ID는 manifest 순서와 namespace 규칙을 따르며, 중복 발견은 수집 수를 늘리지 않는다.
- AC7: survivors/chronicle 해금은 `totalKnowledge` threshold와 저장 상태만으로 재현된다.
- AC8: 기술 오류는 세계관 문구만으로 대체하지 않고 별도 오류 메시지와 복구 결과를 표시한다.
- AC9: MVP에는 `device-choice.*`, `ending.*`, player-choice branching이 노출되지 않는다.
- AC10: 승인 전에는 AC 실행을 시작하지 않고 설계·리뷰 산출물만 갱신한다.

## Responsive design contract — PC·모바일·다양한 화면 비율

### Design principles
- 고정 캔버스나 고정 높이 레이아웃을 사용하지 않는다. 콘텐츠 높이는 문서·로그 길이에 따라 자연스럽게 늘어난다.
- 핵심 기능은 모든 화면에서 동일하다: `기록하기`, 지식 수치, 목표, 업그레이드, 최근 기록, 문서 보관함.
- 화면이 좁아질수록 정보를 삭제하지 않고 우선순위에 따라 재배치한다.
- 게임 상태는 CSS에 의존하지 않고 동일한 state/render contract에서 렌더링한다.

### Breakpoint profiles
| profile | viewport 기준 | 레이아웃 | 우선 표시 영역 |
|---|---|---|---|
| compact mobile | width < 480px | 단일 column, 세로 스택 | 목표 → 자원 → 기록하기 → 다음 업그레이드 → 최근 기록 |
| mobile/tablet | 480px ≤ width < 768px | 단일 column + 2열 업그레이드 grid | 자원 2열, 업그레이드 2열, 로그 full width |
| tablet/desktop | 768px ≤ width < 1200px | main + side panel 2열 | main: 기록/자원/업그레이드, side: 목표/로그/문서 |
| wide desktop | width ≥ 1200px | max-width container + 3개 zone | action zone, progression zone, archive zone |

- breakpoint는 장치명이 아니라 실제 viewport width로 판정한다.
- `devicePixelRatio`, 가로/세로 방향, 브라우저 zoom은 layout correctness를 깨뜨리지 않아야 한다.
- 320px 폭에서도 horizontal overflow 없이 primary action과 목표가 보이는 것을 최소 지원 기준으로 한다.

### Responsive component contract
| component | compact mobile | desktop | invariant |
|---|---|---|---|
| header | 제목·저장 상태 2줄 허용 | 한 줄 정렬 | 현재 기록/저장 상태 제공 |
| goal panel | action 위에 full width | side panel 또는 상단 | 다음 threshold와 남은 totalKnowledge 표시 |
| resource panel | 2열 또는 세로 stack | 3~4열 metric row | knowledge/totalKnowledge/rate 의미 유지 |
| record button | width 100%, min-height 56px | 고정 max-width, min-height 56px | 동일 button id와 keyboard activation |
| upgrade cards | 1열 또는 2열, 내용 자동 높이 | 3열 | 비용·효과·잠금 조건·구매 상태 표시 |
| event log | 최근 5개 preview + “전체 보기” | 최근 10개 inline | 전체 기록은 최소 최근 10개를 보존하고, 내용 잘림 금지 |
| archive | 접힌 accordion | side panel 또는 tab | 문서 metadata와 본문 재열람 가능 |
| save/import | 별도 full-width section | side panel | export/import/error action 접근 가능 |

### Touch and input contract
- 모든 주요 버튼의 실제 hit area는 최소 `44×44px`, primary `기록하기`는 최소 높이 `56px`로 한다.
- 버튼 사이 간격은 최소 8px로 유지해 오탭을 줄인다.
- hover만으로 중요한 정보나 action을 노출하지 않는다. touch·mouse·keyboard에서 같은 기능을 제공한다.
- `Enter`와 `Space`로 primary action을 실행할 수 있어야 하며, focus ring을 제거하지 않는다.
- 모바일에서 double-tap 확대·스크롤을 방해하는 전역 touch handler를 사용하지 않는다.
- 연속 탭은 DOM render만 한 프레임 단위로 coalesce한다. gameplay action은 입력 1회당 정확히 1회 effect를 적용하며, 입력 queue는 최대 120개까지 유지하고 초과분은 보상 없이 버리지 않고 backpressure로 다음 frame에 처리한다.

### Component/state/render invariant
| component | canonical state input | required stable IDs | breakpoint 변화로 허용되는 것 | 금지되는 것 |
|---|---|---|---|---|
| goal panel | `totalKnowledge`, current milestone | `#goal-panel`, `#goal-text` | 위치·줄 수·width | threshold/남은 값 변경 |
| resource panel | `knowledge`, `totalKnowledge`, rate | `#knowledge`, `#total-knowledge`, `#record-rate` | 열 수·정렬 | 숫자 의미/반올림 규칙 변경 |
| record button | dispatch `record` | `#record-button` | width, 주변 위치 | action ID 변경·중복 effect |
| upgrade cards | `upgrades`, `knowledge`, milestone | `data-upgrade-id` | 1/2/3열, 카드 높이 | cost/effect/lock state 변경 |
| event log | derived last 10 messages | `#event-log`, `data-log-id` | 5 preview/10 full, accordion | message 삭제·순서 변경 |
| archive | manifest + `discoveredTextIds` | `data-text-id` | collapsed/side/tab | ID·본문·metadata 변경 |
| save panel | save/import state | `#export`, `#import`, `#save-error` | section/side placement | 접근 불능·기존 save 덮어쓰기 |

- 모든 breakpoint는 동일 state snapshot을 받아 render하며, reflow 전후 `stateDigest`와 action 결과가 같아야 한다.
- 위치 변경은 허용하지만 stable ID·ARIA name·data action ID는 유지한다.
- 접힌 P2/P3도 DOM에서 완전히 삭제하지 않고 keyboard/touch로 열 수 있는 disclosure control을 제공한다.

### Input effect and rapid-tap canonical contract
- 입력 이벤트는 `pointer`와 `keydown`만 수신하고 DOM `click` listener는 사용하지 않는다. `pointerup` 1회 또는 `keydown`의 `Enter/Space` 1회가 하나의 `inputSequenceId`와 하나의 `record` effect를 만든다.
- `pointerdown`은 active pointer map에 기록하고 `pointerup`에서만 effect를 만든다. `pointercancel`, drag threshold 초과, blur 시에는 effect를 만들지 않고 active pointer를 폐기한다.
- pointer 이벤트가 compatibility mouse event를 동반해도 click listener가 없으므로 중복되지 않는다. 동일 `pointerId`의 `pointerup` 재수신은 dedupe한다.
- `KeyboardEvent.repeat === true`인 Enter/Space와 keyup은 무시한다. 일반 pointer 연속 탭은 각각 별도 sequence로 인정한다.
- 한 frame의 여러 입력은 render만 batch 처리하고, effect는 입력 순서대로 누적 적용한다. `knowledge`, `totalKnowledge`, discovered ID, processed receipt 모두 batch 전후 결과가 동일해야 한다.
- save snapshot은 해당 frame의 input effect가 모두 반영된 뒤 생성한다. offline tick과 같은 시각이면 `record → tick → snapshot` 순서를 고정한다.
- queue 상태는 `open → full → draining → open`으로 전이한다. accepted queue의 hard cap은 120개다.
- queue가 120개가 되면 `record-button`과 record keyboard action을 즉시 `disabled/aria-busy=true`로 바꾸고 추가 physical input을 accepted input으로 취급하지 않는다. 따라서 보상 없이 silently drop하지 않으며, backpressure 동안의 입력은 사용자에게 처리 중 상태로 표시한다.
- 한 frame에 최대 16개 effect를 순서대로 drain하고, queue가 비면 `aria-busy=false`로 복귀한다. 각 accepted `inputSequenceId`는 effect receipt에 포함한다.
- 브라우저가 종료되면 마지막 원자 snapshot에 포함된 committed sequence까지만 복원한다. 미commit queued input은 replay하지 않는다.

| input state | accepted input | state mutation | receipt |
|---|---|---|---|
| open | pointerup/keydown valid | queue append | sequence allocated |
| full | physical input | none, UI busy | no sequence |
| draining | queued sequence | one record effect in FIFO order | committed sequence |
| canceled | pointercancel/blur/drag/repeat | none | no receipt |

### Text and overflow contract
- 본문·로그·문서 제목에는 강제 1줄 ellipsis를 사용하지 않는다. 제목이 길면 2줄 이상으로 감싼다.
- 숫자 표시는 compact notation을 사용하되, 길게 누르거나 상세 label을 통해 정확한 값을 확인할 수 있게 한다.
- 한글·영문·숫자 혼합 문서에서 단어 중간 overflow가 발생하지 않도록 `overflow-wrap:anywhere` 또는 동등 규칙을 적용한다.
- 긴 문서는 본문 영역 내부 scroll보다 페이지 흐름을 우선하며, 최근 로그는 별도 “전체 기록” 열람으로 확장한다.
- 사용자가 브라우저 글자 크기를 확대해도 정보 손실·겹침·가로 스크롤이 없어야 한다.
- 전체 기록은 mobile preview 5개와 full viewer 최근 10개로 통일한다. full viewer를 닫아도 log data·현재 focus 대상·scrollable archive 접근성은 유지한다.

### Safe area and viewport contract
- 모바일 notch/home indicator 영역을 위해 `padding-inline: max(16px, env(safe-area-inset-left/right))`, `padding-bottom: max(16px, env(safe-area-inset-bottom))`에 해당하는 최소 inset 규칙을 적용한다.
- 하단 고정 action bar는 MVP에서 사용하지 않는다. 사용하더라도 safe area padding과 문서 가림 방지를 함께 구현해야 한다.
- `100vh` 고정 높이 대신 `min-height: 100dvh`를 우선하고 미지원 브라우저에서는 콘텐츠 기반 높이로 fallback한다.
- 방향 전환 시 state를 재초기화하지 않고 동일 save/state를 재렌더링한다.
- 키보드가 열린 모바일 상태에서는 focus target의 `getBoundingClientRect().bottom <= visualViewport.height - 8px`가 되도록 scroll하고, Import file control이 열린 뒤에도 오류/복구 안내를 재노출한다.
- safe rectangle은 `{left: safeInsetLeft + 8, top: safeInsetTop + 8, right: visualViewport.width - safeInsetRight - 8, bottom: visualViewport.height - safeInsetBottom - 8}`로 계산하며, AC11/AC16/AC18의 P0 완전 가시 assertion은 각 bounding rect가 이 범위에 포함되는지로 판정한다.

### Interactive hit-area and focus contract
- 다음 모든 interactive control에 `min-width:44px; min-height:44px; margin/gap >= 8px`를 적용한다: `#record-button`, 3개 upgrade purchase controls, archive disclosure, full-log disclosure, archive document buttons, `#export`, `#import`, import confirm/retry, error recovery/dismiss.
- `#record-button`의 hit box는 compact mobile에서 width `min(100%, 480px)`, height `56~72px`로 고정한다. label wrap이 발생해도 hit box와 accessible name이 유지된다.
- focus order는 DOM order와 같고, disclosure open 시 다음 focus는 panel의 첫 interactive child, close 시 focus는 원래 disclosure로 복귀한다.
- `aria-expanded`와 `aria-controls`는 accordion/viewer 상태와 동기화한다. 닫힌 panel 내부 interactive child는 tab order에서 제외하고, panel open 시 복원한다.
- orientation/resize 후 active element의 stable ID를 복원하고, focus ring의 bounding rect가 safe rectangle 안에 있도록 scroll한다.

### Responsive visual hierarchy
| priority | 모든 화면에서 보장할 내용 |
|---:|---|
| P0 | 기록하기, 현재 knowledge, 초당 기록량, 현재 목표 |
| P1 | 다음 업그레이드, 잠금 조건, 최근 이상 징후 |
| P2 | 전체 문서 archive, 상세 metadata, Export/Import 설명 |
| P3 | 부가 설명, 긴 작업일지, 후속 세계관 정보 |

- 좁은 화면에서는 P2/P3를 accordion 또는 별도 section으로 접지만 숨기지 않는다.
- P0는 첫 viewport에 들어오도록 하며, P1은 첫 스크롤 이내에 접근 가능해야 한다.

### Responsive verification contract
| AC | viewport fixture | expected assertion |
|---|---|---|
| AC11 | 320×640, 320×480 landscape, 375×812, 479×900, 480×900, 767×1024, 768×1024, 1199×900, 1200×900, 1366×768, 1920×1080 | `scrollWidth <= clientWidth`, P0 각 rect가 safe rectangle 내부에 완전 포함, `#record-button`/`#goal-text` visible, clipped text 없음 |
| AC12 | 320×640↔640×320, 375×812↔812×375, keyboard open/close, portrait/landscape | stateDigest·save·입력 결과 동일, focus target bottom ≤ visualViewport.height−8px, P0/P1 접근 가능 |
| AC13 | 320/375 compact에서 text zoom 200%, browser zoom 200%, font scale 200% 각각 | P0/P1 접근 가능, `scrollWidth <= clientWidth`, reflow mode와 오류 안내 접근 가능 |
| AC14 | pointer touch+compat mouse, mouse, Enter/Space, repeated keydown, pointercancel/blur, queue 0/119/120/121 | accepted N개의 논리 입력이 N개의 record effect, full 시 추가 input 0·aria-busy true, duplicate pointer effect 0, focus visible, action ID 유지 |
| AC15 | 긴 문서·10개 로그·긴 한글/영문 혼합 문자열 + mobile preview/full viewer | preview 5개·full 10개 접근, `data-text-id`/본문/metadata 순서 보존, clipping 0 |

- 승인 후 `node --test tests/responsive.test.js`와 Playwright viewport matrix를 사용한다.
- 실제 Pages base path에서도 동일 viewport matrix를 수행하며, layout 검증과 게임 로직 검증을 분리한다.

### Tall viewport contract
세로로 긴 화면은 단순히 빈 공간을 늘리는 방식으로 처리하지 않는다.

| profile | 대표 viewport | 처리 원칙 |
|---|---|---|
| narrow-tall | 320×800, 360×900 | compact mobile와 같은 단일 column, P0 상단 고정 순서 |
| standard-tall | 375×1000, 390×1200 | P0/P1을 상단에 모으고 P2/P3는 자연스러운 후속 흐름 |
| tall desktop | 1080×1920, 1440×2560 | main container의 max-width 유지, zone 사이 간격만 제한적으로 증가 |

- 세로 길이가 늘어나도 `기록하기` 버튼과 현재 목표를 화면 가장 위에서 멀리 밀어내지 않는다.
- 긴 화면에서 빈 공간을 채우기 위해 metric·button을 과도하게 확대하지 않는다. primary button은 56~72px 범위에서 유지한다.
- 콘텐츠가 충분하지 않은 경우에도 footer나 save panel을 화면 바닥에 고정하지 않는다. 문서 흐름과 키보드 접근 순서를 보존한다.
- 긴 화면에서는 최근 기록과 archive를 더 많이 보여줄 수 있지만, P0/P1의 순서와 semantics는 compact mobile과 동일하다.
- tall desktop에서도 본문과 side panel의 max-width를 유지해 문서 한 줄이 지나치게 길어지지 않게 한다.
- tall desktop의 outer container max-width는 `1200px`, side panel max-width는 `360px`, prose/document line length는 `68ch` 이하로 고정한다.
- tall profile의 연속 section gap은 `8~48px`, P0 top offset은 safe rectangle 기준 `<=96px`, 임의 spacer의 높이는 `<=96px`로 제한한다.
- 세로로 긴 화면에서 스크롤 위치를 저장할 필요는 없지만, orientation·resize 후 현재 state와 열린 accordion 상태는 유지한다.

### Extended responsive verification
| AC | viewport fixture | expected assertion |
|---|---|---|
| AC16 | 320×800, 360×900, 375×1000, 390×1200 | P0 top offset ≤96px, primary 56~72px, section gap 8~48px, spacer ≤96px, P0 safe-rectangle 완전 가시 |
| AC17 | 1080×1920, 1440×2560 | outer ≤1200px, side ≤360px, prose ≤68ch, zone gap ≤48px, zone semantics 유지 |
| AC18 | tall viewport에서 resize/orientation 전환 | state·입력·accordion·activeElement ID 유지, P0 safe-rectangle 완전 가시, P1은 첫 scroll 1회 이내 focus 가능 |

### Acceptance verification contract
| AC | Fixture / entrypoint | Command after approval | Expected assertion | Failure fallback |
|---|---|---|---|---|
| AC1 | empty save + initial DOM | `node --test tests/ui-first-action.test.js` | initial viewport에 단일 primary action과 목표 문구가 즉시 노출되는 deterministic proxy (사람별 10초 측정 아님) | UI 설계 수정 후 재리뷰 |
| AC2 | empty save + one click | `node --test tests/core-loop.test.js --test-name-pattern=AC2` | knowledge와 `ruins.01`이 함께 증가 | 이벤트 원자성 수정 |
| AC3 | knowledge=10, recordPower=0 | `node --test tests/upgrades.test.js` | 구매 후 level·cost·log가 함께 갱신 | 구매 transaction rollback |
| AC4 | scribe=1, fake clock 250ms×4 | `node --test tests/production.test.js` | knowledge/totalKnowledge parity와 remainder 보존 | tick accumulator 수정 |
| AC5 | lastSavedAtMs + 9h, archiveRoom=0 | `node --test tests/offline.test.js` | 8h cap, 보상 로그, lastSavedAtMs 갱신 | 보상 적용 전 save 유지 |
| AC6 | manifest + duplicate/locked IDs | `node --test tests/manifest.test.js` | 9개 ID·순서·namespace·중복 방지 | invalid manifest fail-closed |
| AC7 | totalKnowledge=99/100/1000 | `node --test tests/milestones.test.js` | survivors/chronicle 재현 및 one-time transition | milestone derive 재계산 |
| AC8 | malformed/high-schema import + v1 recordPower=1, milestone=true, discovered IDs, empty ledger를 동일 raw로 2회 import | `node --test tests/save-errors.test.js` | malformed는 기존 save 보존, legacy 1회 normalization 후 두 번째 import의 state digest·narrative log count 불변 | import reject 또는 backfill 규칙 수정 |
| AC9 | manifest/UI snapshot | `node --test tests/scope.test.js` | branching/device-choice/ending 미노출 | 범위 위반으로 실행 차단 |
| AC10 | disposable pre-approval JOB fixture (read-only copy) | `bash tests/approval-boundary.test.sh JOB-3112 --fixture-only` | fixture의 execution entrypoint 차단, 원본 JOB state digest·파일 목록 불변, exit 0 | 승인 전 작업 중단·보고 |

- AC1~AC9의 명령과 fixture는 승인 후 execution 단계에서 생성·실행한다. AC10은 승인 전 실제 게임 entrypoint를 호출하지 않으며, 승인 후 테스트 단계에서 disposable read-only fixture만 검사한다. 현재 설계 단계에서는 모든 명령 계약과 기대 assertion만 고정한다.
- `target, not hard gate`: Player journey의 30초/3분/5분/10분은 정상 입력 속도에서의 목표 경험이다. 기능 PASS 기준은 threshold·상태 전이·재현성이고, 개인 클릭 속도는 실패 조건이 아니다.

### Goal display contract
- `다음 시대까지 N 지식`의 `N`은 항상 `max(0, threshold - totalKnowledge)`로 계산한다.
- 현재 보유량 `knowledge`는 구매로 감소할 수 있으므로 목표 계산에 사용하지 않는다.
- `totalKnowledge >= 100`이면 목표를 `생존자 문서 해금 완료 · 연대기까지 1000 지식`으로 갱신한다.
- `totalKnowledge >= 1000`이면 목표를 `연대기 해금 완료 · 보존된 문서를 다시 읽어보세요`로 표시한다.

### Content-to-log mapping
| content/log type | source ID/eventKey | message type | idempotency key |
|---|---|---|---|
| first record | `ruins.01` / `erasure-pattern` | `document_discovered` | `doc:ruins.01` |
| worklog | `recordPower` first purchase / `record-power` | `upgrade_lore` | `upgrade:recordPower:1` |
| scribe report | `ruins.02` / `copy-order` | `document_discovered` | `doc:ruins.02` |
| anomaly log | `ruins.03` / `paired-account` | `anomaly_detected` | `event:paired-account` |
| administration memo | `survivors.01` / `official-cause` | `document_discovered` | `doc:survivors.01` |
| uncopiable line | `survivors.02` / `uncopiable-line` | `character_reaction` | `doc:survivors.02` |
| shelf confession | `chronicle.02` / `missing-shelf` | `character_reaction` | `doc:chronicle.02` |
| unfinished index | `chronicle.03` / `sealed-truth` | `mvp_question` | `doc:chronicle.03` |
- idempotency key가 이미 처리된 경우 재실행·Import 후 중복 로그를 만들지 않는다. 기술 오류는 이 표의 narrative log와 별도 `system_error` message type으로 유지한다.

## MVP 메타 진행 정의
- 이번 MVP의 `메타 진행`은 **시대·문서 유형 해금**으로 정의한다: 폐허의 기록 → 생존자 문서 → 잊힌 시대의 연대기.
- 각 해금은 새로운 기록 문장 묶음, 자동화 선택지, 업그레이드 선택지를 영구적으로 열어 다음 세션에도 유지된다.
- `prestige/리셋` 기반의 영구 배율은 MVP에 포함하지 않고 후속 아이디어로 보류한다.

## Save contract (MVP)
```json
{
  "schemaVersion": 2,
  "resource": { "knowledge": 0, "totalKnowledge": 0 },
  "upgrades": { "recordPower": 0, "scribe": 0, "archiveRoom": 0 },
  "milestones": { "ruins": true, "survivors": false, "chronicle": false },
  "discoveredTextIds": [],
  "lastSavedAtMs": 0,
  "lastTickAtMs": 0,
  "productionRemainder": 0,
  "processedEventKeys": []
}
```
- 저장 위치: `localStorage`의 버전 고정 key. 새 schema는 마이그레이션 함수로만 승격한다.
- validation: 필수 필드, 유한 숫자, 음수 금지, 합리적 상한을 모두 검사한다. `knowledge`, `totalKnowledge`, 레벨, timestamp는 정수이고 `productionRemainder`만 0 이상 1 미만의 소수를 허용한다. 하나라도 실패하면 fail-closed로 해당 입력을 적용하지 않는다.
- Import: JSON 파싱 및 schema 검증 실패 시 현재 세이브를 유지하고 오류를 표시한다. 기존 세이브를 먼저 백업하지 않고 덮어쓰지 않는다.
- 손상 데이터: 자동 로드 실패 시 안전한 초기 상태로 실행하되, 손상 세이브를 즉시 삭제하지 않고 복구 안내를 표시한다.
- active 생산: 250ms tick마다 `deltaSec = (now - lastTickAtMs) / 1000`을 계산한다. `raw = scribe.level * deltaSec + productionRemainder`에서 `floor(raw)`만 `knowledge`와 `totalKnowledge`에 더하고 나머지를 `productionRemainder = raw - floor(raw)`로 저장한다. tick 처리 후 `lastTickAtMs`를 갱신한다.
- 오프라인 진행: 저장 직전 업그레이드 상태를 기준으로 `elapsed = now - lastSavedAtMs`를 계산하고, 먼저 0 미만을 0으로 보정한 뒤 `min(elapsed, 8시간 + archiveRoom.level * 2시간)`을 적용한다. `offlineRaw = scribe.level * elapsedHours + productionRemainder`를 같은 floor/remainder 규칙으로 처리하고, 미래 timestamp와 cap 초과는 UI에 경고한다.
- 모든 수동·active·offline 획득은 `knowledge`와 `totalKnowledge`를 동시에 증가시킨다. milestone threshold는 구매로 감소하지 않는 `totalKnowledge`만 사용한다.
- 저장 시 active tick을 먼저 반영한 뒤 snapshot을 원자적으로 기록하고, `lastSavedAtMs`를 현재 시각으로 갱신한다.
- 한계 고지: localStorage는 브라우저/기기 단위이며 삭제·시크릿 모드에서 소실될 수 있다. Export를 백업 경로로 안내한다.
- Import semantics: 유효한 동일 schema import는 현재 세이브를 통째로 대체하고 즉시 저장한다. 낮은 schemaVersion은 마이그레이션 후 적용하며, 높은 버전·파싱 실패·필드 검증 실패는 현재 세이브를 유지한다. export에는 `schemaVersion`, payload, `exportedAtMs`를 포함하고 checksum은 MVP에서 사용하지 않는다.
- schema migration: v1에는 `processedEventKeys`가 없으므로 빈 배열로 추가한 뒤 v2로 승격한다. v1 payload의 문서·자원·업그레이드·milestone 값은 보존한다.
- `processedEventKeys`는 구매 lore와 milestone/document one-time log의 canonical receipt ledger다. `upgrade:recordPower:1`, `event:paired-account`, `milestone:survivors` 같은 key를 원자적 상태 변경과 함께 추가한다. 이미 존재하는 key는 log와 payload를 재실행하지 않는다.
- receipt key validation: 허용 namespace는 `upgrade:`, `doc:`, `event:`, `milestone:`이고 key는 ASCII 식별자·점·콜론 조합만 허용한다. unknown namespace는 import 전체 거부하며, 중복 key는 정렬·dedupe한다.
- canonical source: 자원·업그레이드 수치는 save payload, 문서 발견은 `discoveredTextIds`, milestone은 `totalKnowledge`와 monotonic boolean, one-time log는 `processedEventKeys`, 나머지 event state는 derive 결과다. 각 source가 충돌할 때 receipt보다 파생 UI를 우선하지 않는다.
- text ID namespace: `ruins.*`, `survivors.*`, `chronicle.*`로 고정한다. 미해금 namespace는 선택하지 않고, 해당 풀의 미발견 ID를 우선 반환하며 모든 ID 소진 시 마지막 해금 풀에서 순환 표시한다.

### Import conflict and replay matrix
| 입력 상태 | 판정 | 적용 결과 | 오류/로그 |
|---|---|---|---|
| unknown text ID | invalid | 해당 import 전체 거부, 현재 save 유지 | `system_error:unknown_text_id` |
| locked-stage ID | invalid | 전체 거부 | `system_error:locked_text_id` |
| trigger 위반 ID | repairable | 위반 ID 제거 후 나머지 적용, repair 표시 | `system_error:trigger_repaired` |
| duplicate text/event key | repairable | set/ledger dedupe 후 1회만 적용 | `system_notice:duplicate_ignored` |
| `milestones=false` + `totalKnowledge>=threshold` | repairable | false→true 보정, true→false는 허용하지 않음 | milestone log 1회 |
| `milestones=true` + total below threshold | conflict | milestone true 유지, 누적값은 감소시키지 않음 | `system_notice:milestone_preserved` |
| upgrade ahead of trigger | repairable | 업그레이드 값을 authoritative로 보존하고 trigger/해금 상태를 보정 | 관련 unlock log 1회 |
| processed key already present | valid replay | 상태 변경·로그 재생성 없음 | no-op |
| 같은 import 재실행 | valid replay | payload와 processed ledger가 동일 | state digest 불변 |

- Import 검증 순서: parse → schema migrate → primitive validation → manifest ID validation → trigger repair/reject → milestone monotonic repair → processedEventKeys dedupe → derived state rebuild → atomic replace.
- trigger 위반 ID를 제거하는 repair는 `discoveredTextIds`만 대상으로 하며, unknown/locked ID는 fail-closed 전체 거부한다. repair 결과는 사용자에게 별도 오류/복구 영역으로 표시한다.

### Import canonicalization and receipt backfill
Import는 raw payload를 바로 대체하지 않고 다음 deterministic normalization을 거친다.

| evidence in imported payload | backfill receipt | log emission during import | precedence |
|---|---|---|---|
| `upgrades.recordPower >= 1` | `upgrade:recordPower:1` | no-op, 기존 lore 재생성 금지 | upgrade payload authoritative |
| `upgrades.scribe >= 1` | `upgrade:scribe:1` | no-op | upgrade payload authoritative |
| `upgrades.archiveRoom >= 1` | `upgrade:archiveRoom:1` | no-op | upgrade payload authoritative |
| discovered `textId` | `doc:<textId>` | no-op | discovered ID authoritative after validation |
| `milestones.ruins == true` | `milestone:ruins` | no-op | true monotonic |
| `totalKnowledge >= 100` or survivors true | `milestone:survivors` | no-op | threshold/evidence로 true 보정 |
| `totalKnowledge >= 1000` or chronicle true | `milestone:chronicle` | no-op | threshold/evidence로 true 보정 |

- backfill은 “이미 발생한 사건의 영수증 복원”이며 Import 시 narrative log를 emit하지 않는다. 새 게임 이벤트에서만 receipt 추가와 log emission을 같은 transaction으로 수행한다.
- canonicalization 후 `processedEventKeys`를 lexicographic sort하고, payload·ledger·derived state를 포함한 state digest를 계산한다. 동일 raw import도 동일 canonical digest가 되며 current save를 교체해도 로그 수는 변하지 않는다.
- v1/receipt 없는 v2 payload를 첫 import하면 backfill된 v2 canonical payload가 저장된다. 같은 raw payload를 두 번째 import하면 동일 backfill 결과가 생성되고 완전한 no-op가 된다.
- Export는 항상 receipt-complete v2 canonical payload만 생성한다. Import는 구형 raw 입력을 한 번만 normalization하고, unknown receipt key는 fail-closed한다.

## 단계별 승인 계약
| 단계 | 입력/산출물 | 승인 기준 | canonical 기록 | 다음 단계 조건 |
|---|---|---|---|---|
| Idea 2 | design.md의 텍스트·버튼 아이디어 제안 | 테마가 코어 루프·Pages·MVP 범위와 일치 | `approval.json`의 idea 승인 이벤트 | 코어 루프 설계 작성 |
| Core loop | 코어 루프·경제·마일스톤 설계 | 클릭/자동화/메타 정의와 deferred 경계 확정 | 같은 JOB의 승인 이벤트 + design.md revision | 세이브 계약 작성 |
| Save contract | schema·validation·오프라인 규칙 | 실패 경로와 복구 경로가 fail-closed로 정의 | 같은 JOB의 승인 이벤트 + design.md revision | 구현 실행 승인 |
| Implementation | 승인된 파일 목록과 검증 명령 | 변경 범위가 승인 설계와 일치 | `execution.md`·git commit | 브라우저 검증 |
| Verification | 로컬/Pages 검증 결과 | 기능·세이브·정적 asset 모두 PASS | `verification.md` | execution_review |

## Requirements coverage
| ID | Design section | Status |
|---|---|---|
| R1 | 단계별 승인 계약 + Idea 2 scope lock | covered |
| R2 | GitHub Pages 정적 구조 + base-path 검증 계획 | covered |
| R3 | Proposed core loop + MVP 메타 진행 정의 | covered |
| R4 | Save contract + first playable slice | covered |
| R5 | JOB/project 산출물과 canonical 승인 기록 | covered |
| R6 | 서버 동기화 후속 범위 | covered |

## Scope lock for this approval
이번 승인 요청은 **아이디어 2의 방향과 텍스트·버튼 중심 first playable slice 설계**에만 해당한다. 승인 전에는 `index.html`, `app.js`, `style.css` 등 구현 파일을 작성하지 않는다.

## Verification plan
1. 설계 검토에서 테마가 코어 루프·오프라인 진행·정적 배포와 일관되는지 확인한다.
2. 승인 후에만 최소 구현을 시작한다.
3. 구현 후 새로고침, 오프라인 경과시간, Export/Import, 자원 생산량을 브라우저에서 검증한다.


---

# 범위 변경 및 추가 설계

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
- Responsive design scope: PC/mobile breakpoint profiles, fluid text-first layout, touch/keyboard input, safe-area handling, overflow rules, priority-based reflow, component/state/render invariants, canonical rapid-input effects, bounded queue/backpressure, complete hit-area/focus semantics, and AC11~AC15 viewport verification are design-only until approval.
- Tall viewport scope: narrow-tall mobile, standard-tall mobile, tall desktop, constrained primary-action sizing, max-width/line-length rules, resize/orientation state retention, and AC16~AC18 verification are design-only until approval.


---

# Manifest 원본

job_id: "JOB-3112"
created_at: "2026-08-19T04:50:53+09:00"
type: "기능"
profile: "primary"
requested_profile: "primary"
effective_profile: "primary"
workflow_mode: "primary"
schema_version: "primary-v1"
root_graph_id: "job-primary"
root_graph_version: 1
scope:
  type: group
  group_tag: ""
  resolution_basis: "auto_detected"
  group_config_version: 1



---

# 최신 Review 기록

# Review Report

- 대상: JOB-3112 `design.md` 최신 보완본의 responsive/tall viewport 최종 fresh review
- 입력: `request.md`, `investigation.md`, `design.md`, `scope-amendment.md`, 기존 `review.md`
- 검토 범위: breakpoint profiles 및 경계 fixture(320 landscape, 479/480, 767/768, 1199/1200), tall viewport AC16~AC18, component/state/render invariant, stable ID와 `stateDigest` parity, rapid input canonical contract, 44×44 hit area와 primary 56~72px, focus/keyboard/accordion, mobile preview 5/full viewer 10, text/browser zoom·font scale, safe-area·`100dvh` fallback·`visualViewport` keyboard assertion, AC11~AC18과 AC1~AC10·manifest/save/story compatibility, R1~R6/G1~G4 및 approval-before-execution boundary
- 실행 제한 준수: 코드 작성·수정, 커밋, 배포, 브라우저/Playwright 실행, 게임 entrypoint 실행을 하지 않았다. 따라서 본 문서는 설계-only 판정이며 runtime PASS나 execution 승인이 아니다.

## Requirements Coverage

| ID | 판정 | 근거 및 검증 경계 |
|---|---|---|
| R1 | PASS (design-only) | Idea 2, 단계별 승인 계약, 승인 전 구현·커밋·배포 금지가 유지된다. 이번 responsive/tall 보완도 `scope-amendment.md`에서 설계-only로 한정된다. 실제 승인 이벤트와 실행은 확인·수행하지 않았다. |
| R2 | CONDITIONAL | 정적 HTML/CSS/JS, 실제 viewport width 기반 breakpoint, GitHub Pages 방향, base-path 검증 계획이 일관된다. 다만 Pages base path와 실제 경계/tall matrix는 승인 후 runtime 검증이 필요하다. |
| R3 | REVISION_REQUIRED | 동일 snapshot/render, stable ID, 입력 순서, `record → tick → snapshot`, N 입력=N effect가 추가되었지만 queue 120/backpressure와 touch/mouse dedupe의 구현 가능한 경계가 아직 모호하다. 이 상태로는 responsive 입력 경로가 클릭→재화·로그·receipt 정합성을 보장한다고 승인할 수 없다. |
| R4 | CONDITIONAL | localStorage·offline·Export/Import·migration·fail-closed 계약은 상세하다. keyboard/zoom/orientation에서 P2 save/import 접근과 오류/복구 재노출은 명시되었으나 모든 control의 geometry/focus 검증과 tall 조합의 실행 증거는 없다. |
| R5 | PASS (design-only) | AC1~AC18, acceptance command 계약, JOB 산출물 추적 및 승인 단계가 문서에 연결되어 있다. 실제 테스트 파일·receipt·브라우저 결과는 아직 없다. |
| R6 | PASS | 서버 계정·기기 간 동기화는 MVP 후속 범위로 분리되어 있으며 responsive/tall 보완이 이를 다시 포함하지 않는다. |

### AC 및 경계 coverage

- AC1~AC10은 core loop·save·manifest·narrative·approval boundary이며, AC11~AC15는 기존 responsive/zoom/input/text 계약, AC16~AC18은 tall/resize/orientation 계약으로 분리되어 있다. 어느 그룹도 다른 그룹의 실행 증거를 자동 승계하지 않는다.
- breakpoint 정의는 `<480`, `480≤w<768`, `768≤w<1200`, `≥1200`으로 명확하고, AC11에 320×480 landscape 및 479/480, 767/768, 1199/1200 경계가 포함된다.
- AC11~AC15에 overflow, P0 교차/visibility, zoom별 reflow, N effect, preview 5/full 10, ID·본문·metadata 순서 보존이 추가되었다.
- AC16~AC18에 narrow/standard/tall desktop 대표 viewport, primary 56~72px, max-width/line-length, resize/orientation state·입력·accordion 보존이 추가되었다. 그러나 일부 기대값이 정량 geometry assertion으로 완전히 닫히지 않았다.
- component/state/render 표는 `#goal-panel`, `#goal-text`, `#knowledge`, `#total-knowledge`, `#record-rate`, `#record-button`, `data-upgrade-id`, `#event-log`, `data-text-id`, `#export`, `#import`, `#save-error`와 ARIA/data action 유지 원칙을 명시한다. `stateDigest`와 action-result parity도 선언되었다.
- safe-area 최소 inset, non-fixed footer/save, `min-height:100dvh` 우선 및 콘텐츠 기반 fallback, `visualViewport.height - 8px` keyboard assertion이 문서화되었다. 이는 설계 근거이지 실행 증거는 아니다.

## Goal feasibility verdict

| Goal | 판정 | 근거 |
|---|---|---|
| G1 | achievable | 단계별 설계→리뷰→사용자 승인→구현 순서와 approval-before-execution 경계가 명확하다. |
| G2 | conditional | GitHub Pages 정적 구조와 breakpoint 설계는 실현 가능하나 실제 Pages base path·viewport 실행 검증 전이다. |
| G3 | conditional / revision required for approval | save/offline/import의 canonical source와 stateDigest 방향은 충분히 구체화되었지만 rapid-input backpressure, 모든 interactive control 접근성, tall geometry 정량 기준이 남아 있다. |
| G4 | out_of_scope | 계정·기기 간 동기화는 MVP에서 명시적으로 제외된다. |

**Overall feasibility:** 목표와 최신 설계 방향은 달성 가능하다. 다만 현재 문서는 responsive/tall 구현 승인에 필요한 입력 queue·geometry·hit-area 경계를 모두 결정론적으로 닫지 못했으므로, implementation approval 전 추가 보완이 필요하다.

## Issues

### Major

1. **Queue 120/backpressure 계약이 서로 다른 해석을 허용한다.**
   - `design.md`는 입력 queue를 최대 120개로 유지하면서 120 초과 입력을 버리지 않고 다음 frame으로 drain한다고 동시에 규정한다.
   - queue가 실제로 120개를 넘을 수 있는지, producer를 멈추는 backpressure인지, 별도 pending count/수신 버퍼를 두는지, 초과 입력의 `inputSequenceId`와 snapshot receipt가 어디에 보존되는지가 정해지지 않았다.
   - `N`개의 유효 입력이 정확히 N개의 effect·receipt가 되는 것, 브라우저 종료 시 마지막 원자 snapshot까지만 복원되는 것, `record → tick → snapshot` 순서가 queue 포화에서도 유지되는 것을 하나의 상태 전이 표와 fixture로 고정해야 한다.

2. **Touch/mouse dedupe와 keyboard event canonicalization이 구현 경계까지 닫히지 않았다.**
   - `pointerup` 1회, `keydown` Enter/Space 1회, compatibility mouse 중복을 같은 `inputSequenceId`로 dedupe한다고 했지만 dedupe key의 수명·pointer identity·compatibility event 판정 경계가 없다.
   - `click` 이벤트를 사용하지 않을지, pointer/touch 뒤에 발생하는 synthetic mouse를 어떤 deterministic rule로 제거할지, pointer cancellation/drag/blur와 Space keyup 중복을 어떻게 처리할지 추가해야 한다.
   - AC14의 “duplicate pointer effect 0”만으로는 resize/orientation·queue drain·snapshot ordering까지 증명되지 않으므로 해당 케이스를 포함한 독립 fixture가 필요하다.

3. **AC16~AC18의 tall geometry 기준이 일부 정성 표현으로 남아 있다.**
   - `불필요한 빈 공간 확장 없음`, `container max-width 유지`, `본문 line length 제한`, `P0/P1이 scroll 이전에 접근 가능`은 pass/fail을 계산할 수 있는 수치·rect 기준이 아니다.
   - 1080×1920/1440×2560의 container/prose/side-panel max-width, zone gap 상한, empty-gap ratio 또는 콘텐츠 대비 최소/최대 여백, primary/goal의 top offset 상한을 정해야 한다.
   - “scroll 이전”은 initial viewport 내 완전 visible인지, rect 교차인지, keyboard focus로 도달 가능한지 명확히 해야 하며, AC11의 `P0 rect가 viewport와 교차`보다 강한 완전 가시성 기준이 필요하다.

### Minor

4. **44×44 적용 대상이 모든 interactive control로 열거되지 않았다.** `모든 주요 버튼`은 업그레이드, accordion/disclosure, 전체 보기, archive item, Export/Import, 오류 복구 control까지 포함하는지 불명확하다. 각 control의 실제 pointer/focus box, `min-width/min-height`, 8px gap, 320px label wrapping을 AC14/AC16에 목록화해야 한다. primary는 height뿐 아니라 실제 hit area와 width를 검사해야 한다.

5. **Focus/accordion parity의 세부 assertion이 부족하다.** disclosure control과 열린 accordion state 유지, focus visible 원칙은 있으나 resize/orientation·full viewer 열기/닫기 전후의 active element, tab order, `aria-expanded`/`aria-controls`, 닫힌 panel의 keyboard 접근 규칙이 정해지지 않았다. P2/P3를 DOM에서 삭제하지 않는다는 원칙과 실제 focusability 규칙을 연결해야 한다.

6. **AC11의 P0 visibility가 safe-area와 완전히 결합되지 않았다.** `scrollWidth <= clientWidth`, viewport 교차, record/goal visible은 있으나 notch/home-indicator inset을 제외한 safe rectangle 안에 primary·goal·focus target이 완전히 들어오는지의 기준이 없다. AC11/12/13/16에 safe-area emulation 또는 equivalent computed inset assertion을 명시해야 한다.

7. **Mobile preview 5/full viewer 10 contract는 방향이 일관되지만 viewer 경계가 더 필요하다.** preview 5와 full 10, ID/본문/metadata 순서 보존은 명시되었다. 다만 10개 미만/정확히 10개/10개 초과, viewer close 후 scroll position과 focus 복귀, archive accordion과 viewer의 동시 상태를 fixture에 포함해야 한다.

8. **AC13의 세 종류 확대는 분리되었으나 font scale의 실제 적용 수단이 고정되지 않았다.** text zoom, browser zoom, browser font scale 각각 200%를 별도 수행한다고 했으므로 fixture가 어느 브라우저 기능/환경 값을 의미하는지와 computed font/viewport 측정 방법을 명시해야 재현 가능하다.

### Cross-contract and approval boundary

- AC2~AC7의 resource/tick/milestone/manifest 계약은 breakpoint·tall reflow에서 변경되면 안 되며, `stateDigest`, action result, log receipt, processed ID parity가 모두 같아야 responsive PASS가 core-loop PASS로 전이될 수 있다.
- AC8 import fail-closed, AC9의 `device-choice.*`/`ending.*` 비노출, AC10 approval boundary는 최신 design과 충돌하지 않는다. save/import가 P2로 접혀도 keyboard·zoom·orientation에서 접근 불능이면 안 된다.
- story/log/archive는 responsive preview를 위해 삭제·재정렬되지 않아야 하며, `data-text-id`, metadata, 본문, `processedEventKeys`가 canonical source로 유지되어야 한다. 이 원칙은 최신 설계에 반영되어 있다.
- `request.md`, `scope-amendment.md`, `design.md` 모두 승인 전 코드·커밋·배포·브라우저 실행을 금지한다. 본 리뷰도 그 경계를 준수했으며, 이 판정은 구현 승인을 의미하지 않는다.

## Verdict

REVISION_REQUIRED

최신 `design.md`는 이전 리뷰의 핵심 누락을 상당 부분 보완했다. breakpoint 경계(320 landscape, 479/480, 767/768, 1199/1200), tall profile, stable ID/stateDigest, `record → tick → snapshot`, zoom 종류, mobile preview 5/full viewer 10, safe-area·dvh·visualViewport, AC11~AC18 및 AC1~AC10 compatibility 경계를 명시한 점은 PASS 방향이다.

그러나 승인 가능한 최종 contract가 되려면 최소한 다음을 먼저 보완해야 한다.

1. queue 120/backpressure와 touch/mouse/keyboard dedupe를 하나의 결정론적 input/receipt 상태표로 고정한다.
2. AC16~AC18의 empty-space, max-width, line-length, P0/P1 visibility, safe rectangle을 수치화한다.
3. 모든 interactive control의 44×44 hit/focus box와 accordion/viewer focus semantics를 열거하고 검증한다.

보완 후 최신 문서 기준의 별도 fresh independent review에서 재판정해야 한다. 그 전까지 실행·코드 변경·커밋·배포·브라우저 검증·사용자 승인 요청으로 진행하지 않는다.
