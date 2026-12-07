# CC101 변경 기록 / Changelog

## 1.5.2 (2026-12-07)

- 기초 필수 00~17장을 공식 문서(v2.1.337 기준)와 대조해 수정(ko/en): 클라우드 예약 작업 이름, 실행 환경 표(JetBrains·모바일), 요금제 표(Max 5배·Ultra 주간 10배·API 크레딧·Fable 포함 범위), 설치(Git for Windows 선택), 보안(Ultra·오류 보고 끄기), Ctrl+D·Plan Mode, /plugin update 대체 방법, CLAUDE.md 컨텍스트, Auto Mode push 규칙·Yes, and don't ask again, CLAUDE.local.md·.claude/rules, 단축키(Ctrl+L·Ctrl+T·Ctrl+J), /rewind 범위, /undo·/voice tap·effort 저장
- OG 이미지 새로 만듦: 메인·고급 확장(og-v15.png, 27개 장·실습 10개), 실습 코스(og-practice.png)

## 1.5.1 (2026-12-07)

- 페이지 구조: 기초 필수(/ko)·고급 확장(/ko/advanced)·실습(/ko/practice) 같은 셸, 실습은 /ko/practice/practice-NN 개별 페이지
- 실습 10개(Lv.1~4, 지피타쿠 플러그인 실습 포함), Claude 데스크톱 앱 재촬영, 가이드 12개 장 끝에 관련 실습 링크
- 고급 확장 18~26장을 공식 문서(v2.1.337 기준)와 대조해 수정: Chrome 연동, /hooks 읽기 전용, 스킬 when_to_use·MCP 스킬 v2.1.331, 서브에이전트 우선순위·/subtask, /usage·usage credits, settings 우선순위, GitHub Actions 권한·code-review 플러그인, 클라우드 세션 조건·/autofix-pr

## 1.5.0 — 2026-12-06 (로컬 업데이트 / local update)

Claude Code v2.1.281~v2.1.337의 변경을 반영하고 따라 하기 실습 코스를 추가했습니다. 근거는 공식 CHANGELOG와 code.claude.com 문서이며, 버전 표기는 본문에 처음 한 번 붙였습니다.

Reflects Claude Code v2.1.281–v2.1.337 and adds hands-on practice courses.

### 실습 코스 / Practice courses
- `/ko/practice`: 실습 폴더(`cc101-lab.zip`)를 Claude Code로 열고 `/lab` 하나로 코스 1~3(첫걸음, 자료 만들기, 내 작업 공간)을 따라 합니다. 데스크톱 앱 자동 모드로 실제 진행한 화면을 실었습니다.
- 실습 폴더는 Workspace Builder로 생성한 뒤 재구성했습니다. 코스 본문은 실습 안내 스킬에서 `scripts/gen_practice.py`로 만듭니다.

### 새 장 / New chapter
- 26. 어디서든 이어서 — Remote Control, 클라우드 세션, 데스크톱 앱(`/desktop`, `claude --desktop`), `claude --bg`.

### 주요 변경 / Key updates
- 권한: 모드를 정하지 않으면 터미널·VS Code가 Auto로 시작(v2.1.284), "Accept edits" 이름 통일, `/auto-mode-setup`, `rm` 확인 강화, 샌드박스 기본 동작 변경.
- 모델·가격: Sonnet 5.5, Haiku 5.5, Fable 5.2, Ultra 플랜, Opus 4.8 Fast Mode 종료, "5-hour limit".
- 세션: 1M 모델 자동 압축 약 400K와 `/autocompact`, idle compaction, `/tasks` 통합.
- 플러그인·MCP·스킬: `/plugin install <git 주소>`, Claude Mods, `claude mcp add --web`, MCP 서버 스킬, 스킬 백그라운드 실행.
- 자동화: "cloud scheduled task" 이름 통일, 반복 예약·`/loop` 최대 30일.
- 명령: `/help 명령어`, `/code-review`·`/simplify` 역할, `/doctor prompt-audit`, `claude purge`, `REVIEW.md`.

## 1.4.0 — 2026-09-23 (로컬 업데이트 / local update)

이 기록은 콘텐츠 갱신 기준일입니다. 배포 여부를 뜻하지 않습니다. 가격·기능 자격은 국가, 결제 방식, 제공자와 조직 정책에 따라 달라질 수 있으므로 연결된 공식 문서를 우선하세요.

This is the content review date, not a deployment announcement. Check the linked sources for current pricing, eligibility, provider differences, and organization policies.

### 제작자와 출처 / Attribution

- Hero, Footer, 메타데이터, README와 양쪽 언어 커뮤니티 소개에 **GPTaku**와 [Threads @gptaku_ai](https://www.threads.com/@gptaku_ai)를 명시했습니다.
- gptaku_plugins의 제작자 관계를 밝혔으며, 기존 제3자 인용과 Codex 101 영감을 보존했습니다.
- Added explicit creator attribution and Threads links, disclosed plugin ownership, and retained third-party credits.

### 구조와 사용 예시 / Structure and examples

- 26개 섹션(00–25)의 파일·목차·내부 링크를 정리했습니다. 보안·개인정보, 프롬프트, Sandbox·Auto Mode 장을 포함합니다.
- 영어판에 비개발자용 CLAUDE.md 템플릿, 문서·데이터 작업, 회의록·SNS 스킬, 트러블슈팅과 자동화 예시를 보강했습니다.
- 로컬 마켓에서 확인한 플러그인 명령어에 네임스페이스를 반영하고, 반복 실행과 일회성 실행, 대화 분기와 파일 복구를 구분했습니다.
- 독립 리뷰의 중요 지적 5건을 수정했습니다. 파일·도구 출력의 클라우드 전송, Read 거부 규칙의 한계, 모드별 승인, Skills의 사전 승인, 민감 폴더 Hook의 절대 경로 처리를 바로잡았습니다.
- 프롬프트 예시를 관련 자료·필요한 출력·영향에 맞는 검증·재시도 중단 기준 중심으로 수정했습니다. 특정 모델의 측정된 토큰 절감 효과를 주장하지 않습니다.
- Plan Mode 진입은 `/plan`으로 통일하고, 자동 호출을 끈 Skills 예제는 `/commit` 직접 호출로 바로잡았습니다.
- Aligned section IDs and cross-links; expanded practical examples in English without removing existing developer examples.
- Scoped prompt examples to relevant input, necessary output, proportional verification, and bounded retries, without claiming model-specific measured savings. Corrected `/plan` entry and direct `/commit` invocation for the manual-only skill example.

### 최신 정보 / Updated facts

| 주제 / Topic | 변경 / Change | 공식 근거 / Sources |
|---|---|---|
| 구독과 비용 / Plans and billing | Pro·Max·Team·Enterprise, 구독과 API 과금 구분 | [Claude pricing](https://claude.com/pricing), [API pricing](https://platform.claude.com/docs/en/about-claude/pricing) |
| 모델 / Models | Opus 5.5·Sonnet 5·Fable 5.1·Haiku 4.5, 제공자별 기본값 차이 | [Model config](https://code.claude.com/docs/en/model-config), [Model overview](https://platform.claude.com/docs/en/about-claude/models/overview) |
| Fast Mode | Opus 5.5 기본, 별도 사용 크레딧, Research Preview | [Fast mode](https://code.claude.com/docs/en/fast-mode) |
| 권한 / Permissions | Auto·Manual·Auto-accept·Plan, sandbox와 구분 | [Permission modes](https://code.claude.com/docs/en/permission-modes), [Auto config](https://code.claude.com/docs/en/auto-mode-config) |
| 세션 / Sessions | `/fork`·`/subtask`·`/branch`, `/doctor`와 `claude doctor`, 세션 메시징 | [Commands](https://code.claude.com/docs/en/commands), [Messaging](https://code.claude.com/docs/en/cross-session-messaging) |
| 예약 작업 / Scheduling | `/loop`·Desktop·클라우드 Routines의 실행 위치와 수명 | [Scheduled tasks](https://code.claude.com/docs/en/scheduled-tasks) |
| Desktop·Computer Use | 내장 브라우저·패널·CLI 세션 전환, CLI Computer Use 자격과 Preview 구분 | [Desktop](https://code.claude.com/docs/en/desktop), [Computer use](https://code.claude.com/docs/en/computer-use) |
| 제작자 기능 / Author tools | 플러그인 평가, 모델 선택·effort 상한 설정 | [Plugin evals](https://code.claude.com/docs/en/plugin-evals), [Settings](https://code.claude.com/docs/en/settings-reference) |
| Agent Teams | 실험적 기능 표시 유지 / retained experimental label | [Agent teams](https://code.claude.com/docs/en/agent-teams) |

### 배포 / Deployment

- Vercel의 `main` 연동은 검증된 커밋을 요구합니다. 배포 시 서명 검증과 실제 `/ko`·`/en` 반영을 별도로 확인합니다.
- Vercel's `main` integration requires verified commits. Release checks confirm both commit verification and the live `/ko` and `/en` pages.

### 검증 방법 / Verification

- `node scripts/check-content.mjs`: 메타데이터, 양쪽 언어 파일, 본문 내부 링크.
- `node scripts/check-author.mjs`: 실제 Footer의 한국어·영어 서버 렌더에서 제작자와 Threads 링크.
- `node --test scripts/check-guidance.mjs`: 보안 설명 회귀 검사와 본문의 실제 Hook 명령 실행(절대·상대 경로, `..`, 심볼릭 링크, 비보호 경로).
- `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build`.
- 빌드 후 `node scripts/check-rendered.mjs`: 생성된 `/ko`·`/en` HTML의 섹션 ID, 내부 링크, 저자 링크와 기존 인용.

전체 lint에는 이번 콘텐츠 수정과 무관한 기존 `ThemeToggle.tsx`·`useLang.ts`의 `react-hooks/set-state-in-effect` 오류와 `theme-init.js`의 경고가 있습니다. 검증 결과를 보고할 때 전체 lint 통과로 표현하지 않습니다.
