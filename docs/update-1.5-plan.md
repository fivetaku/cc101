# CC101 1.5 업데이트 계획 — Claude Code v2.1.281 → v2.1.337 반영

기준: 1.4.0 본문이 마지막으로 언급한 버전 v2.1.280(2026-09-23 검토). 공식 CHANGELOG(github.com/anthropics/claude-code/blob/main/CHANGELOG.md) 2.1.281~2.1.337을 8조각으로 나눠 추출했다. 버전 번호는 원문 그대로다. 입문자 동작이 바뀌는 것만 담았다.

## 장별 반영 항목

**03-plans-pricing / 23-cost**
- 2.1.284 Sonnet 5.5 추가·기본 Sonnet($2/$10, 캐시 읽기 $0.20 → 2.1.296에 $0.10). 2.1.293 Haiku 5.5 추가($0.10/$0.50). 2.1.321 Fable 5.2 추가·기본 Fable($8/$40). Opus 5.5는 현행.
- 2.1.316 Opus 4.8 fast mode 2026-11-30 제거 → Opus 5.5로.
- 2.1.321 "Upgrade to Max or Ultra" — Ultra 플랜 언급(가격은 공식 가격 페이지 확인 필요).
- 2.1.312 사용량 한도 이름 "5-hour limit". 2.1.304 오래 쉰 대화 재개 시 한도 소모 경고. 2.1.323 usage credits 메뉴. 2.1.284 `/rate-limit-options`, `/usage-credits`. 2.1.326 `/usage`가 플랜 한도 막대 먼저. 2.1.305 `/usage` 경고에 해결책(`f`로 적용).

**10-sandbox-auto-mode (핵심 변경)**
- 2.1.284 권한 모드를 정하지 않으면 터미널·VS Code가 모든 플랜·제공자에서 **auto mode로 시작**(`permissions.defaultMode`로 변경). 2.1.323 auto를 못 쓰면 Manual로 시작.
- 2.1.304 `/auto-mode-setup`(내 환경을 auto mode에 가르치는 안내형 설정). 2.1.314 `/permissions` 검토 탭 "Recently blocked".
- 2.1.337 Desktop·VS Code에서 auto mode 안전 검사가 판단 못 하면 거부 대신 승인 요청.
- 2.1.330 넓은 범위 `rm`은 더 자주 승인 요청, 답 없으면 거부. 2.1.281 위험 `rm` 확인 2분 무응답 시 거부. 2.1.309 bypass 모드에서도 위험 `rm`·`rmdir` 즉시 거부.
- 2.1.335 VS Code 모드 이름 "Accept edits"로 통일(Desktop·터미널과 같음).
- 2.1.325 샌드박스 Bash도 기본으로 일반 권한 확인(`sandbox.autoAllowBashIfSandboxed`). 2.1.326 샌드박스가 홈의 민감 폴더 쓰기 차단. 2.1.300 "Sandbox commands"로 이름 변경.
- 2.1.314 `permissions.blockWritesOutsideWorkingDirectories`. 2.1.319 `permissions.denyInsteadOfPrompting`.

**04-security-privacy**
- 2.1.326 폴더 신뢰 창이 불러올 설정·명령 파일을 보여 줌, `/add-dir` 미신뢰 폴더도 확인. 2.1.323 VS Code 첫 세션 전 신뢰 확인.
- 2.1.317 계정 이메일을 네트워크로 보내기 전 확인. 2.1.325 플러그인 설치 경고 문구. 2.1.327 비밀값 파일 커밋 안 하도록 안내. 2.1.323 비밀값 담긴 허용 규칙은 저장 안 함.

**05-installation**
- 2.1.318 IDE 확장 자동 설치·업데이트 중단 → `/ide` 또는 확장 화면에서 설치. 2.1.285 `claude --desktop`(현재 폴더·세션을 데스크톱 앱에서 열기, 2.1.335 Linux·2.1.334 Windows Arm 지원). 2.1.326 첫 테마 기본값 Auto.

**08-plugins**
- 2.1.337 `/plugin install <git 주소>`. 2.1.292 `claude plugin install --marketplace`. 2.1.333 `/plugin` Built-in 탭·예시 프롬프트 끄기. 2.1.287 Claude Mods(플러그인이 더 깊은 동작 변경)·내장 mod "You should know". 2.1.337 다른 곳에서 설치해도 열린 세션이 바로 불러옴.

**11-claude-md**
- 2.1.283 `/doctor prompt-audit`(옛 모델용 프롬프트 패턴 점검). 2.1.333 `/code-review`가 `REVIEW.md`를 따름. 2.1.281 AGENTS.md 지원 범위 확대.

**12-commands**
- 2.1.326 `/help <명령>`, 2.1.336 `/help` 검색. 2.1.329 `/tasks`에 예약 작업·`/loop`·goal·포크 통합. 2.1.284 Ultracode는 `/effort` 안 토글. 2.1.328 `/code-review`는 버그·CLAUDE.md 위반만, 정리는 `/simplify`. 2.1.288 `claude purge`. 2.1.284 `/mcp reconnect all`.

**13-session-management**
- 2.1.334 1M 모델 자동 압축 기준 약 400K, `/autocompact`·`/config`. 2.1.299 터미널 idle compaction(200K 넘는 대화 54분 휴지 시), 2.1.314 Desktop·VS Code도. 2.1.333 압축 뒤 업로드 파일 다시 안 붙임. 2.1.309 `sed -i`는 `/rewind`로 복원 안 됨. 2.1.323 `claude rm`은 목록에서만 제거.

**15-troubleshooting**
- 2.1.331 `claude doctor` API 연결 점검. 2.1.327 `/status`가 망가진 설정·무시된 권한을 목록으로. 2.1.337 경고·알림이 ∷로 시작.

**17-useful-features**
- 2.1.311 `ultrathink`는 해당 턴을 xhigh effort로. 2.1.288 Ctrl+C로 지운 프롬프트 Up으로 복구. 2.1.281 send now가 도구를 백그라운드로. 2.1.335 파일 경로 클릭해 옆에서 보기. 2.1.330 easel(차트 내장 mod). 2.1.326 Remote Control 실시간 표시. 2.1.290 WebSearch 시간당 100회. 2.1.323 Code Mode(실험, opt-in).

**18-mcp**
- 2.1.335 `claude mcp add --web`(claude.ai 커넥터로 추가, 유료). 2.1.327 `claude mcp add-json <name> -`(토큰이 명령줄에 안 남음). 2.1.332 MCP 서버 제공 스킬(beta). 2.1.299 MCP 허용 규칙은 `mcp__<server>__*`.

**19-hooks**: 2.1.295 `onFailure: "block"`, 2.1.335 `Interrupt` 이벤트, 2.1.332 `PreSkillShellCommand`.

**20-skills**: 2.1.337 실행 중 스킬 백그라운드로 보내기. 2.1.290 영어 아닌 폴더 이름도 인식. 2.1.286 `verify` 스킬은 커밋 전 실행 안내. 2.1.332 MCP 서버 스킬.

**21-subagents**: 2.1.302 Desktop·VS Code는 서브에이전트를 항상 백그라운드로, fork 서브에이전트 기본. 2.1.319 `/tasks`에서 끝난 서브에이전트 다시 열기. 2.1.281 `/agents` 위저드 제거 안내.

**24-automation**: 2.1.332 "cloud scheduled task"로 이름 통일(`/routines` 유지). 2.1.330 반복 예약·`/loop` 최대 30일. 2.1.319 self-paced `/loop`는 끝난 턴에서 종료. 2.1.334 웹 예약 One-time·Custom(cron). 2.1.325 예약 작업이 스킬 실행 전 확인.

**14-git-with-teacher**: 2.1.329 `/code-review` 기본은 브랜치 전체. 2.1.281 `"attribution": false`.

## 새 장 후보
- 원격·클라우드: Remote Control, 클라우드 세션(No repository), `claude --desktop`, 백그라운드 세션·agents view. 공식 문서 확인 뒤 작성.
- 보류: Code Mode(실험 기능), Claude Mods(개발자용), Claude Tag(Slack·조직용) — 25-next-steps에 소개만.
