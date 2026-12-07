# 23. 비용 관리 & 절약 팁

> Claude Code를 더 스마트하게, 더 저렴하게 쓰는 방법을 알아봅니다.

---

## 비용 구조 한눈에 보기

Claude Code의 비용 방식은 크게 두 가지입니다.

| 구분 | 방식 | 특징 |
|------|------|------|
| **Claude.ai Pro / Max / Ultra** | 정액제 구독 | 월 고정 요금, API 비용 별도 없음 |
| **Anthropic API** | 종량제 | 사용한 토큰 수만큼 요금 발생 |

<strong>Claude.ai Pro/Max/Ultra 구독자</strong>는 구독료 안에 Claude Code 사용이 포함되어 있어 API 비용이 따로 청구되지 않습니다. `/usage`(예전 `/cost`는 이제 `/usage`의 별칭) 화면의 Session 블록 숫자는 API 사용자를 위한 것이므로 구독자는 참고용으로만 보면 됩니다.

<strong>API 사용자</strong>는 사용량에 따라 요금이 발생합니다. 공식 문서에 따르면 평균적으로 개발자 1인당 활동일 기준 하루 약 $13(월 $150~250), 90%의 사용자는 하루 $30 이하의 비용이 발생합니다.

---

## 토큰이란?

<strong>토큰(token)</strong>은 Claude가 텍스트를 처리하는 단위입니다.

- 영어 기준: 단어 약 1개 = 1~2 토큰
- 한국어 기준: 글자 약 2~3자 = 1 토큰
- 대략적으로: **4글자(영어) ≈ 1 토큰**

쉽게 말하면, Claude에게 파일을 읽히거나, 질문을 하거나, 답변을 받을 때마다 토큰이 소모됩니다. 컨텍스트(대화 맥락)가 길어질수록 더 많은 토큰이 사용됩니다.

---

## 비용이 많이 드는 상황

### 1. 긴 파일을 반복해서 읽을 때

Claude가 같은 파일을 여러 번 읽으면 그때마다 토큰이 소모됩니다. 10,000줄짜리 로그 파일을 통째로 읽히면 한 번에 수만 개의 토큰이 사용됩니다.

### 2. 컨텍스트를 오래 유지할 때

대화가 길어질수록 이전 내용을 모두 컨텍스트로 포함시켜야 합니다. 관련 없는 작업을 계속 같은 세션에서 진행하면 불필요한 정보가 쌓여 비용이 늘어납니다.

### 3. 고성능 모델을 사용할 때

Opus 모델은 Sonnet보다 강력하지만 토큰당 비용도 높습니다. 간단한 작업에 Opus를 쓰는 것은 비효율적입니다.

### 4. 자동화(CI/CD)에서 무분별하게 실행할 때

GitHub Actions 등으로 자동화하면 사람의 개입 없이 대량의 토큰이 소모될 수 있습니다.

---

## 절약 팁 8가지

### 팁 1: `/compact`로 컨텍스트 정리하기

대화가 길어졌을 때 `/compact` 명령어를 실행하면 이전 내용을 요약해서 컨텍스트 크기를 줄여줍니다.

```
/compact 코드 변경 사항과 테스트 결과 중심으로 요약해줘
```

이렇게 하면 중요한 정보는 유지하면서 불필요한 대화 내용은 압축됩니다.

CLAUDE.md에 압축 방식을 미리 지정할 수도 있습니다 (아래는 "압축할 때 테스트 결과와 코드 변경 위주로 남겨줘"라는 지침입니다):

```markdown
# Compact instructions

When you are using compact, please focus on test output and code changes
```

> **팁**: `/clear`를 쓰면 컨텍스트를 완전히 초기화할 수 있습니다. 전혀 다른 작업을 시작할 때 유용합니다. `/compact`는 요약하려고 대화 전체를 읽으므로 컨텍스트가 클수록 그 자체가 큰 요청이지만, `/clear`는 비용이 들지 않습니다. 무엇이 컨텍스트를 채우는지는 `/context`로 확인하세요.
>
> 오래 쉬었다가 보내는 첫 메시지는 캐시 수명이 지나 전체 컨텍스트를 다시 처리합니다. 긴 휴식 뒤라면 이어 가기보다 `/clear`로 새로 시작하는 편이 쌀 수 있습니다.

---

### 팁 2: 불필요한 파일 참조 피하기

막연한 요청은 Claude가 불필요하게 많은 파일을 읽게 만듭니다.

| 비효율적인 요청 | 효율적인 요청 |
|----------------|--------------|
| "이 코드베이스를 개선해줘" | "auth.ts의 login 함수에 입력 유효성 검사를 추가해줘" |
| "버그를 찾아줘" | "세션 만료 후 로그인이 실패하는 문제를 src/auth/에서 확인해줘" |

구체적인 요청일수록 Claude가 필요한 파일만 읽어서 토큰 소모가 줄어듭니다.

---

### 팁 3: Haiku 모델 활용하기

모든 작업에 고성능 모델을 쓸 필요는 없습니다.

| 모델 | 용도 | 비용 |
|------|------|------|
| **Haiku** | 간단한 질문, 파일 요약, 단순 작업 | 낮음 |
| **Sonnet** | 일반 작업·비용 절감용 선택 | 중간 |
| **Opus** | 복잡한 아키텍처 설계, 어려운 추론 | 높음 |

모델 전환은 세션 중에도 가능합니다:

```
/model haiku
```

또는 시작할 때 지정:

```bash
claude --model haiku
```

**`opusplan` 모드**: 계획 단계에서는 Opus, 실행 단계에서는 Sonnet으로 자동 전환되는 하이브리드 모드입니다.

```
/model opusplan
```

---

### 팁 4: Fast Mode 이해하고 활용하기

`/fast` 명령어로 Fast Mode를 켜면 모델이 최대 약 2.5배 빠르게 응답합니다. Anthropic API에서 Fable 5.2, Opus 5.5(기본), Opus 5를 지원하며 Opus 5는 연구 프리뷰입니다. Opus 4.8의 Fast Mode는 2026-11-30에 없어졌습니다(v2.1.316).

```
/fast
```

단, Fast Mode는 **토큰당 비용이 더 높습니다**. 속도가 중요한 순간(빠른 반복 작업, 실시간 디버깅)에만 사용하고, 장시간 자율 작업에는 끄는 것이 좋습니다.

> **참고**: 구독 플랜에서 Fast Mode는 기본 사용량에 포함되지 않고 <strong>사용 크레딧(usage credits)</strong>으로만 청구됩니다. 먼저 `/usage-credits`(예전 `/extra-usage`)로 사용 크레딧을 켜야 하며, 플랜 사용량이 남아 있어도 사용 크레딧에서 바로 차감됩니다.
>
> 대화 중간에 처음 켜면 그때까지의 대화 전체를 캐시 없는 Fast Mode 입력 단가로 다시 냅니다. 켤 거라면 세션 시작 때 켜세요.

---

### 팁 5: `/usage`로 주기적으로 확인하기

현재 세션의 토큰 사용량과 플랜 한도를 확인할 수 있습니다 (`/cost`, `/stats`는 같은 화면을 여는 별칭입니다). Session 블록은 API 사용자를 위한 것입니다:

```
/usage
```

출력 예시 (세션 블록):
```
Estimated cost:        $0.55
Total duration (API):  6m 20s
Total duration (wall): 6h 33m 10s
Total code changes:    0 lines added, 0 lines removed
Usage by model:
   claude-sonnet-4-6:  1.2k input, 5.3k output, 940.0k cache read, 50.0k cache write ($0.55)
Prompt cache (main):   14 requests · 91% of input tokens from cache · 2 misses (last 6m 10s ago, 310.2k tokens re-cached) · 1 expected rebuild (compaction or tool-result clearing) · warm (1h TTL, last activity 40s ago)
```

구독자는 상단 세션 비용은 참고용으로만 보고, 같은 화면의 <strong>플랜 사용량 바와 활동 통계</strong>를 확인하면 됩니다. 전체 화면 모드에서는 구독자에게 플랜 한도 막대가 세션 비용보다 먼저 보입니다(v2.1.326). 경고마다 원인과 한 줄 해결책이 붙고, `f`를 누르면 해결책을 적용합니다(v2.1.305). 스킬·서브에이전트·플러그인·MCP 서버별 사용 비중도 나옵니다.

상태 표시줄(status line)을 설정하면 아래처럼 비용과 컨텍스트 사용량을 실시간으로 볼 수도 있습니다:

<img src="/images/statusline-cost-tracking.png" alt="터미널 하단 상태 표시줄에 세션 비용이 표시된 화면" style={{width:'100%', maxWidth:'640px', borderRadius:'8px', margin:'0.75rem 0'}} />

<img src="/images/statusline-context-window-usage.png" alt="상태 표시줄에 컨텍스트 사용량 퍼센트가 표시된 화면" style={{width:'100%', maxWidth:'640px', borderRadius:'8px', margin:'0.75rem 0'}} />

*이미지 출처: [Claude Code 공식 문서](https://code.claude.com/docs)*

---

### 팁 6: CLAUDE.md 다이어트하기

CLAUDE.md는 **세션을 시작할 때 컨텍스트에 통째로 실리는** 파일입니다. 관련 없는 작업을 할 때도 그 토큰이 계속 자리를 차지하므로, 길수록 손해입니다.

**공식 권장**: CLAUDE.md는 핵심만 담아 200줄 안쪽으로 유지하고, PR 리뷰·DB 마이그레이션처럼 특정 작업에만 필요한 지침은 필요할 때만 불러오는 Skills로 옮기세요.

**다이어트 기준**

```
삭제해도 되는 것:
- 긴 배경 설명 ("이 프로젝트는 2023년부터...")
- 반복되는 당연한 내용 ("항상 최선을 다해주세요")
- 예시 코드 블록 여러 개 (하나만 남기거나 삭제)
- 모호한 규칙 ("좋은 코드를 작성하세요")

반드시 남길 것:
- 금지 사항 (절대 하지 말아야 할 것)
- 프로젝트 기술 스택 (1~3줄 요약)
- 자주 참조하는 파일 경로
- 언어/포맷 규칙 (구체적인 것만)
```

대부분의 CLAUDE.md는 정리하면 50% 이상 줄일 수 있습니다.

---

### 팁 7: 불필요한 파일 읽기 차단하기

`node_modules`, 빌드 결과물, 대용량 로그처럼 Claude가 읽을 필요 없는 파일은 <strong>권한 거부 규칙</strong>으로 차단할 수 있습니다. (`.claudeignore` 같은 전용 파일은 공식 기능이 아닙니다 — 파일 제외는 settings의 deny 규칙으로 합니다.)

프로젝트의 `.claude/settings.json`에 추가하세요:

```json
{
  "permissions": {
    "deny": [
      "Read(./node_modules/**)",
      "Read(./dist/**)",
      "Read(./build/**)",
      "Read(./coverage/**)",
      "Read(**/*.log)"
    ]
  }
}
```

**언제 특히 효과적인가**
- 모노레포처럼 파일 수가 많은 프로젝트
- "이 프로젝트를 전체적으로 분석해줘" 요청을 자주 할 때
- GitHub Actions 등으로 Claude를 반복 실행할 때

### 팁 8: 확장 사고(Extended Thinking) 조절하기

Claude Code는 기본적으로 <strong>확장 사고</strong>(답하기 전에 깊이 생각하는 기능)가 켜져 있고, 이 사고 토큰도 출력 토큰으로 과금됩니다. 복잡한 작업엔 도움이 되지만, 단순 작업에서는 비용이 커지는 대표 원인입니다.

- `/effort` 명령어로 사고 깊이를 조절할 수 있습니다 (low / medium / high 등)
- 간단한 작업이 많은 날엔 `/effort low`로 낮추면 토큰이 크게 절약됩니다
- 복잡한 설계·디버깅 때만 high 이상으로 올리세요

---

## 모델별 비용 비교 (간략)

| 모델 | 특징 | API 기준 |
|------|------|----------|
| Haiku | 빠르고 저렴, 간단한 작업 | 가장 저렴 |
| Sonnet | 균형 잡힌 성능, 일반 코딩 작업 | 중간 |
| Opus | 고성능, 복잡한 추론 | 비쌈 |
| Fable | 최상위 모델, 가장 어려운 장기 작업 | 가장 비쌈 |
| Opus (Fast Mode) | Opus 속도 최대 2.5배, 토큰 비용 높음 | Opus보다 비쌈 |

> 정확한 토큰 단가는 [Claude Platform 가격 문서](https://platform.claude.com/docs/en/about-claude/pricing)를, 구독 요금제는 [claude.com/pricing](https://claude.com/pricing)을 참고하세요.

---

## Claude.ai Max 플랜의 장점

Claude.ai Pro·Max·Ultra 구독자는 **API 종량제 비용 없이** Claude Code를 사용할 수 있습니다.

- 월정액 안에 Claude Code 사용 포함
- 추가 API 키 불필요
- 비용 걱정 없이 다양한 실험 가능
- Max·Ultra 플랜은 더 높은 사용량 한도
- 사용량은 5시간 한도(“5-hour limit”)와 주간 한도로 관리되며, Fable은 주간 한도가 따로 있습니다(v2.1.312)

> **단, Fast Mode와 1M 컨텍스트 초과 분은 사용 크레딧(usage credits)으로 청구될 수 있습니다.**

---

## 팀 비용 관리

API를 팀 단위로 사용하는 경우:

- **Workspace 지출 한도 설정**: [Anthropic Console](https://platform.claude.com)에서 팀 전체 지출 한도를 설정할 수 있습니다.
- **사용량 대시보드**: Console에서 팀원별 비용과 사용량을 확인할 수 있습니다.
- **에이전트 팀 주의**: Agent Teams(여러 Claude 인스턴스 동시 실행)는 실험 기능으로 기본 비활성화되어 있으며(`CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1` 설정 필요), 팀원들이 Plan Mode로 돌 때 표준 세션보다 약 7배 많은 토큰을 소모합니다.

> 💡 **끼리끼리** 플러그인은 작업 특성에 맞게 에이전트 팀을 자동 구성하고, **품앗이**는 Codex가 설치되어 있으면 저렴한 모델로 병렬 개발하고, 없으면 Claude만으로도 동작합니다.

---

## 정리: 비용 절약 체크리스트

```
✅ 작업이 끝나면 /clear로 컨텍스트 초기화
✅ 관련 없는 작업은 새 세션에서 시작
✅ 구체적인 파일명과 함수명을 명시
✅ 간단한 작업은 Haiku 모델 사용
✅ Fast Mode는 필요할 때만 켜기
✅ /usage로 주기적으로 확인
✅ CLAUDE.md에 compact 지침 설정
✅ CLAUDE.md는 핵심 규칙만 남기고 주기적으로 다이어트
✅ permissions.deny 규칙으로 node_modules, 빌드 결과물 차단
✅ 단순 작업이 많을 땐 /effort low로 사고 깊이 낮추기
```

## 현재 모델과 API 표준 단가

**2026-12-06 확인, 입력/출력 100만 토큰당 USD. 구독료와 별개이며 캐시·배치 등 할인은 제외합니다.**

| 모델 | Anthropic API ID | 입력 | 출력 |
|---|---|---:|---:|
| Opus 5.5 | `claude-opus-5-5` | $4 | $20 |
| Sonnet 5.5 | `claude-sonnet-5-5` | $2 | $10 |
| Fable 5.2 | `claude-fable-5-2` | $8 | $40 |
| Haiku 5.5 | `claude-haiku-5-5` | $0.10 | $0.50 |

Sonnet 5.5(v2.1.284), Haiku 5.5(v2.1.293), Fable 5.2(v2.1.321)가 각각 Anthropic API의 기본 Sonnet·Haiku·Fable 모델입니다. Haiku 5.5는 100K 토큰을 넘는 프롬프트에 $0.50/$2.50이 적용됩니다. Sonnet 5.5의 캐시 읽기는 100만 토큰당 $0.10입니다(v2.1.296). Anthropic 계정에서는 v2.1.280부터 Opus 5.5가 기본입니다. `/model` 별칭은 제공자와 설정에 따라 달라지므로 `/status`로 실제 선택을 확인하세요. Opus 5.5 Fast Mode는 $8/$40, API 기준 Fable 5.2 Fast Mode는 $16/$80이며 구독 포함 사용량이 아니라 사용 크레딧으로 청구됩니다. Opus 5.5의 Fast Mode는 연구 프리뷰 표시가 빠졌습니다(v2.1.304).

`/effort`는 `low`, `medium`, `high`, `xhigh`, `max`를 지원하는 모델에서 사고 깊이를 조절합니다. Opus 5.5·Sonnet 5.5·Haiku 5.5·Fable 5.2의 기본은 `medium`이고, Opus 5.5·Sonnet 5.5·Haiku 5.5·Fable 모델은 thinking을 끌 수 없습니다. `ultracode`는 모델의 사고 단계가 아니라 Claude Code 설정으로, 켜면 현재 effort 수준 그대로 큰 작업마다 동적 워크플로를 돌립니다(`claude --effort ultracode`로 시작하면 `xhigh`로 켜집니다). 비용과 병렬 작업이 늘 수 있으므로 입문 기본값으로 켤 필요는 없습니다.

출처: [Models](https://platform.claude.com/docs/en/about-claude/models/overview), [Pricing](https://platform.claude.com/docs/en/about-claude/pricing), [Model configuration](https://code.claude.com/docs/en/model-config), [Fast mode](https://code.claude.com/docs/en/fast-mode), [Costs](https://code.claude.com/docs/en/costs)
