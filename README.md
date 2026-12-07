# CC101 — Claude Code 한국어 입문 가이드

> **읽고, 바로 따라 해 보는 Claude Code 한국어 가이드**

🌐 **사이트**: [cc101.axwith.com](https://cc101.axwith.com) · 🧪 **실습 코스**: [cc101.axwith.com/ko/practice](https://cc101.axwith.com/ko/practice)

![CC101 첫 화면](docs/readme/home.png)

---

## 소개

CC101은 Claude Code를 처음 쓰는 한국어 사용자를 위한 입문 가이드입니다. 공식 문서를 기준으로 설치부터 CLAUDE.md, MCP, Skills, Hooks, 서브에이전트, 원격·클라우드까지 정리했고, 실습 폴더 하나로 직접 따라 해 보는 실습 코스 10개를 함께 제공합니다.

**만든 사람: [GPTaku](https://www.threads.com/@gptaku_ai)** — 가이드 업데이트와 AI 활용 이야기는 Threads에서 공유합니다. 실습에 쓰는 [gptaku_plugins](https://github.com/fivetaku/gptaku_plugins)도 함께 만들고 있습니다.

[Codex 101](https://swhan0329.github.io/codex-101/)에서 영감을 받아 Claude Code 버전으로 제작했습니다.

---

## 무엇이 들어 있나

| 구성 | 내용 |
|---|---|
| **기초 필수** (`/ko`) | 18개 장 — 시작하기 전에, 설치, 초보자 워크플로우, 프롬프트 플레이북, 권한·Auto Mode, CLAUDE.md, 세션 관리, Git, 문제 해결 |
| **고급 확장** (`/ko/advanced`) | 9개 장 — MCP, Hooks, Skills·플러그인, 서브에이전트·Agent Teams, 워크스페이스 설계, 비용, 자동화, 원격·클라우드 |
| **실습 코스** (`/ko/practice`) | 레벨별 실습 10개 — 실습 폴더를 받아 `/lab` 하나로 이어서 진행 |

- Claude Code **v2.1.337**(2026-12) 기준, 공식 문서([code.claude.com/docs](https://code.claude.com/docs))와 대조해 정리
- 가이드 장 끝의 **"이 장을 직접 해 보기"** 상자가 관련 실습으로 바로 연결합니다

![가이드 장에서 실습으로 이어지는 링크](docs/readme/chapter.png)

---

## 실습 코스 10개

실습 폴더([cc101-lab.zip](https://cc101.axwith.com/downloads/cc101-lab.zip))를 Claude Code 데스크톱 앱으로 열고 `/lab`을 보내면, 답 맨 아래의 **지금 보낼 말**을 복사해 보내는 방식으로 10개가 이어집니다. 자료는 모두 공개 자료이거나 교육용 가상 파일입니다.

![실습 코스 첫 화면](docs/readme/practice.png)

| 레벨 | 실습 |
|---|---|
| **Lv.1 기본기** | 1 폴더 둘러보기와 다운로드 폴더 정리 · 2 회의록에서 할 일 뽑기 · 3 영수증 PDF로 정산표 |
| **Lv.2 자료 만들기** | 4 공장 데이터로 보고서와 대시보드 · 5 오늘 이슈 한 장 자료 |
| **Lv.3 내 작업 공간** | 6 CLAUDE.md에 나를 알려 주기 · 7 반복 요청을 스킬로 (skillers-suda) |
| **Lv.4 플러그인으로 맡기기** | 8 검토 팀에게 맡기기 (kkirikkiri) · 9 만들고 싶은 도구 기획하기 (show-me-the-prd) · 10 공식 문서로 훅 만들기, /wrap 으로 이어 하기 (docs-guide) |

- 실습마다 페이지가 따로 있고, 단계별 요청문과 **Claude 데스크톱 앱 실제 화면**이 들어 있습니다
- 실습 7~10은 [gptaku_plugins](https://github.com/fivetaku/gptaku_plugins) 플러그인을 씁니다. 실습 폴더의 `.claude/settings.json`이 플러그인을 켜 두어, 폴더를 신뢰하면 바로 쓸 수 있습니다

<p>
  <img src="docs/readme/practice-detail.png" alt="실습 상세 페이지" width="72%" />
  <img src="docs/readme/mobile.png" alt="모바일 화면" width="24%" />
</p>

---

## 기능

- 🌐 한국어 / 영어 전환
- 🌙 다크 / 라이트 모드
- 📱 반응형(모바일 목차 포함)
- ⚡ Next.js SSG 정적 페이지

---

## 기술 스택

| 기술 | 버전 |
|-----|------|
| Next.js | 16.x (App Router, Turbopack) |
| React | 19 |
| TypeScript | 5.x |
| Tailwind CSS | 4.x (+ typography) |
| next-mdx-remote | RSC + remark-gfm |

---

## 로컬 개발

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

## 검증

```bash
node scripts/check-content.mjs          # 섹션·언어 파일·본문 내부 링크
node scripts/check-author.mjs           # Footer의 한국어·영어 저자 렌더
node --test scripts/check-guidance.mjs  # 보안 설명 회귀·Hook 경로 차단 실행
pnpm exec tsc --noEmit
pnpm build
node scripts/check-rendered.mjs         # 빌드 HTML(/ko, /ko/advanced)의 앵커·장 간 링크·저자·인용
```

현재 문서 버전은 **1.5.2 (2026-12-07)**입니다. 변경 내용은 [CHANGELOG.md](CHANGELOG.md)에 기록합니다. 콘텐츠를 바꾸면 두 언어를 함께 확인하세요.

---

## 콘텐츠 구조

```
content/
├── sections.json        # 장 목록(id·순서·tier·제목·관련 실습 practice)
├── practice.json        # 실습 10개 메타데이터(scripts/gen_practice.py가 생성)
├── ko/                  # 한국어 장 + practice/ (실습 페이지)
└── en/                  # 영어 장
public/
├── images/practice/     # 실습 화면 캡처(pNN-K.jpg)
└── downloads/cc101-lab.zip
```

- 장 추가: `sections.json`에 항목을 넣고 `content/ko`, `content/en`에 마크다운을 만들면 코드 수정 없이 나타납니다
- 실습 수정: 실습 폴더의 `/lab` 안내 파일을 고친 뒤 `python3 scripts/gen_practice.py`로 실습 페이지를 다시 만듭니다

---

## 기여하기

잘못된 내용 수정, 공식 문서 업데이트 반영, 영어 콘텐츠 보완, 새 장·실습 제안 모두 환영합니다.

1. 저장소를 Fork합니다
2. 브랜치를 만듭니다 (`git checkout -b fix/오류수정`)
3. 변경을 커밋합니다 (`git commit -m 'fix: 오류 수정'`)
4. 브랜치에 Push합니다
5. Pull Request를 엽니다

---

## 라이선스

MIT License — 자유롭게 사용, 수정, 배포할 수 있습니다.

---

⭐ 도움이 됐다면 **Star**를 눌러 주세요. 가이드를 계속 업데이트하는 힘이 됩니다.
