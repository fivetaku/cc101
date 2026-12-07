# 05. 설치 & 인증

> 터미널에서 명령어 하나로 설치, 브라우저에서 로그인하면 끝입니다.

---

> 💡 **터미널이 처음이신가요?** 아래 명령어를 그대로 **복사해서 붙여넣기(Cmd+V 또는 Ctrl+V)** 한 후 Enter만 누르면 됩니다. 명령어의 의미를 이해할 필요가 없습니다.
> - **macOS**: `Cmd+Space` → "terminal" 검색 → Enter
> - **Windows**: `Win+R` → "powershell" 입력 → Enter

---

## 설치 전 확인사항

### 지원 운영체제

| OS | 지원 버전 |
|---|---|
| **macOS** | 13.0 이상 |
| **Linux** | Ubuntu 20.04+, Debian 10+, Alpine Linux 3.19+ |
| **Windows** | Windows 10 (1809+) 또는 Windows Server 2019+ |

### 하드웨어 요구사항

- RAM: 4GB 이상
- 프로세서: x64 또는 ARM64
- 인터넷 연결 필수

### Node.js가 필요한가요?

**아닙니다.** Claude Code는 네이티브(Native) 설치 방식을 사용합니다. Node.js를 따로 설치할 필요가 없습니다.

> ⚠️ **npm 설치는 권장하지 않는 고급 옵션입니다.** 예전에는 `npm install -g @anthropic-ai/claude-code`가 기본이었지만, 지금 공식 권장은 아래 네이티브 설치입니다. 입문자는 npm 방식을 쓸 이유가 없습니다.

---

## 설치 방법

### macOS / Linux / WSL (Windows Subsystem for Linux)

터미널을 열고 아래 명령어를 붙여넣으세요:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

또는 Homebrew를 사용한다면:

```bash
brew install --cask claude-code
```

> Homebrew의 `claude-code`는 약 1주 늦은 안정(stable) 채널을 따르고, 최신 채널은 `claude-code@latest`입니다. Homebrew·WinGet 설치는 자동 업데이트되지 않습니다.

### Windows

**방법 1 — WSL 사용 (권장):**

WSL(Windows Subsystem for Linux)을 사용하면 모든 기능이 완전히 동작합니다.

```powershell
# 1. WSL 설치 (PowerShell 관리자 모드에서 실행)
wsl --install
```

재부팅 후 Ubuntu가 자동 설정됩니다. 이후 Ubuntu 터미널에서:

```bash
# 2. Claude Code 설치 (Linux와 동일)
curl -fsSL https://claude.ai/install.sh | bash
```

**방법 2 — PowerShell 직접 설치:**

WSL 없이 바로 사용할 수 있지만, 일부 기능이 제한될 수 있습니다.

```powershell
irm https://claude.ai/install.ps1 | iex
```

**방법 3 — WinGet 사용:**

```powershell
winget install Anthropic.ClaudeCode
```

> [Git for Windows](https://git-scm.com/downloads/win)는 선택 사항이지만 권장됩니다. 설치하면 Claude Code가 Git Bash로 Bash 도구를 쓰고, 없으면 PowerShell로 명령을 실행합니다. WSL에서는 필요 없습니다.

### Alpine Linux 추가 패키지

Alpine에는 기본으로 `bash`와 `curl`이 없어서, 설치 명령 전에 먼저 넣어야 합니다:

```bash
apk add bash curl
```

파일 검색이 동작하지 않으면 `apk add ripgrep`으로 시스템 ripgrep을 설치하고 `settings.json`에 아래 설정을 넣으세요:

```json
{
  "env": {
    "USE_BUILTIN_RIPGREP": "0"
  }
}
```

---

## 설치 후 인증 (로그인)

설치가 완료되면 터미널에서 아래 명령어를 실행하세요:

```bash
claude
```

처음 실행하면 <strong>브라우저가 자동으로 열리면서 OAuth 로그인 화면</strong>이 나타납니다. Claude.ai 계정(Pro·Max·Ultra·Team·Enterprise 구독) 또는 Console 계정으로 로그인하면 인증이 완료됩니다. 무료(Free) 플랜에는 Claude Code가 포함되지 않습니다. 브라우저가 안 열리면 `c`를 눌러 로그인 주소를 복사해 붙여넣으세요.

> 첫 실행 때 나오는 테마 선택은 기본값이 <strong>Auto(터미널 색에 맞춤)</strong>로 바뀌었습니다 (v2.1.326). 그대로 Enter를 눌러도 됩니다.

### 인증 흐름 요약

<img src="/images/auth-flow-ko.svg" alt="터미널에서 claude 실행 → 브라우저 OAuth 로그인 → Claude.ai 계정 로그인 → 인증 완료" style={{width:'100%', borderRadius:'12px', margin:'1rem 0'}} />

### 자격 증명 보안

- macOS: API 키와 OAuth 토큰은 <strong>macOS Keychain(암호화 저장소)</strong>에 안전하게 저장됩니다.
- Linux·Windows: `~/.claude/.credentials.json` 파일에 저장됩니다(Linux는 본인만 읽을 수 있는 0600 권한).
- 재로그인이 필요한 경우: `claude` 실행 후 `/login` 입력

---

## 첫 실행 확인

설치와 인증이 완료되었는지 확인하려면:

```bash
claude --version
```

버전 번호가 출력되면 정상 설치된 것입니다. 또는 설치 진단을 위해:

```bash
claude doctor
```

이 명령어로 설치 타입, 버전, 환경 상태를 한 번에 확인할 수 있습니다.

---

## 자동 업데이트

네이티브 설치한 Claude Code는 <strong>자동으로 최신 버전으로 업데이트</strong>됩니다. 시작할 때와 실행 중에 업데이트를 확인하고 백그라운드에서 다운로드합니다. 다음 실행 시 새 버전이 적용됩니다.

수동으로 업데이트하려면:

```bash
claude update
```

---

## 흔한 설치 문제 & 해결법

### 문제 1: `curl: command not found` (curl이 없다는 오류)

**원인**: curl이 설치되어 있지 않은 경우 (드물지만 일부 Linux 환경).

**해결법**:
```bash
# Ubuntu/Debian
sudo apt-get install curl

# Alpine
apk add curl
```

이후 설치 명령어 다시 실행.

---

### 문제 2: `claude: command not found` (설치 후에도 명령어를 못 찾는 경우)

**원인**: 설치 경로(`~/.local/bin`)가 셸의 PATH에 등록되지 않은 경우.

**해결법** (PATH는 "터미널이 프로그램을 찾는 경로 목록", 셸은 터미널 안에서 명령을 해석하는 프로그램입니다):
```bash
# zsh(macOS 기본): PATH에 설치 경로 추가 후 반영
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
# bash라면
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
```

그래도 안 되면 터미널을 완전히 닫고 다시 열기.

---

### 문제 3: Windows에서 Bash 명령이 안 되는 경우

**원인**: Git for Windows가 없으면 Claude Code는 Bash 대신 PowerShell로 명령을 실행합니다.

**해결법**: Bash가 필요하면 [git-scm.com](https://git-scm.com/downloads/win)에서 Git for Windows 설치 후 재시도.

---

## IDE·데스크톱 앱과 함께 쓰기

- **IDE 확장**: VS Code 같은 IDE의 내장 터미널에서 `claude`를 실행해도 이제 IDE 확장을 자동으로 설치·업데이트하지 않습니다 (v2.1.318). 확장이 필요하면 IDE 밖 터미널에서 `/ide`를 입력하거나, 에디터의 확장(Extensions) 화면에서 설치하세요.
- **데스크톱 앱으로 열기**: `claude --desktop`을 실행하면 지금 폴더를 Claude 데스크톱 앱에서 엽니다 (v2.1.285). `--continue`나 `--resume <id>`를 붙이면 해당 세션을 앱에서 이어 갑니다. Linux 데스크톱(v2.1.335)과 Arm 기반 Windows(v2.1.334)에서도 쓸 수 있습니다.

---

## 다음 단계

설치와 인증이 완료되었다면, 작업할 폴더로 이동해서 바로 시작해 보세요:

```bash
# 작업할 폴더로 이동 후 실행
claude
```

> **어떤 폴더든 괜찮습니다.** 코드 프로젝트뿐 아니라 문서 폴더, 리서치 폴더, 업무 자료 폴더 어디서나 Claude Code를 시작할 수 있습니다.

Claude Code가 폴더를 분석하고 무엇을 도와드릴지 기다립니다.
