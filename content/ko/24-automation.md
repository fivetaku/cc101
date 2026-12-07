# 24. Headless 모드 & GitHub Actions 자동화

> Claude Code를 사람 없이 자동으로 실행하는 방법을 배웁니다.

---

> 📌 **이 섹션은 두 부분으로 나뉩니다**
> - **Headless 모드** (기본 사용법): 비개발자도 활용할 수 있는 자동화 — 뉴스 요약, 주간 보고서, 파일 일괄 처리 등
> - **GitHub Actions 연동** (개발자 심화): 소프트웨어 개발팀 전용 CI/CD 자동화

---

## 반복 실행: /loop, Desktop, 클라우드 중 무엇을 쓸까?

`claude -p`는 한 번 실행하는 명령입니다. 반복하려면 별도의 일정이 필요합니다.

| 방식 | 실행 위치 | 컴퓨터·세션 조건 | 적합한 작업 |
|------|----------|-----------------|-------------|
| `/loop` | 현재 로컬 세션 | 세션이 실행 중이어야 함 | 작업 중 주기적 상태 확인 |
| Desktop 예약 작업 | 내 컴퓨터 | 컴퓨터와 Desktop이 켜져 있어야 함 | 로컬 파일을 읽는 정기 보고서 |
| 클라우드 예약 작업 (`/schedule`) | 기본적으로 Anthropic 클라우드 | 내 컴퓨터가 꺼져 있어도 실행 | 연결된 저장소의 정기 작업 |

- `/loop`는 최소 1분 간격입니다. Desktop 예약 작업은 Claude에게 대화로 맡기면 1분까지 되지만, 입력 양식으로 만들면 최소 1시간입니다. 클라우드 일정은 최소 1시간 간격입니다. 실행 지연이 있을 수 있으므로 정확한 시각을 보장하는 타이머로 쓰지 마세요.
- 반복 예약 작업과 `/loop`는 세션이 계속 실행 중이면 최대 30일까지 돌고, 끝날 때 알려 줍니다(v2.1.330, 이전 버전에서 만든 작업은 7일). 현재 공식 CLI 문서는 만료되지 않은 고정 일정이 `--resume`/`--continue`로 복원된다고 안내하지만, 버전·하네스에 따라 다릅니다. 동적 루프와 백그라운드 프로세스까지 복원되는 것은 아닙니다.
- Desktop과 클라우드 일정은 대화보다 오래 유지됩니다. 클라우드는 보통 새 저장소 복제본에서 실행하므로 내 로컬 미커밋 파일에 접근하지 않습니다.
- 시간 간격 없이 Claude가 속도를 정하는 `/loop`는 다음 실행을 예약하지 않고 턴이 끝나면 종료됩니다(v2.1.319). `CLAUDE_CODE_LOOP_KEEPALIVE=1`을 설정하면 이렇게 끝난 루프를 약 20분 뒤 한 번 더 실행합니다(계속 깨우는 것은 아닙니다).
- 예약 작업과 `/loop`는 `allowed-tools`나 hooks가 있는 스킬을 실행하기 전에 확인을 받습니다(v2.1.325). 사람 없이 돌리려면 `permissions.allow`에 `Skill(스킬이름)`을 추가하세요.
- 웹(claude.ai/code)의 새 예약 작업 창에서 빈도로 One-time(한 번만)과 Custom(cron 일정)도 고를 수 있습니다(v2.1.334).
- 클라우드 예약 작업은 예전에 Routines라고 불렸습니다. 이제 이름이 "cloud scheduled task"로 통일됐고(v2.1.332), `/routines` 명령도 그대로 작동합니다. Research Preview입니다. 자격·사용량·권한을 확인하고, 발송·배포·유료 API는 별도로 승인하세요.

[공식 예약 작업 비교](https://code.claude.com/docs/en/scheduled-tasks)

## Headless 모드란?

보통 Claude Code는 터미널에서 대화형으로 사용합니다. 사람이 직접 질문하고, Claude가 답하고, 다시 사람이 피드백을 주는 방식이죠.

<strong>Headless 모드</strong>는 사람 없이 Claude Code를 자동으로 실행하는 방식입니다. 스크립트나 CI/CD 파이프라인에서 Claude Code를 프로그램처럼 호출할 수 있습니다.

> **Headless = 사람 없이 자동 실행**

공식 문서에서는 <strong>비대화형(non-interactive) 모드</strong>라고 부릅니다. 이 방식을 프로그래밍 언어(Python·TypeScript)에서 쓸 수 있게 확장한 것이 <strong>Claude Agent SDK</strong>입니다. `-p` 플래그와 대부분의 CLI 옵션을 그대로 쓰지만, 모든 옵션이 `-p`와 함께 되는 것은 아닙니다(예: `--bg`는 오류로 거부). 스크립트·CI에서는 hooks·스킬·MCP·CLAUDE.md 자동 로딩을 건너뛰는 `--bare`를 권장하고, `--max-budget-usd 5.00`처럼 비용 상한을 걸 수 있습니다(`-p` 전용).

---

## 언제 사용하나요?

| 상황 | 예시 |
|------|------|
| **일일 브리핑** | 매일 아침 업계 뉴스 요약 파일 자동 생성 |
| **주간 보고서** | 이번 주 회의록을 읽어서 주간 요약 자동 작성 |
| **파일 배치 처리** | 폴더 내 PDF·문서를 한꺼번에 요약 |
| **콘텐츠 초안** | 아이디어 폴더 읽어서 다음 주 콘텐츠 캘린더 생성 |

<details>
<summary>🖥️ 개발자용 활용 예시</summary>

| 상황 | 예시 |
|------|------|
| CI/CD 파이프라인 (코드 자동 빌드·배포 절차) | PR이 열릴 때마다 자동으로 코드 리뷰 |
| 자동화 스크립트 | 매일 밤 코드 품질 리포트 생성 |
| 배치 처리 | 여러 파일을 한꺼번에 마이그레이션 |
| 반복 작업 | 테스트 실패 시 자동 수정 시도 |

</details>

---

## 기본 사용법

`-p` (또는 `--print`) 플래그를 붙이면 비대화형(non-interactive) 모드로 실행됩니다.

### 가장 간단한 형태

```bash
claude -p "이 프로젝트가 무엇을 하는지 설명해줘"
```

### 도구 권한 허용하기

Claude가 파일을 읽고 저장할 수 있도록 도구를 허용합니다:

```bash
claude -p "~/Downloads의 PDF를 모두 읽어서 요약집.md로 정리해줘" --allowedTools "Read,Glob,Write"
```

> 자동화에서는 꼭 필요한 도구만 허용하세요. 경로를 알고 읽고 쓰는 작업에는 `Read,Write`, 폴더 탐색에는 `Glob` 등을 추가하고, `Bash`(터미널 명령 실행)는 정말 필요할 때만 추가합니다.

### JSON 출력 받기

스크립트에서 결과를 파싱하기 쉽도록 JSON 형식으로 출력할 수 있습니다:

```bash
claude -p "이 프로젝트를 요약해줘" --output-format json
```

출력 형식 옵션:
- `text` (기본값): 일반 텍스트
- `json`: JSON 구조체로 결과 반환 (세션 ID, 메타데이터 포함)
- `stream-json`: 실시간 스트리밍 JSON

### 실용적인 예시: 비개발자 자동화 3가지

**일일 뉴스·업계 동향 요약**:
```bash
claude -p "inputs/ 폴더에 저장된 기사 본문을 읽고 오늘의 업계 뉴스 요약을 daily/brief_오늘날짜.md로 저장해줘" \
  --allowedTools "Read,Glob,Write"
```

**주간 액션아이템 취합**:
```bash
claude -p "meetings/ 폴더의 지난 7일 회의록을 읽고 미완료 액션아이템만 표로 정리해서 weekly/this-week.md로 저장해줘" \
  --allowedTools "Read,Glob,Write"
```

**콘텐츠 캘린더 초안 생성**:
```bash
claude -p "ideas/ 폴더를 읽고 다음 주 평일 5일치 콘텐츠 캘린더를 만들어 drafts/next-week.md로 저장해줘" \
  --allowedTools "Read,Glob,Write"
```

<details>
<summary>🖥️ 개발자용 예시: 자동 커밋</summary>

```bash
claude -p "스테이징된 변경 사항을 검토하고 적절한 커밋 메시지로 커밋해줘" \
  --allowedTools "Bash(git diff *),Bash(git log *),Bash(git status *),Bash(git commit *)"
```

</details>

### 대화 이어가기

```bash
# 첫 번째 요청
claude -p "이 폴더의 문서들을 분석해줘"

# 이전 대화 이어서
claude -p "그 중에서 핵심 결론 부분만 따로 모아줘" --continue
```

---

<details>
<summary>🖥️ 개발자용: GitHub Actions & GitLab CI/CD 자동화</summary>

## GitHub Actions 연동

GitHub Actions는 PR 생성, 코드 푸시, 이슈 등록 등 GitHub 이벤트에 반응하여 자동으로 작업을 실행하는 서비스입니다. Claude Code를 여기에 연동하면 AI 기반 자동화가 가능합니다.

### 공식 액션 소개

Anthropic이 공식으로 제공하는 GitHub Action이 있습니다:

- **저장소**: [github.com/anthropics/claude-code-action](https://github.com/anthropics/claude-code-action)
- **버전**: `anthropics/claude-code-action@v1`

### 빠른 시작

Claude Code 터미널에서 다음 명령어를 실행하면 설정을 자동으로 안내해줍니다:

```
/install-github-app
```

> 저장소 관리자 권한이 필요합니다.

### 수동 설정 방법

1. **Claude GitHub 앱 설치**: [github.com/apps/claude](https://github.com/apps/claude)에서 저장소에 앱을 설치합니다.

2. **인증 시크릿 등록**: 저장소 Settings → Secrets에 `ANTHROPIC_API_KEY`(API 키)를 추가합니다. Claude 구독(Pro·Max 등)을 쓴다면 로컬에서 `claude setup-token`으로 만든 토큰을 `CLAUDE_CODE_OAUTH_TOKEN`으로 등록하고, 워크플로에서는 `anthropic_api_key` 대신 `claude_code_oauth_token: ${{ secrets.CLAUDE_CODE_OAUTH_TOKEN }}`을 씁니다.

3. **워크플로우 파일 추가**: `.github/workflows/` 폴더에 YAML 파일을 만듭니다.

---

### 예시 1: @claude 멘션으로 PR 리뷰 자동화

PR 댓글이나 이슈에 `@claude`를 멘션하면 Claude가 자동으로 응답합니다.

```yaml
name: Claude Code
on:
  issue_comment:
    types: [created]
  pull_request_review_comment:
    types: [created]

jobs:
  claude:
    runs-on: ubuntu-latest
    permissions:
      contents: write
      pull-requests: write
      issues: write
      id-token: write
      actions: read
    steps:
      - uses: actions/checkout@v6
        with:
          fetch-depth: 1
      - uses: anthropics/claude-code-action@v1
        with:
          anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}
          # @claude 멘션에 자동으로 응답
```

사용 예시:
```
@claude 이 PR의 보안 취약점을 검토해줘
@claude 이 함수에 엣지 케이스가 있는지 확인해줘
@claude 이 이슈를 기반으로 기능을 구현해줘
```

---

### 예시 2: PR이 열릴 때 자동 코드 리뷰

```yaml
name: 코드 리뷰
on:
  pull_request:
    types: [opened, synchronize]

jobs:
  review:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pull-requests: read
      issues: read
      id-token: write
    steps:
      - uses: actions/checkout@v6
        with:
          fetch-depth: 1
      - uses: anthropics/claude-code-action@v1
        with:
          anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}
          plugin_marketplaces: "https://github.com/anthropics/claude-plugins-official.git"
          plugins: "code-review@claude-plugins-official"
          prompt: "/code-review:code-review --comment ${{ github.repository }}/pull/${{ github.event.pull_request.number }}"
          claude_args: '--allowedTools "mcp__github_inline_comment__create_inline_comment"'
```

`--comment`가 없으면 리뷰를 PR에 올리지 않고 워크플로 실행 로그에만 남깁니다. 워크플로 파일 없이 모든 PR을 자동 리뷰하려면 별도 제품인 [Code Review](https://code.claude.com/docs/en/code-review)를 쓸 수 있습니다.

---

### 예시 3: 스케줄 기반 코드 분석

```yaml
name: 일일 리포트
on:
  schedule:
    - cron: "0 9 * * *"  # 매일 오전 9시

jobs:
  report:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      issues: read
      id-token: write
    steps:
      - uses: anthropics/claude-code-action@v1
        with:
          anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}
          prompt: "어제의 커밋과 열린 이슈를 요약해줘"
          claude_args: |
            --model sonnet
            --allowedTools "mcp__github__list_commits,mcp__github__list_issues"
```

스킬이 아닌 일반 문장 프롬프트는 `claude_args`의 `--allowedTools`로 허용해 주기 전까지 셸이나 GitHub API에 접근하지 못합니다. 위 예시는 GitHub MCP 도구로 커밋·이슈를 읽으므로 `actions/checkout`을 생략했습니다.

---

### 워크플로우 파라미터 설명

```yaml
- uses: anthropics/claude-code-action@v1
  with:
    anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}  # API 키 또는 아래 OAuth 토큰 중 하나
    prompt: "작업 지시사항"        # 선택 (없으면 @claude 멘션에 반응)
    claude_args: "--max-turns 10"  # 선택 (추가 CLI 인자)
```

| 파라미터 | 설명 | 필수 여부 |
|---------|------|----------|
| `anthropic_api_key` | Anthropic API 키 | 둘 중 하나 필수 |
| `claude_code_oauth_token` | 구독용 토큰 (`claude setup-token`으로 생성) | 둘 중 하나 필수 |
| `prompt` | Claude에게 전달할 지시사항 | 선택 |
| `claude_args` | 추가 CLI 인자 (`--max-turns`, `--model` 등) | 선택 |
| `trigger_phrase` | 트리거 구문 (기본값: `@claude`) | 선택 |

---

## GitLab CI/CD 연동 (간략)

GitLab을 사용한다면 `.gitlab-ci.yml`에 Claude Code 작업을 추가할 수 있습니다.

> GitLab 연동은 현재 베타 단계입니다.

```yaml
stages:
  - ai

claude:
  stage: ai
  image: node:24-alpine3.21
  rules:
    - if: '$CI_PIPELINE_SOURCE == "web"'
  before_script:
    - apk add --no-cache git curl bash
    - curl -fsSL https://claude.ai/install.sh | bash
  script:
    - claude -p "${AI_FLOW_INPUT:-'변경 사항을 검토하고 개선사항을 제안해줘'}"
      --permission-mode acceptEdits
      --allowedTools "Bash Read Edit Write"
```

GitLab CI/CD 변수에 `ANTHROPIC_API_KEY`를 등록하는 것을 잊지 마세요.

</details>

---

## ⚠️ 비용 주의사항

자동화는 **토큰 소모가 매우 큽니다**.

- CI/CD 파이프라인은 사람의 감독 없이 실행되므로 비용이 예상보다 빠르게 쌓일 수 있습니다.
- `--max-turns` 옵션으로 최대 반복 횟수를 제한하세요.
- 워크플로우에 타임아웃을 설정하세요.
- 불필요한 트리거를 줄이세요.

```yaml
claude_args: "--max-turns 5 --model sonnet"
```

**API 비용 외에 GitHub Actions 실행 시간 비용도 발생합니다** (GitHub Actions 무료 한도를 초과할 경우).

---

## 보안 주의사항

- **API 키를 코드에 직접 넣지 마세요.** 항상 GitHub Secrets를 사용하세요.

```yaml
# 올바른 방법
anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}

# 절대 하지 말 것
anthropic_api_key: "sk-ant-api03-..."
```

- Claude의 제안을 머지하기 전에 항상 검토하세요.
- 액션 권한은 필요한 것만 허용하세요.

---

## 입문자에게

> **이 기능은 지금 당장 필요하지 않습니다.**

Headless 모드와 GitHub Actions 연동은 Claude Code를 어느 정도 익힌 후에 도입하는 것이 좋습니다. 기본 사용법, CLAUDE.md 설정, 그리고 MCP 연동을 먼저 익히고 나서 자동화를 고려하세요.

지금은 "이런 것도 가능하구나"라고 알아두는 것으로 충분합니다.

---

## 핵심 정리

```
Headless 모드: claude -p "작업내용" --output-format json
GitHub Actions: anthropics/claude-code-action@v1
트리거: @claude 멘션 또는 자동 프롬프트
비용 제어: --max-turns, 타임아웃, 모델 선택
보안: API 키는 반드시 Secrets 사용
```
