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

