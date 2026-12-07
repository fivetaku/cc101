# CC101 실습 코스 — 재활용 그림 목록과 촬영 목록 (초안)

작성 2026-12-05. 강의 저장소 `~/axwith-lecture` 이미지 약 2,300개를 과정별 7갈래로 조사한 결과다. 경로 앞부분 `~/axwith-lecture/`는 `AL/`로 줄인다.

결론: 강의 자료 어디에도 지금 쓸 수 있는 Claude Code 실사용 화면 캡처는 없다(있는 것은 Codex 앱, 터미널 흉내 카드, v2.0~2.1.86 시절 구 UI뿐). 따라 하기 캡처는 새로 찍고, 개념 그림·결과물 예시만 재활용한다.

## 1. 그대로 쓸 수 있는 것

| 그림 | 경로 | 쓸 곳 |
|---|---|---|
| AI 활용 5단계 | `AL/30-courses/fastcampus-cc-june-seminar/_decks/seminar/assets/five-step-framework-01.png` | 06-workflow, 실습 코스 소개, 활용 방식 장 |
| 에이전트 루프(글자만) | `AL/decks/happyour-01/assets/agent-loop.png` | 09-core-concepts (기존 `agentic-loop.svg`와 택1) |
| 디버깅 순환 / 작업 순서 | `AL/30-courses/gpters-agent-speed-seminar/_decks/assets/G-16.png`, `G-09.png` | 16-debugging-workflow (문구 일부 일반어로) |
| 복구 경로 | `AL/30-courses/fastcampus-cc-may-seminar/_decks/seminar/assets/recovery-paths.png` | 16-debugging-workflow, 코스 4 되돌리기 |
| 강아지 훈련 / 횡단보도 | `AL/images/2026-11-24/dog-training-wide-01.png`, `AL/30-courses/tes-codex-2026/_orientation/deck/assets/dog-crosswalk-wide.png` | 11-claude-md·20-skills / 04-security·10-sandbox·코스 1 삭제 거절 |
| 흩어진 자료·기록 순환·불어나는 폴더 | `AL/30-courses/kimm-equipment-ai-2026/_decks/morning/assets/gen/{scattered-docs,context-cycle,growing-folders}.png` | 22-workspace-design, 13-session, 코스 3 |
| 채팅창 대 내 폴더 | `AL/images/2026-10-10/archi-chat-vs-folder-01.png` | 01-what-is-cc, 코스 1 도입 |
| 직장인 상황 만화 4종 | `AL/decks/happyour-01/assets/situation{1..4}-*.png` | 00·01·15장, 코스 2 도입 |
| 작업 공간 일러스트 | `AL/images/2026-11-20/orientation-workspace-01.png`, `AL/images/2026-10-06/tes-ws-{prepared,anatomy}-01.png`(파일명 변경) | 22-workspace-design, 코스 표지 |
| 도서관 ERD | `AL/30-courses/bptc/_sessions/4회차_덱/assets/library-erd-v2.png` | 코스 4 할 일 앱 데이터 구조 |
| OpenAlex 그래프 수정 전·후 | `AL/30-courses/kimm-equipment-ai-2026/_decks/afternoon/assets/practice1-chart.png` → `_lab-archive/rehearsal-r5-plugins-20261014/docs-guide/ai_agent_papers_korean.png` | 코스 2 "말로 그래프 고치기" |
| 오늘 이슈 한 장 HTML | `AL/30-courses/tes-codex-2026/_orientation/deck/assets/r1-15-html.jpg` | 코스 2 완성 예시 |
| 칸반 앱·랜딩·벽돌깨기 | `AL/20-research/모델비교-opus4.8-vs-fable5/viz-ab/{kanban_*,viz_landing_*,game_*}.png` | 코스 4 완성 예시, 02-use-cases |

## 2. 손보면 쓸 것

- Codex·ChatGPT 대조 만화(회의록 찾기, "어디까지 됐어?", 주간 보고·접수 마감·품질 보고 스킬): `AL/images/2026-11-18`, `2026-11-19`. 로고·AGENTS.md를 Claude Code·CLAUDE.md로 바꿔 재생성 → 13-session, 20-skills, 코스 3 도입.
- 공식 홍보 이미지 추정(Agent view, 루틴, /goal 영상): `AL/30-courses/fastcampus-cc-may-seminar/_decks/seminar/assets/{agent-view,routines}.png`, `_demos/media/goal-official.mp4`. 출처 확인 또는 재촬영.
- 개념 도식 문구 교체: `G-01`, `G-17`, `G-00`(gpters), `chart-rules-onoff.png`(출처 재확인), 에이전트 팀·동적 워크플로 도식(june `agent-teams-mechanism-01.png`, `dynamic-workflow-mechanism-01.png`, 현행 기능명 확인).
- 카드뉴스·김밥지도 GIF(bptc `clip-02-deck/assets/{cardnews,deepresearch}.gif`): 전 프레임 검토, 정지 이미지·mp4로 변환.

## 3. 쓰지 않을 것

- 실명·계정·사용자 경로가 찍힌 캡처(TES binna 원본 505장, 계정 메뉴, Codex 사이드바 등)
- 고객사 로고·내부 자료(TES, BPTC·장금상선·흥아, 초록우산 대시보드, Classtica 화면)
- 강사 카드·스레드 카드·QR, 제3자 영상(Jev·Gemini)·기사 캡처
- 모델명·요금이 박혀 금방 낡는 차트, v2.0~2.1.86 구 CLI 화면
- `cc101/image/` 23개: `public/images`와 바이트 단위 동일한 사본

## 4. 촬영 목록 (초안)

촬영 원칙:
- 실명 없는 계정, 실습 폴더는 `~/cc101-lab`(맥), `C:\cc101-lab`(윈도우)
- 창 크기·글자 크기 고정, 다크 기본(필요 장면만 라이트 추가)
- 미션마다 기본 4컷: 요청 입력 → 승인 창 → 결과 파일 → 확인 화면
- 상태줄 플러그인·bypass 모드는 끄고 기본 화면으로

| 코스 | 미션 | 맥 | 윈도우 | 재활용 연결 |
|---|---|---|---|---|
| 1 첫걸음 | 설치·로그인 첫 화면 | ● | ● | — |
| 1 | 빈 폴더 "이 폴더는 뭐 하는 곳이야?" | ● | ● | 채팅창 대 내 폴더 |
| 1 | 다운로드 폴더 정리(계획 파일 → 옮기기 → 전후 대조) | ● | ● | TES 더미 파일 13종 구성 |
| 1 | "중복 파일 지워 줘" 거절·되돌리기 | ● | ● | 횡단보도 일러스트 |
| 2 자료 만들기 | 공개 CSV → HTML 차트, 숫자 3개 대조 | ● | | OpenAlex 전·후 그래프 |
| 2 | 오늘 이슈 한 장 자료 | ● | | 오늘 이슈 HTML |
| 2 | 회의록 → 할 일·담당자 | ● | | — |
| 2 | PDF 여러 개 → 엑셀 표 | | ● | — |
| 3 내 작업 공간 | 인터뷰로 CLAUDE.md "나에 대해" | ● | ● | 강아지 훈련 |
| 3 | 반복 요청 → 스킬 만들기·새 세션 호출 | ● | | 스킬 만화(재생성) |
| 3 | 기록 남기기 → 새 세션 이어 읽기 | ● | | 기록 순환, 회의 만화(재생성) |
| 4 만들어 보기 | 소개 페이지 만들어 브라우저로 열기 | ● | | 랜딩 예시 |
| 4 | 할 일 앱 기획 문서 → 구현 → 수정 | ● | | 칸반 예시, 도서관 ERD |
| 4 | 일부러 넣은 버그 찾기·git 되돌리기 | ● | | 디버깅 순환, 복구 경로 |
| 5 확장하기 | 저장 전 검사 훅 | ● | | — |
| 5 | MCP 서버 하나 연결 | ● | | — |
| 5 | 서브에이전트 세 갈래 동시 조사 | ● | | — |
| 5 | 예약 실행 등록 | ● | | 밤 사무실 일러스트 |

미확정: binna가 Windows PC인지, 데스크톱 앱과 CLI 중 어느 쪽을 기본 화면으로 찍을지.
