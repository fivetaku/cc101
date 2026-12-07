# 19. Hooks — 내 작업을 지키는 안전장치

> AI가 `rm -rf`를 실행하거나 `git push --force`로 히스토리를 날려버리면? Hooks를 설정하면 **그런 일이 절대 일어나지 않습니다.**

---

## 왜 Hooks가 필요한가?

Claude Code는 강력합니다. 파일을 만들고, 수정하고, 삭제하고, Git 명령어를 실행합니다. 그런데 바이브코딩 중에 이런 일이 실제로 일어납니다:

- `rm -rf` 한 방에 프로젝트 폴더가 사라짐
- `git reset --hard`로 커밋하지 않은 작업이 통째로 날아감
- `git push --force`로 팀원의 코드가 덮어씌워짐
- `DROP TABLE`로 데이터베이스가 날아감

**Hooks는 이런 위험한 명령어를 Claude가 실행하기 전에 자동으로 차단합니다.** LLM의 "판단"에 의존하는 게 아니라, 코드로 100% 확실하게 막는 겁니다.

---

## Hooks란?

<strong>Hooks</strong>는 Claude Code의 특정 이벤트가 발생할 때 자동으로 실행되는 셸 커맨드입니다.

| 이벤트 | 발생 시점 | 주요 용도 |
|--------|----------|----------|
| `PreToolUse` | 도구 실행 **직전** | 위험한 명령어 차단 |
| `PostToolUse` | 도구가 **성공한** 직후 (실패 시엔 `PostToolUseFailure`) | 자동 포매팅, 로그 기록 |
| `Stop` | Claude가 응답 완료 시 | 완료 알림 |
| `Notification` | Claude가 알림 보낼 때 | 데스크탑 알림 |
| `SessionStart` | 세션 시작/재개 시 | 컨텍스트 주입 |
| `UserPromptSubmit` | 프롬프트 제출 시 | 입력 전처리 |
| `PreCompact` | 컨텍스트 압축 전 | 중요 정보 보존 |
| `PreSkillShellCommand` | 스킬·명령이 로드되며 셸 명령을 실행하기 직전 (v2.1.332) | 스킬 안의 셸 명령 차단 (`PreToolUse`는 이 명령에 발동하지 않음) |
| `Interrupt` | 턴이 중단될 때 (v2.1.335) | 사람·다른 세션·시스템 중 누가 멈췄는지 확인 |

> 핵심: `exit 0` = 허용, `exit 2` = **차단** (stderr 메시지가 Claude에게 전달됨)
>
> 위 표는 입문용으로 자주 쓰는 이벤트만 추린 것입니다. 전체 이벤트 목록(30개 이상)은 [공식 Hooks 문서](https://code.claude.com/docs/en/hooks)를 참고하세요.

세션 전체에서 각 이벤트가 언제 발생하는지 한눈에 보면:

<img src="/images/hooks-lifecycle.svg" alt="세션 시작부터 종료까지 Hook 이벤트가 발생하는 시점을 나타낸 수명주기 다이어그램" style={{width:'100%', maxWidth:'560px', display:'block', margin:'1rem auto', borderRadius:'12px'}} />

*이미지 출처: [Claude Code 공식 문서](https://code.claude.com/docs)*

---

## 설정 위치

| 위치 | 범위 | 공유 가능 |
|------|------|----------|
| `~/.claude/settings.json` | 내 모든 프로젝트 | 아니오 |
| `.claude/settings.json` | 현재 프로젝트 | 예 (Git 커밋) |
| `.claude/settings.local.json` | 현재 프로젝트 | 아니오 |

> `/hooks` 커맨드는 설정된 Hook을 (어느 설정 파일·플러그인에서 왔는지와 함께) 보여주는 읽기 전용 화면입니다. 설정은 아래 예시처럼 설정 파일을 직접 고쳐서 하고, 실행 중에 고친 내용도 보통 자동으로 반영됩니다.

---

## 필수 Hook 1: Safety Hook — 위험한 명령어 자동 차단

**이 Hook 하나만 설정해도 대부분의 사고를 막을 수 있습니다.**

### Step 1: 스크립트 파일 생성

`~/.claude/hooks/block_dangerous.py` 파일을 만드세요:

```python
#!/usr/bin/env python3
"""위험한 명령어를 자동 차단하는 Safety Hook"""
import json, re, sys

BLOCKED_PATTERNS = [
    # 파일 삭제 차단 — rm 대신 trash 사용 (휴지통으로 이동, 복구 가능)
    # ⚠️ 이 패턴은 "rm"이라는 글자가 들어간 명령을 전부 막는 강한 규칙입니다.
    #    검색 명령 안의 rm 문자열, 스크립트 내부의 정상적인 rm까지 차단될 수 있으니
    #    불편하면 패턴을 좁히거나 이 줄만 빼세요.
    (r"\brm\s+", "rm 대신 trash를 사용하세요 (brew install trash)"),
    (r"\bunlink\s+", "unlink 대신 trash를 사용하세요"),

    # Git 히스토리 파괴 차단
    (r"git\s+reset\s+--hard", "git reset --hard는 커밋하지 않은 작업을 삭제합니다"),
    (r"git\s+push\s+.*--force", "git push --force는 원격 히스토리를 덮어씁니다"),
    (r"git\s+push\s+.*-f\b", "git push -f는 원격 히스토리를 덮어씁니다"),
    (r"git\s+clean\s+-.*f", "git clean -f는 추적되지 않은 파일을 영구 삭제합니다"),
    (r"git\s+checkout\s+\.\s*$", "git checkout .은 모든 변경사항을 삭제합니다"),
    (r"git\s+stash\s+drop", "git stash drop은 스태시를 영구 삭제합니다"),
    (r"git\s+branch\s+-D", "git branch -D는 브랜치를 강제 삭제합니다"),

    # 데이터베이스 파괴 차단
    (r"DROP\s+(DATABASE|TABLE)", "DROP은 데이터를 영구 삭제합니다"),
    (r"TRUNCATE\s+TABLE", "TRUNCATE는 모든 데이터를 삭제합니다"),
]

data = json.load(sys.stdin)
if data.get("tool_name") != "Bash":
    sys.exit(0)

command = data.get("tool_input", {}).get("command", "")
for pattern, reason in BLOCKED_PATTERNS:
    if re.search(pattern, command, re.IGNORECASE):
        print(f"차단됨: {reason}", file=sys.stderr)
        sys.exit(2)

sys.exit(0)
```

### Step 2: 실행 권한 부여

터미널에서 실행하세요:

```bash
chmod +x ~/.claude/hooks/block_dangerous.py
```

### Step 3: Hook 등록

`~/.claude/settings.json`에 추가하세요:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "python3 ~/.claude/hooks/block_dangerous.py"
          }
        ]
      }
    ]
  }
}
```

> ⚠️ 훅 스크립트 경로가 틀렸거나 스크립트가 오류로 죽으면, 기본적으로는 **차단되지 않고 명령이 그대로 실행됩니다.** 실패하거나 시간이 초과될 때도 막고 싶다면 훅에 `"onFailure": "block"`을 추가하세요 (v2.1.295).
>
> ```json
> {
>   "type": "command",
>   "command": "python3 ~/.claude/hooks/block_dangerous.py",
>   "onFailure": "block"
> }
> ```

### 동작 원리

Claude가 `rm -rf node_modules`를 실행하려고 하면:

1. `PreToolUse` 이벤트 발생 → `block_dangerous.py` 실행
2. 명령어가 `rm` 패턴에 매치됨
3. `exit 2`로 **차단** + "rm 대신 trash를 사용하세요" 메시지 전달
4. Claude가 메시지를 받고 `trash node_modules`로 대안 실행

<img src="/images/hook-resolution.svg" alt="여러 훅이 실행됐을 때 차단·허용 결과가 합쳐져 최종 결정되는 과정" style={{width:'100%', borderRadius:'12px', margin:'1rem 0'}} />

*이미지 출처: [Claude Code 공식 문서](https://code.claude.com/docs)*

> <strong>trash</strong>는 파일을 휴지통으로 보내서 실수해도 복구할 수 있습니다. `brew install trash` (macOS) 또는 `npm install -g trash-cli`로 설치하세요.

### 차단 패턴을 더 추가하고 싶다면

`BLOCKED_PATTERNS` 리스트에 원하는 패턴을 추가하면 됩니다:

```python
# 예: chmod 777 차단
(r"chmod\s+777", "chmod 777은 보안상 위험합니다"),

# 예: 프로덕션 서버 SSH 차단
(r"ssh\s+.*prod", "프로덕션 서버 접근이 차단되었습니다"),
```

---

## 필수 Hook 2: 완료 알림

Claude가 작업을 끝내면 소리로 알려줍니다. 바이브코딩 중 다른 창을 보고 있어도 놓치지 않습니다.

### macOS — 시스템 사운드

```json
{
  "hooks": {
    "Stop": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "afplay /System/Library/Sounds/Glass.aiff"
          }
        ]
      }
    ],
    "Notification": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "afplay /System/Library/Sounds/Frog.aiff"
          }
        ]
      }
    ]
  }
}
```

> `Stop`과 `Notification`에 <strong>다른 소리</strong>를 쓰면 "끝남" vs "확인 필요"를 소리만으로 구분할 수 있습니다.

> `Notification`의 `matcher`에 알림 종류를 적어 골라 받을 수 있습니다. `permission_prompt`(권한 요청 후 약 6초 동안 입력이 없을 때), `idle_prompt`(응답이 끝나고 약 60초 동안 입력이 없을 때) 등입니다. 권한 요청 즉시 알림을 받으려면 `PermissionRequest` 이벤트를 쓰세요.

사용 가능한 macOS 시스템 사운드 확인:

```bash
ls /System/Library/Sounds/
```

### macOS — 데스크탑 알림 팝업

소리 대신 (또는 함께) 화면에 알림 팝업을 띄울 수도 있습니다:

```json
{
  "type": "command",
  "command": "osascript -e 'display notification \"작업이 완료되었습니다\" with title \"Claude Code\"'"
}
```

> 알림이 안 뜬다면: `osascript` 알림은 '스크립트 편집기' 앱을 거치는데, 이 앱에 알림 권한이 없으면 오류 없이 조용히 실패합니다. 터미널에서 `osascript -e 'display notification "test"'`를 한 번 실행한 뒤, **시스템 설정 > 알림**에서 '스크립트 편집기'의 알림을 켜세요.

### Linux

```json
{
  "type": "command",
  "command": "notify-send 'Claude Code' '작업이 완료되었습니다'"
}
```

---

## 두 Hook을 합쳐서 설정하기

Safety Hook + 완료 알림을 하나의 `settings.json`에 합치면 이렇습니다:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "python3 ~/.claude/hooks/block_dangerous.py"
          }
        ]
      }
    ],
    "Stop": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "afplay /System/Library/Sounds/Glass.aiff"
          }
        ]
      }
    ],
    "Notification": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "afplay /System/Library/Sounds/Frog.aiff"
          }
        ]
      }
    ]
  }
}
```

> 이미 `settings.json`에 다른 설정이 있다면, `hooks` 키만 추가하거나 병합하세요. `/hooks` 커맨드로 확인할 수 있습니다.

---

<details>
<summary>더 알아보기: 추가 Hook 활용 예시</summary>

### 민감 폴더 보호

프로젝트 루트의 `customers/`, `invoices/`에 대한 **Edit·Write 호출**을 차단하는 예시입니다. `python3`가 필요하며, 절대·상대 경로와 `..`·심볼릭 링크를 정규화해 비교합니다. 실행 환경의 `CLAUDE_PROJECT_DIR`를 기준으로 보호 폴더를 정합니다.

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "python3 -c 'import json, os, sys; from pathlib import Path; data = json.load(sys.stdin); cwd = Path(data.get(\"cwd\") or os.getcwd()); root = Path(os.environ.get(\"CLAUDE_PROJECT_DIR\") or cwd).resolve(); raw = Path(data[\"tool_input\"][\"file_path\"]); target = (raw if raw.is_absolute() else cwd / raw).resolve(); protected = [(root / name).resolve() for name in (\"customers\", \"invoices\")]; blocked = any(target == folder or folder in target.parents for folder in protected); sys.stderr.write(\"Blocked: sensitive folder\\n\" if blocked else \"\"); sys.exit(2 if blocked else 0)' || exit 2"
          }
        ]
      }
    ]
  }
}
```

> 이 Hook은 Bash·MCP·다른 편집 도구의 쓰기를 막지 않으며, 경로 검사와 실제 쓰기 사이에 경로가 바뀌는 경우도 통제하지 못합니다. OS 보안 경계가 아니라 보조 장치입니다. 실제 보호에는 실행 권한·샌드박스·격리를 함께 사용하세요. 명령 오류도 차단으로 처리하므로 먼저 테스트용 폴더에서 확인하세요.

### 세션 시작 시 업무 컨텍스트 자동 주입

```json
{
  "hooks": {
    "SessionStart": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "cat ~/업무규칙.txt"
          }
        ]
      }
    ]
  }
}
```

### 프롬프트 기반 Hook (고급)

판단이 필요한 상황에는 `type: "prompt"` Hook을 사용합니다:

```json
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "prompt",
            "prompt": "모든 태스크가 완료되었는지 확인하세요. 미완료 항목이 있으면 계속 작업하세요."
          }
        ]
      }
    ]
  }
}
```

</details>

---

## 트러블슈팅

| 문제 | 해결책 |
|------|--------|
| Hook이 실행 안 됨 | `/hooks`에서 이벤트 확인, matcher 대소문자 확인 |
| 스크립트가 실행 안 됨 | `chmod +x` 로 실행 권한 부여 |
| Hook의 JSON 출력이 무시됨 (오류 없음) | `~/.zshrc`의 echo 구문을 인터랙티브 셸 조건부로 감싸기. `claude --debug` 로그에서 `Hook output does not start with` 확인 |
| 모든 파일 수정이 차단됨 | `PreToolUse` Hook의 `exit 2` 조건 확인 |

디버그: `claude --debug` 또는 `Ctrl+O`로 Hook 실행 로그 확인. 로그를 정해진 파일로 남기려면 `claude --debug-file /tmp/claude.log`, 이미 실행 중이면 세션 안에서 `/debug`

---

## 한 줄 요약

> **Safety Hook + 완료 알림** — 이 두 개만 설정하면 바이브코딩이 훨씬 안전하고 편해집니다. `rm` 한 방에 프로젝트 날리는 사고를 미리 막으세요.

다음 섹션에서는 반복 작업을 Skills로 자동화하는 방법을 배웁니다.
