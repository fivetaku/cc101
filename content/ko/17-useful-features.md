# 17. 알아두면 유용한 기능들

> Claude Code를 더 편하게 쓸 수 있는 기능들을 모았습니다.

---

## 입력을 편하게

### 이미지 입력

에러 스크린샷, UI 디자인 시안 등을 Claude에게 직접 보여줄 수 있습니다.

- **Ctrl+V** — 클립보드 이미지 붙여넣기 (iTerm2는 Cmd+V도 가능, Windows/WSL은 Alt+V) — 입력창에 `[Image #1]` 칩이 생깁니다
- **드래그 앤 드롭** — 이미지 파일을 터미널 창으로 끌어다 놓기
- **파일 경로** — `"이 이미지 분석해줘: /path/to/image.png"`
- **/dd:dd 플러그인** — gptaku의 dd를 설치하면 `/dd:dd`(또는 한글 자판 그대로 `/dd:ㅇㅇ`) 한 줄로 클립보드의 텍스트·이미지를 붙여넣기 없이 전달
- 지원 형식: JPEG, PNG, GIF, WebP (최대 5MB)

```
> 이 스크린샷에서 에러 원인 찾아줘 [Ctrl+V로 붙여넣기]
> @design-mockup.png 이 시안대로 만들어줘
```

### 음성 입력 (/voice)

타이핑 대신 말로 지시할 수 있습니다.

- `/voice` 입력 후 **스페이스바를 누른 채** 말하기 (`/voice tap`이면 스페이스를 한 번 눌러 시작, 다시 눌러 전송)
- 한국어 포함 20개 언어 지원 — 받아쓰기 언어는 `language` 설정을 따르고, 비어 있으면 영어입니다 (`/config`에서 변경)
- 음성과 타이핑 혼합 사용 가능
- Claude.ai 계정 로그인 사용자만 가능 (API 키 인증에서는 미지원), 원격 접속(SSH)에서는 불가

> 긴 설명을 타이핑하기 귀찮을 때 특히 유용합니다.

### 지운 프롬프트 되살리기

입력하던 프롬프트를 **Ctrl+C**로 지웠다면, 빈 입력창에서 **Up(↑)** 키를 누르면 붙여넣은 텍스트·이미지까지 그대로 돌아옵니다 (v2.1.288).

### 기다리는 메시지 바로 보내기 (send now)

Claude가 일하는 중에 입력한 메시지는 대기열에 들어갑니다. **Ctrl+Enter**(또는 Ctrl+X Ctrl+S)로 바로 보내면, 실행 중인 도구는 취소되지 않고 백그라운드로 옮겨져 계속 돌아갑니다 (v2.1.281). 백그라운드로 옮길 수 없는 작업이거나 답변만 쓰는 중이면 턴을 멈추고 보냅니다.

---

## 실수 복구

### 체크포인트 & 되감기 (Esc Esc, /rewind)

Claude가 파일을 수정하기 전에 자동으로 스냅샷을 저장합니다.

- **Esc 키를 두 번**(입력창이 빈 상태에서) 누르거나 `/rewind`(별칭 `/undo`)를 입력하면 — 둘 다 같은 **되감기 메뉴**가 열립니다
- 메뉴에서 돌아갈 시점을 고르고, 코드만 / 대화만 / 둘 다 중 선택해서 복원
- 같은 메뉴의 "Summarize" 항목으로 그 시점 앞이나 뒤의 대화만 요약해 컨텍스트를 비울 수도 있습니다
- 별도 설정 없이 자동으로 동작 — git을 몰라도 되돌릴 수 있는 가장 빠른 방법

```
> /rewind
→ 시점 목록이 나타나면 원하는 곳을 선택
→ 코드/대화/둘 다 중 복원 범위 선택
```

> ⚠️ 되감기는 Claude가 파일 편집 도구로 고친 파일만 되돌립니다. 터미널 명령(bash)으로만 바뀌거나 삭제된 파일은 복구되지 않고, Claude가 고친 파일을 되돌리면 그 뒤에 내가(또는 다른 세션이) 그 파일에 한 수정도 사라질 수 있습니다. 영구 백업은 Git을 쓰세요.

---

## 세션이 길어질 때

### 자동 압축 (auto-compact)

대화가 길어지면 Claude가 자동으로 오래된 내용을 정리합니다.

- 별도 설정 없이 자동으로 동작
- CLAUDE.md에 적어둔 규칙은 삭제되지 않고 보존
- 수동으로 하려면 방향을 지정할 수 있습니다:

```
> /compact API 변경 중심으로 정리해줘
```

### 자동 메모리 (Auto Memory)

Claude가 작업 중 중요한 정보를 자동으로 기억합니다.

- CLAUDE.md와 별개로 자동 동작
- 세션이 바뀌어도 이전 작업 맥락을 기억
- `/memory` 명령으로 저장된 메모리 확인/편집 가능

### Extended Thinking (/effort)

복잡한 문제에서 Claude가 더 깊이 생각하도록 설정합니다.

- 기본적으로 활성화되어 있음 (별도 설정 불필요)
- `/effort high` — 어려운 문제에 깊이 생각 (느리지만 정확)
- `/effort low` — 간단한 질문에 빠르게 응답
- `/effort 수준`으로 고른 값은 다음 세션에도 기본값으로 남습니다 (슬라이더에서 `s`를 누르면 이번 세션만)
- 프롬프트에 `ultrathink`를 넣으면 그 턴만 xhigh effort로 실행 (v2.1.311, Anthropic API의 Opus 5.5·Sonnet 5.5·Haiku 5.5·Fable 모델에서 단어가 무지개색으로 보일 때). Claude가 일하는 중에 입력하면 그 턴의 남은 부분부터 올라갑니다

---

## 안전하게 쓰기

### 권한 모드 (Permission Modes)

승인 방식은 권한 모드에 따라 달라집니다. **Pro·Max·Team의 새 세션은 Auto로 시작**할 수 있으므로 현재 모드를 확인하세요.

| 모드 | 설명 |
|------|------|
| **Manual (`default`)** | 허용 규칙에 없는 작업은 직접 확인 |
| **Auto-accept (`acceptEdits`)** | 파일 편집은 자동 승인, 명령은 별도 규칙 적용 |
| **Auto (`auto`)** | 분류기가 작업을 판단. 모든 권한 확인을 없애는 모드가 아님 |
| **Plan (`plan`)** | 실행 전 조사와 계획 검토에 사용 |

Shift+Tab으로 모드를 고르고 `/permissions`로 권한 규칙을 확인하세요. 직접 승인하며 배우려면 Manual을 선택합니다. 상세한 제한과 샌드박스 차이는 [10. 샌드박스와 Auto Mode](#10-sandbox-auto-mode)를 보세요.

---

## 터미널을 내 계기판으로 — 상태표시줄

터미널 하단에 <strong>상태표시줄(status line)</strong>을 붙이면 모델·컨텍스트 사용량·비용·git 브랜치를 항상 눈에 보이게 둘 수 있습니다. 자동차 계기판처럼, 달리면서 연료(컨텍스트)와 속도(비용)를 확인하는 겁니다.

설정은 자연어 한 줄이면 됩니다:

```
/statusline 모델 이름과 컨텍스트 사용률을 진행바로 보여줘
```

Claude가 스크립트를 만들어 설정까지 자동으로 등록합니다. 예를 들어 이런 2줄짜리 계기판도 가능합니다:

<img src="/images/statusline-multiline.png" alt="첫 줄에 모델·폴더·git 브랜치, 둘째 줄에 컨텍스트 사용량 진행바와 비용이 표시된 2줄 상태표시줄" style={{width:'100%', maxWidth:'640px', borderRadius:'8px', margin:'0.75rem 0'}} />

git 작업이 많다면 브랜치·변경 상태를 함께 띄울 수도 있습니다:

<img src="/images/statusline-git-context.png" alt="git 브랜치와 변경 파일 수가 표시된 상태표시줄" style={{width:'100%', maxWidth:'640px', borderRadius:'8px', margin:'0.75rem 0'}} />

*이미지 출처: [Claude Code 공식 문서](https://code.claude.com/docs/en/statusline)*

지우고 싶으면 `/statusline 지워줘` 라고 하면 됩니다.

---

## 이런 것도 됩니다

**아티팩트 (Artifacts)** — 세션 결과물을 터미널 텍스트 대신 <strong>살아있는 웹페이지</strong>로 봅니다. "이 데이터로 대시보드 아티팩트 만들어줘"라고 하면 비공개 URL이 열리고, 작업이 진행되면 페이지도 갱신됩니다. `Ctrl+]`로 최근 아티팩트를 다시 열 수 있습니다. (Pro/Max/Ultra에서는 공유하기 전까지 나만 볼 수 있으며, `/login` 상태에서만 동작)

**Output Style** — Claude 응답의 말투·상세도를 바꿉니다. `/config`의 Output style 항목이나 `/output-style explanatory`처럼 명령으로 설명 중심(Explanatory) 등으로 전환할 수 있습니다.

**Computer Use** — 화면을 보고 마우스·키보드를 조작합니다. **CLI는 macOS의 Research Preview로 Pro·Max의 대화형 세션에서 지원**하며, Team·Enterprise나 `-p` 자동화에는 사용할 수 없습니다. Desktop은 별도의 macOS·Windows 기능이므로 설정과 권한을 따로 확인하세요. 앱별 동의를 검토하고 민감한 창은 닫아두세요. [공식 문서](https://code.claude.com/docs/en/computer-use)

**Remote Control** — 터미널에서 시작한 작업을 폰이나 다른 기기에서 이어할 수 있습니다. 자세한 내용은 [26. 원격·클라우드](#26-remote-cloud)에서 다룹니다.

**파일 경로 클릭해 보기** — 전체 화면 모드에서 답변이나 도구 줄의 파일 경로를 클릭하면 채팅 옆에 그 파일이 해당 줄 위치로 열립니다 (v2.1.335). git 저장소 안, 창 너비 110칸 이상에서 동작하며 VS Code 안에서는 해당하지 않습니다.

**차트 (easel)** — 차트를 그려 달라고 하면 그려 주는 내장 mod입니다 (v2.1.330). macOS·Linux의 Pro·Max에서(가능한 곳에서는 Team·Enterprise도) 쓸 수 있고, 자동 차트는 `/config`에서 끌 수 있습니다.

**웹 검색 한도** — 대화형 세션의 WebSearch는 시간당 100회씩 다시 채워집니다 (v2.1.290). 예전처럼 200회를 쓰면 끝나는 방식이 아닙니다.

**Code Mode** — Claude가 JavaScript를 작성해 도구를 호출하는 실험 기능으로, 직접 켜야 동작합니다 (v2.1.323). [공식 문서](https://code.claude.com/docs/en/code-mode)

**Chrome 연동** — Claude가 Chrome 브라우저를 직접 제어합니다. 웹 테스트, 데이터 추출, 폼 자동 입력에 유용합니다.

**예약 작업** — 세션 중 반복 확인은 `/loop`, 로컬 파일을 쓰는 지속 일정은 Desktop 예약 작업, 컴퓨터를 꺼도 돌아가야 하는 작업은 클라우드 Routines를 검토하세요. [24. 자동화](#24-automation)에서 차이를 다룹니다.

**이미지 생성 (/pumasi:image)** — gptaku의 품앗이 플러그인을 설치했다면, `/pumasi:image 발표용 썸네일 만들어줘`처럼 터미널에서 바로 이미지를 생성할 수 있습니다 (Codex 이미지 생성 연동).


**Desktop 작업 공간** — 내장 Browser에서 로컬 앱과 외부 사이트를 확인하고, diff·터미널 패널을 별도 창으로 분리할 수 있습니다(해당 레이아웃은 Desktop v1.2581.0 이상). 개인 브라우저와 로그인 프로필은 별개입니다. Desktop의 `/resume`으로 CLI 세션을 찾거나, 구독 로그인된 CLI에서 `/desktop`으로 넘길 수 있습니다(macOS·Windows, v2.1.335부터 Linux도 지원). [Desktop 문서](https://code.claude.com/docs/en/desktop)

> Artifacts는 외부 서비스에 결과를 올리는 기능입니다. 생성·공유 전에 공개 범위와 민감정보 포함 여부를 확인하세요.
