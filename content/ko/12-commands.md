# 12. 명령어 모음

> Claude Code를 쓸 때 알아야 할 명령어들을 한눈에 정리했습니다.

---

## 명령어 세 가지 종류

Claude Code의 명령어는 크게 세 가지로 나뉩니다.

| 종류 | 어디서 입력? | 예시 |
|------|-------------|------|
| **CLI 명령어** | 터미널 (Claude Code 밖) | `claude`, `claude --version` |
| **슬래시 명령어** | 대화 중 (Claude Code 안) | `/help`, `/compact` |
| **키보드 단축키** | 대화 중 | `Ctrl+C`, `Shift+Enter` |

---

## CLI 명령어 (터미널에서 입력)

Claude Code를 시작하거나 제어하는 명령어입니다. 터미널에서 입력합니다.

### 기본 실행 명령어

| 명령어 | 설명 | 예시 |
|--------|------|------|
| `claude` | 대화형 모드 시작 | `claude` |
| `claude "질문"` | 바로 질문하며 시작 | `claude "이 프로젝트 설명해줘"` |
| `claude -p "질문"` | 답변만 출력하고 종료 (자동화에 유용) | `claude -p "이 함수 설명해줘"` |
| `claude -c` | 현재 폴더의 가장 최근 대화 이어서 시작 | `claude -c` |
| `claude --version` 또는 `claude -v` | 설치된 버전 확인 | `claude -v` |
| `claude --help` | 도움말 보기 | `claude --help` |
| `claude update` | 최신 버전으로 업데이트 | `claude update` |
| `claude purge [경로]` | 이 컴퓨터에 있는 프로젝트의 Claude Code 기록(대화 기록, 프롬프트 기록 등) 삭제. `--dry-run`으로 미리보기 (v2.1.288, 옛 이름 `claude project purge`) | `claude purge ~/work/repo --dry-run` |

### 모델 지정 실행

```bash
# 모델 별칭으로 시작 (별칭을 쓰면 제공자·관리자 설정에 따라 연결 모델이 달라질 수 있습니다)
claude --model opus
claude --model sonnet
claude --model haiku
claude --model fable   # 가장 강력한 상위 모델 (플랜에 따라 사용 가능)
```

### 유용한 시작 옵션

```bash
# Plan Mode로 시작 (파일 수정 없이 계획만)
claude --permission-mode plan

# 세션 이름으로 이어서 시작
claude --resume 세션이름

# 이전 대화 목록에서 선택해서 이어서 시작
claude --resume
```

> **팁**: 처음엔 그냥 `claude`만 입력해서 시작하면 됩니다. 나머지는 필요할 때 배워도 늦지 않습니다.

---

## 슬래시 명령어 (대화 중 입력)

Claude Code와 대화하는 도중에 `/`로 시작하는 명령어를 입력하면 특별한 기능을 사용할 수 있습니다.

### 자주 쓰는 슬래시 명령어

| 명령어 | 설명 |
|--------|------|
| `/help` | 사용 가능한 명령어 전체 목록 보기. `/help 명령어`로 특정 명령 사용법 보기(v2.1.326), 목록 안에서 검색 가능(v2.1.336) |
| `/compact` | 대화 내용 압축 (긴 세션에서 필수!) |
| `/clear` | 대화 초기화 (완전히 새로 시작). 이전 대화는 `/resume`으로 다시 열 수 있음 |
| `/usage` | 세션 비용 + 플랜 사용량 + 활동 통계 확인 (`/cost`, `/stats`는 이 명령어의 별칭) |
| `/model` | 사용 중인 AI 모델 변경 |
| `/permissions` | 권한 설정 확인 및 관리 |
| `/memory` | CLAUDE.md 메모리 파일 편집 |
| `/quit` 또는 `/exit` | Claude Code 종료 |
| `/plan` | Plan Mode 진입 |
| `/init` | 프로젝트에 CLAUDE.md 파일 생성 |
| `/doctor` (`/checkup`) | 설정 진단과 개선 제안. 변경 전 확인 요청. `/doctor prompt-audit`는 CLAUDE.md 등 지시 파일 점검 |
| `/effort` | 사고 깊이(effort) 조절. Ultracode는 여기서 따로 켜고 끔(Tab 또는 `/effort ultracode on`, v2.1.284) |
| `/tasks` (`/bashes`) | 백그라운드 작업 보기·관리. 예약 작업, `/loop`, goal, 포크도 함께 표시 (v2.1.329) |
| `/code-review` | 브랜치 변경 사항의 버그와 CLAUDE.md 위반 찾기 (v2.1.328) |
| `/simplify` | 재사용·단순화·효율 정리 거리를 찾아 고침 (버그는 찾지 않음) |
| `/mcp` | MCP 서버 연결 관리. `/mcp reconnect all`로 실패한 서버 한꺼번에 재연결 (v2.1.284) |
| `/theme` | 색상 테마 변경 |
| `/branch [이름]` | 현재 대화를 복제해 독립 분기 생성 — 원본은 `/resume`으로 복귀 가능 (실험에 유용) |
| `/fork 지시내용` | 현재 대화를 별도 백그라운드 세션으로 복사 |
| `/context` | 컨텍스트 창 토큰 사용량 시각화 |
| `/rename [이름]` | 세션에 이름 붙이기 (`--resume 이름`으로 재개) |
| `/resume [세션]` | 이전 대화를 ID·이름으로 재개하거나 목록에서 골라 재개 |
| `/btw [질문]` | 대화 기록에 남기지 않고 현재 세션에 대해 곁가지 질문 |
| `/feedback` | Anthropic에 피드백/버그 리포트 전송 (`/bug`도 같은 명령) |
| `/login` | Anthropic 계정 로그인 |
| `/logout` | Anthropic 계정 로그아웃 |
| `/rewind` (`/checkpoint`, `/undo`) | 대화와 코드를 이전 시점으로 되돌리거나, 고른 메시지부터 요약 |

### 슬래시 명령어 사용법

```
> /compact
→ 대화 내용을 요약해서 컨텍스트를 줄여줍니다

> /compact 코드 변경 사항 위주로 정리해줘
→ 압축 방향을 직접 지정할 수 있습니다

> /model
→ 모델 선택 화면이 나타납니다
```

> **팁**: 대화창에서 `/`만 입력하면 사용 가능한 명령어 목록이 자동완성으로 나타납니다.

---

## 대화 분기 & 실험 전략

대화 중간에 방향을 바꾸거나 위험한 실험을 안전하게 시도할 때 활용할 수 있는 기능들입니다.

### `/branch` — 원본 유지하며 실험하기

현재 대화를 복제한 분기로 전환합니다. 복잡한 리팩토링이나 구조적인 변경을 시도하기 전에 분기를 만들어두면, 실패해도 `/resume`으로 원본 대화로 돌아올 수 있습니다.

```
> /branch 실험용
→ 현재 대화 상태 그대로 분기로 전환
→ 원본 대화는 그대로 보존 (/resume으로 복귀)
```

**이럴 때 써보세요**
- 여러 구현 방법 중 하나를 먼저 시험해보고 싶을 때
- "이렇게 고치면 어떨까" 싶은데 실패가 걱정될 때
- 같은 문제를 서로 다른 접근으로 비교해보고 싶을 때

### `/fork` — 대화를 물려받은 백그라운드 도우미

현재 대화를 복사한 **별도 백그라운드 세션**을 시작하고, 나는 여기서 계속 작업합니다. 프롬프트를 주면 바로 작업하고, 생략하면 agent view에서 지시를 기다립니다. 현재 대화로 결과를 돌려주는 서브에이전트가 필요하면 `/subtask`를 사용하세요.

```
> /fork 지금까지 논의한 내용을 문서로 정리해줘
→ 백그라운드에서 별도 진행, 나는 계속 작업
→ agent view에서 복사된 세션의 진행과 결과 확인
```

`/branch`는 내가 직접 분기로 갈아타는 것이고, `/fork`는 분기를 다른 일꾼에게 맡기는 것입니다.

### `/context` — 컨텍스트 사용량 확인

```
> /context
→ [■■■■■■■□□□] 70% 사용 중
```

현재 대화가 컨텍스트 창의 몇 %를 차지하는지 시각적으로 보여줍니다. 80% 이상 차면 `/compact`(압축)나 `/clear`(초기화)를 고려하세요.

### `/rename` — 세션 이름 붙이기

중요한 작업 세션에 이름을 붙여두면 나중에 쉽게 재개할 수 있습니다.

```
> /rename 경쟁사-리서치-2월

# 나중에 터미널에서 이어서 시작
$ claude --resume 경쟁사-리서치-2월
```

---

## 키보드 단축키

대화 도중 손가락 몇 개로 빠르게 제어할 수 있습니다.

### 핵심 단축키

| 단축키 | 설명 |
|--------|------|
| `Ctrl+C` | 현재 작업 취소 (Claude가 뭔가 하는 도중에 멈추고 싶을 때) |
| `Ctrl+D` | Claude Code 종료 |
| `Ctrl+L` | 화면 다시 그리기 (입력 내용과 대화 기록은 유지됨, 화면이 깨졌을 때) |
| `Ctrl+R` | 이전에 입력한 명령어 검색 |
| `Ctrl+G` | 현재 입력 중인 내용을 외부 텍스트 에디터에서 편집 |
| `Ctrl+T` | Claude의 할 일 체크리스트 보기/숨기기 (백그라운드 작업은 `/tasks`) |

### 입력 관련 단축키

| 단축키 | 설명 |
|--------|------|
| `Shift+Enter` | 줄바꿈 (긴 지시사항 여러 줄로 입력할 때) |
| `Option+Enter` (macOS) | 줄바꿈 (터미널에서 Option을 Meta로 설정한 경우) |
| `Ctrl+J` | 줄바꿈 (설정 없이 모든 터미널에서 작동) |
| `\` + `Enter` | 줄바꿈 (모든 터미널에서 작동) |
| `↑` / `↓` 화살표 | 이전/다음 명령어 탐색 |
| `Esc` + `Esc` (두 번) | 되감기 메뉴 열기 — 시점을 골라 대화/코드 복원 (입력창이 비어 있을 때) |

### 모드 전환 단축키

| 단축키 | 설명 |
|--------|------|
| `Shift+Tab` | 사용 가능한 권한 모드 선택 (계정·모델에 따라 다름) |
| `Option+P` (macOS) / `Alt+P` | 모델 변경 |
| `Option+T` (macOS) / `Alt+T` | 지원 모델에서 사고 모드 전환 (Opus 5.5는 끌 수 없음) |
| `Ctrl+B` | 실행 중인 작업을 백그라운드로 전환 |

> **macOS 참고**: `Option+P` 등 Option 조합 단축키는 터미널에서 Option 키를 Meta로 설정해야 동작합니다 (iTerm2: Settings → Profiles → Keys → Option key를 "Esc+"로). `Option+T`는 최신 버전에서 설정 없이도 동작합니다.

---

## 초보자가 자주 쓰는 명령어 TOP 5

막 시작했다면 이 다섯 개만 외워도 충분합니다.

### 1. `/compact` — 가장 중요한 명령어

```
> /compact
```

대화가 길어지면 Claude가 느려지거나 오래된 내용을 잊어버립니다. 이럴 때 `/compact`를 입력하면 대화를 압축해서 속도를 회복합니다. **긴 작업 중간중간에 습관적으로 사용하세요.**

### 2. `Ctrl+C` — 멈추고 싶을 때

Claude가 엉뚱한 방향으로 가고 있을 때, 또는 실수로 위험한 명령을 허가했을 때 즉시 멈춥니다.

### 3. `/clear` — 새로 시작할 때

```
> /clear
```

완전히 다른 주제로 넘어갈 때 사용합니다. 현재 대화 컨텍스트를 비웁니다. 저장된 세션 기록 전체를 삭제하는 명령은 아닙니다.

### 4. `Shift+Enter` — 긴 지시사항 입력

한 줄로 다 쓰기 어려운 긴 요청은 `Shift+Enter`로 줄바꿈하면서 입력하세요.

```
(Shift+Enter로 여러 줄 입력 예시)
로그인 페이지를 만들어줘.
- 이메일과 비밀번호 필드
- 비밀번호 보기/숨기기 버튼
- 로그인 버튼 (로딩 상태 포함)
```

### 5. `/usage` — 사용량 확인

```
> /usage
```

세션 비용, 플랜 사용량 한도, 활동 통계를 한 화면에서 확인합니다. `/cost`와 `/stats`를 입력해도 같은 화면이 열립니다. 구독 사용자는 상단의 세션 비용(달러 표시)은 참고용이고, 플랜 사용량 바를 보면 됩니다.

---

<details>
<summary>🖥️ 개발자용: 터미널 Alias 설정 (단축 명령어)</summary>

매번 긴 명령어를 입력하는 대신, 짧은 alias를 등록해두면 훨씬 편합니다.

### macOS / Linux (zsh)

`~/.zshrc` 파일에 추가:

```bash
alias cc='claude'
alias ccp='claude --permission-mode plan'
alias ccr='claude --resume'
```

추가 후 적용:

```bash
source ~/.zshrc
```

### Windows (PowerShell)

`$PROFILE` 파일에 추가:

```powershell
function cc { claude @args }
function ccp { claude --permission-mode plan @args }
function ccr { claude --resume @args }
```

PowerShell을 재시작하면 적용됩니다.

### 각 Alias 설명

| 명령어 | 의미 | 사용 시점 |
|--------|------|----------|
| `cc` | 기본 실행 | 항상 |
| `ccp` | Plan Mode 시작 | 변경 전에 계획 검토 |
| `ccr` | 세션 선택 후 재개 | 이전 작업 이어서 |

> ⚠️ **주의**: `--dangerously-skip-permissions`는 파일 수정, 명령어 실행 등 모든 권한 확인을 자동으로 승인합니다. 일상적인 단축 명령에 넣지 마세요. 필요한 경우에도 컨테이너·VM 등 별도 격리 환경에서만 검토하세요.

</details>

---

## 빠른 참고표

```
터미널 입력:
  claude                    → 시작
  claude -v                 → 버전 확인
  claude --help             → 도움말
  claude -c                 → 마지막 세션 이어서
  claude --resume [이름]    → 이름 붙인 세션 재개
  claude --add-dir [경로]   → 추가 디렉토리 포함
  claude purge [경로]       → 이 컴퓨터의 프로젝트 기록 삭제

Alias (설정 후):
  cc                        → claude (기본)
  ccp                       → Plan Mode 시작
  ccr                       → 이전 세션 선택·재개

대화 중 입력:
  /help               → 전체 명령어 목록 (/help 명령어 → 사용법)
  /compact            → 대화 압축 (자주 쓰기!)
  /clear              → 대화 초기화
  /branch [이름]       → 대화 분기 생성 (원본 보존)
  /fork 지시내용       → 백그라운드 분기 작업
  /context            → 컨텍스트 사용량 확인
  /usage              → 비용·사용량 확인 (/cost, /stats 동일)
  /model              → 모델 변경
  /effort             → 사고 깊이 조절 (Ultracode 켜고 끄기)
  /tasks              → 백그라운드 작업 보기
  /code-review        → 버그 리뷰 (정리는 /simplify)
  /rename [이름]       → 세션 이름 붙이기
  /feedback           → 피드백·버그 리포트 전송
  /quit               → 종료

키보드 단축키:
  Ctrl+C              → 작업 취소
  Ctrl+D              → 종료
  Ctrl+B              → 실행 중 작업 백그라운드 전환
  Shift+Enter         → 줄바꿈
  ↑↓ 화살표           → 이전 명령어 탐색
  Esc Esc             → 되감기 메뉴 (입력창 빈 상태에서)
```


> **버전 차이:** `/fork`의 별도 세션 동작은 v2.1.212 이상 기준입니다. v2.1.161–211 또는 agent view를 끈 환경에서는 fork 서브에이전트로 동작합니다. v2.1.221부터는 제자리 편집 예외를 제외하고 코드 변경 전에 별도 worktree를 만들도록 지시합니다. `/branch`는 대화 분기이지 파일 변경의 자동 격리나 복구가 아닙니다.

`/doctor`는 이제 진단 후 변경을 제안하는 스킬이며, 터미널의 `claude doctor`는 읽기 전용 설치 진단입니다. [공식 명령어 문서](https://code.claude.com/docs/en/commands)
