# 26. 어디서든 이어서 — Remote Control·클라우드 세션·데스크톱 앱

> 책상에서 시작한 작업을 휴대폰에서 이어 보고, 컴퓨터를 꺼도 클라우드에서 돌리고, 터미널 세션을 데스크톱 앱으로 옮기는 방법을 배웁니다.

---

## 먼저 한눈에 보기

세 방법의 가장 큰 차이는 **Claude가 어디서 실행되느냐**입니다.

| 하고 싶은 일 | 쓰는 기능 | Claude가 실행되는 곳 | 내 컴퓨터 조건 |
|-------------|----------|-------------------|--------------|
| 지금 하던 작업을 휴대폰에서 이어 보기 | Remote Control | 내 컴퓨터 | 켜져 있고 `claude`가 계속 실행 중이어야 함 |
| 컴퓨터를 꺼도 작업이 계속 돌게 하기 | 클라우드 세션 | Anthropic 클라우드(기본값) | 꺼져 있어도 됨 |
| 터미널 대화를 화면이 있는 앱에서 이어 가기 | `/desktop`, `claude --desktop` | 내 컴퓨터 | Claude 데스크톱 앱 설치 |

> 💡 공식 문서의 기준: **진행 중인 로컬 작업을 다른 기기에서 계속하려면 Remote Control**, **로컬 준비 없이 새 작업을 시작하거나 여러 작업을 동시에 돌리려면 클라우드 세션**을 씁니다.

세 기능 모두 claude.ai 구독 계정으로 로그인해야 합니다. API 키, Amazon Bedrock, Google Cloud, Microsoft Foundry 같은 방식으로 쓰고 있다면 사용할 수 없습니다.

---

## 1. Remote Control — 휴대폰에서 이어 보기

Remote Control은 내 컴퓨터에서 돌아가는 Claude Code 세션을 [claude.ai/code](https://claude.ai/code)나 Claude 모바일 앱(iOS·Android)에 연결합니다. 휴대폰과 브라우저는 **내 컴퓨터 세션을 들여다보는 창**일 뿐이고, 코드 실행과 파일 접근은 계속 내 컴퓨터에서 일어납니다. 그래서 내 파일, MCP 서버, 프로젝트 설정을 그대로 쓸 수 있습니다.

### 필요한 플랜

- Pro, Max, Ultra, Team, Enterprise 플랜에서 쓸 수 있습니다. **API 키로는 쓸 수 없습니다.**
- Team·Enterprise는 조직 Owner가 Claude Code 관리자 설정에서 Remote Control을 먼저 켜야 합니다.
- 아직 로그인하지 않았다면 `claude`를 실행하고 `/login`으로 claude.ai 계정에 로그인하세요.

### 켜는 법 세 가지

| 상황 | 방법 |
|------|------|
| 이미 대화 중인 세션을 그대로 넘기기 | 세션 안에서 `/remote-control` (줄여서 `/rc`) |
| 처음부터 원격 연결을 켠 채 시작 | `claude --remote-control` (줄여서 `--rc`) |
| 원격 접속을 기다리는 서버로 띄우기 | 프로젝트 폴더에서 `claude remote-control` (줄여서 `claude rc`) |

입문자에게 가장 쉬운 것은 첫 번째입니다. 작업하던 터미널에서 그대로 입력하면 지금까지의 대화가 이어집니다.

```
/remote-control 블로그 정리
```

뒤에 붙인 글자는 세션 이름이 되어 휴대폰 세션 목록에 표시됩니다. 처음 한 번은 확인 창이 뜨는데, **Enable Remote Control**을 고르면 연결됩니다. Claude 데스크톱 앱의 Code 탭과 VS Code 확장에서도 같은 `/remote-control` 명령을 씁니다.

### 휴대폰에서 접속하기

1. 휴대폰에 Claude 앱을 설치하고, 터미널과 **같은 계정**으로 로그인합니다. 앱이 없다면 Claude Code에서 `/mobile`을 입력하면 앱 설치용 QR 코드가 나옵니다.
2. 아래 중 편한 방법으로 세션을 엽니다.
   - 터미널에 표시된 URL을 브라우저에서 엽니다.
   - 표시된 QR 코드를 휴대폰으로 찍습니다. `claude remote-control` 서버 모드에서는 스페이스바를 누르면 QR 코드가 나타납니다.
   - Claude 앱에서 **Code**를 누르고 세션 목록에서 이름으로 찾습니다. 온라인인 세션은 컴퓨터 아이콘에 초록 점이 붙습니다.

연결되면 터미널·브라우저·휴대폰 어디서든 번갈아 메시지를 보낼 수 있고, 휴대폰에서 사진이나 파일을 첨부할 수도 있습니다. 연결 상태가 궁금하면 터미널에서 `/remote-control`을 다시 입력해 상태 창을 여세요. 여기서 연결을 끊어도 로컬 세션은 계속 돌아갑니다.

### 매번 켜기 귀찮다면

`/config`에서 **Enable Remote Control for all sessions**를 `on`으로 바꾸면 대화형 세션을 시작할 때마다 자동으로 연결됩니다. 데스크톱 앱은 **Settings > Code**(또는 **Settings > Claude Code**)의 **Connect new sessions to Remote Control**로 같은 설정을 켭니다.

### 휴대폰 알림 받기

Remote Control이 켜져 있으면 오래 걸리는 작업이 끝났을 때나 Claude가 결정을 물을 때 휴대폰으로 알림을 받을 수 있습니다. 터미널에서 `/config`를 열고 **Push when Claude decides**(Claude가 판단해서 보내는 알림)나 **Push when actions required**(권한 요청·질문 알림)를 켜세요. 프롬프트에 "테스트 끝나면 알려줘"처럼 직접 부탁해도 됩니다.

### 주의할 점

- **컴퓨터가 켜져 있어야 합니다.** 터미널을 닫거나 `claude` 프로세스가 끝나면 세션은 오프라인이 됩니다. 노트북이 잠자기에 들어갔다가 깨어나면 자동으로 다시 연결됩니다.
- **일부 명령은 터미널에서만 됩니다.** `/plugin`, `/resume` 같은 명령은 휴대폰·웹에서 보낼 수 없습니다. `/compact`, `/clear`, `/model sonnet`처럼 값을 함께 적는 명령은 됩니다.
- **대화 기록은 서버에 저장됩니다.** 연결된 동안 메시지·응답·도구 활동 기록이 Anthropic 서버에 저장되어 기기 간 동기화에 쓰입니다. 실행과 파일 접근은 내 컴퓨터에 남고, 내 컴퓨터에 들어오는 포트를 열지 않습니다.
- 서버 모드(`claude remote-control`)는 네트워크가 약 10분 넘게 끊기면 종료됩니다. 같은 폴더에서 약 4시간 안에 `claude remote-control`을 다시 실행하면 이전 세션을 되살릴 수 있습니다.

---

## 2. 클라우드 세션 — 컴퓨터를 꺼도 계속 돌리기

클라우드 세션은 Claude Code를 **Anthropic이 관리하는 클라우드 가상 머신**에서 실행합니다. 노트북을 닫아도 세션이 계속 돌아가고, 어느 기기에서든 진행 상황을 보고 지시할 수 있습니다. 브라우저에서 쓰는 것을 "Claude Code on the web"이라고도 부릅니다.

### 필요한 플랜

- Pro, Max, Ultra, Team 플랜, 그리고 프리미엄 좌석 또는 Chat + Claude Code 좌석을 가진 Enterprise 사용자가 쓸 수 있습니다.
- 사용량은 Claude·Claude Code의 다른 사용량과 함께 플랜 한도에 포함됩니다. **클라우드 머신에 대한 별도 요금은 없습니다.**
- 여러 작업을 동시에 돌리면 그만큼 사용 한도를 더 빨리 씁니다.

### 시작하는 곳

| 어디서 | 방법 |
|-------|------|
| 브라우저 | [claude.ai/code](https://claude.ai/code) |
| 휴대폰 | Claude 앱의 **Code** 탭 |
| 데스크톱 앱 | 환경 선택에서 **Cloud** 아래 환경을 고름 |
| 터미널 | `claude --cloud "할 일"` |

### 저장소 없이도 시작할 수 있습니다

클라우드 세션은 보통 GitHub 저장소를 복제해서 작업합니다. 저장소를 연결하려면 처음 시작할 때 Claude GitHub App을 승인하거나, 터미널에서 `/web-setup`을 실행해 로컬 `gh` CLI 토큰을 연결합니다.

코드 저장소가 없는 작업이라면 claude.ai/code의 저장소 선택에서 **No repository**를 고르면 됩니다.

### 터미널에서 클라우드로 보내기

```bash
claude --cloud "src/auth/login.ts의 로그인 버그를 고쳐줘"
```

저장소가 GitHub에 있고 Claude GitHub App이 설치돼 있으면, 현재 폴더의 GitHub 원격 저장소를 **현재 브랜치 기준으로 복제**해서 새 클라우드 세션을 만듭니다. 이때는 내 작업 폴더가 아니라 GitHub에 올라간 내용을 가져가므로 **로컬 커밋은 먼저 푸시하세요.** 원격 저장소가 없거나 GitHub App이 설치되지 않은 저장소라면, 로컬 저장소를 묶어(번들) 직접 올리며 추적 중인 파일의 커밋하지 않은 변경도 함께 갑니다. macOS·Linux·WSL에서는 `.env`·키 파일처럼 비밀값으로 보이는 파일의 미커밋 변경은 빠집니다. 예전 이름인 `--remote`도 아직 동작합니다.

이미 돌고 있는 클라우드 세션에 추가 지시를 보내려면 `claude -p "메시지" --cloud <세션 ID>`를 씁니다. 메시지를 대기열에 넣고 답을 기다리지 않고 끝납니다.

`--cloud`를 여러 번 실행하면 각각 독립된 세션이 동시에 돌아갑니다. 이미 대화 중인 터미널 세션을 클라우드로 밀어 올리는 기능은 CLI에 없습니다. 데스크톱 앱에서는 세션 메뉴의 **Continue in cloud**로 로컬 세션을 클라우드로 보낼 수 있으며, 대화는 요약본으로 넘어갑니다.

### 클라우드에서 터미널로 가져오기

| 방법 | 쓰는 법 |
|------|--------|
| 명령줄 | `claude --teleport` (목록에서 고르기) |
| 대화 중 | `/teleport` 또는 `/tp` |
| 작업 목록 | `/tasks`를 열고 `t` |
| 웹 | 세션 메뉴의 **Open in > Terminal (copy command)** |

가져오려면 같은 저장소 폴더에서, 같은 claude.ai 계정으로 실행해야 하고, 로컬 git 상태가 깨끗해야 하며(커밋하거나 stash), 클라우드 세션의 브랜치가 원격에 푸시되어 있어야 합니다. 가져온 뒤 터미널에서 하는 작업은 로컬에만 남습니다. 휴대폰에서 계속 보고 싶다면 가져온 세션에서 `/remote-control`을 켜세요.

### 정해진 시간에 클라우드에서 돌리기

매일 아침 PR 요약처럼 반복할 일은 **클라우드 예약 작업**(cloud scheduled task, 예전 이름 Routines)으로 만듭니다. 세션에서 `/schedule`을 입력해 대화로 만들거나 [claude.ai/code/routines](https://claude.ai/code/routines)에서 관리합니다.

```
/schedule tomorrow at 9am, summarize yesterday's merged PRs
```

- Pro, Max, Ultra, Team, Enterprise 플랜에서 쓸 수 있고, 아직 Research Preview입니다.
- 클라우드에서 실행되므로 노트북이 닫혀 있어도 돌아갑니다. 한 시간보다 짧은 간격은 설정할 수 없습니다.
- 일정 외에 API 호출(HTTP POST)이나 GitHub 이벤트(새 PR 등)로도 실행할 수 있습니다. 실행 세션은 기본적으로 auto mode로 돌아, 분류 모델이 위험한 동작을 막습니다.
- 자세한 비교는 [24장 자동화](#24-automation)의 반복 실행 표를 참고하세요.

### 주의할 점

- **활동이 없으면 클라우드 머신이 회수됩니다.** claude.ai/code에서 세션을 다시 열면 대화 기록은 돌아오지만, 돌던 셸 명령이나 서브에이전트는 다시 시켜야 합니다.
- **기본 네트워크 접근은 제한(Limited)되어 있습니다.** 클라우드 환경 설정에서 바꿀 수 있습니다.
- **GitHub 중심입니다.** 클라우드에서 저장소를 복제하고 PR을 만드는 기능은 GitHub가 필요합니다.
- PR 브랜치에서 `/autofix-pr`을 실행하면 클라우드 세션이 그 PR을 지켜보다가 CI 실패나 리뷰 댓글을 자동으로 고칩니다(`gh` CLI와 Claude GitHub App 필요).
- Zero Data Retention이나 HIPAA 설정을 쓰는 조직은 클라우드 세션을 쓸 수 없습니다.

---

## 3. 데스크톱 앱 — 터미널 세션을 앱으로 옮기기

Claude 데스크톱 앱의 **Code** 탭은 터미널 Claude Code와 같은 엔진을 화면이 있는 앱으로 씁니다. diff 보기, 내장 터미널·브라우저 패널, 여러 세션 병렬 실행 같은 기능이 있고, CLAUDE.md와 설정을 터미널과 함께 씁니다. Pro, Max, Ultra, Team, Enterprise 구독이 필요합니다.

### 터미널 → 데스크톱 앱

| 방법 | 동작 |
|------|------|
| 대화 중 `/desktop` | 세션을 저장하고 데스크톱 앱에서 연 뒤 터미널은 종료 |
| `claude --desktop` | 터미널 세션 없이 현재 폴더로 데스크톱 앱 열기 |
| `claude --desktop --continue` | 이 폴더의 가장 최근 대화를 앱에서 열기 |
| `claude --desktop --resume <세션 ID>` | 특정 세션을 앱에서 열기 (ID는 `/status`에서 확인) |

반대로 앱 쪽에서 가져올 수도 있습니다. 터미널에서 세션을 닫은 뒤, 데스크톱 앱 입력창에 `/resume`을 입력하면 이 컴퓨터에서 CLI로 시작한 세션 목록이 나옵니다. 고르면 전체 대화가 이어집니다.

### 주의할 점

- `/desktop`과 `claude --desktop`은 **Claude 구독으로 로그인했을 때만** 됩니다. API 키나 Bedrock·Google Cloud·Microsoft Foundry에서는 쓸 수 없습니다.
- `claude --desktop`은 Claude Code v2.1.285 이상이 필요합니다. Windows Arm은 v2.1.334 이상, Linux는 v2.1.335 이상과 그래픽 데스크톱이 필요합니다.
- 다른 터미널에서 열려 있거나 백그라운드에서 아직 실행 중인 세션은 옮겨지지 않습니다.

---

## 보너스: 터미널을 닫아도 내 컴퓨터에서 계속 돌리기

클라우드가 아니라 **내 컴퓨터에서** 작업을 계속 돌리고 싶다면 백그라운드 세션을 씁니다(agent view, Research Preview).

```bash
claude --bg "불안정한 테스트 원인을 조사해줘"
claude agents          # 백그라운드 세션 목록
claude attach 7c5dcf5d # 특정 세션을 이 터미널에서 열기
```

- 백그라운드 세션은 터미널이 붙어 있지 않아도 계속 돌아갑니다. 대화 중이던 세션은 `/bg`로 백그라운드로 보낼 수 있습니다.
- 잠자기에서는 보존되지만, **컴퓨터를 종료하면 실행 중인 세션이 멈춥니다.** 컴퓨터를 끄고 싶다면 클라우드 세션을 쓰세요.

---

## 핵심 정리

```
휴대폰에서 이어 보기:  /remote-control  (컴퓨터는 켜 둔 채)
컴퓨터 끄고 돌리기:    claude --cloud "할 일"  또는 claude.ai/code
클라우드 → 터미널:     claude --teleport  또는 /teleport
터미널 → 데스크톱 앱:  /desktop  또는 claude --desktop
정해진 시간 클라우드:  /schedule
```

*출처: [Remote Control](https://code.claude.com/docs/en/remote-control) · [클라우드 세션](https://code.claude.com/docs/en/claude-code-on-the-web) · [클라우드 빠른 시작](https://code.claude.com/docs/en/web-quickstart) · [데스크톱 앱](https://code.claude.com/docs/en/desktop) · [클라우드 예약 작업](https://code.claude.com/docs/en/routines) · [agent view](https://code.claude.com/docs/en/agent-view) · [모바일](https://code.claude.com/docs/en/mobile)*
