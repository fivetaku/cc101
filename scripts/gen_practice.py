#!/usr/bin/env python3
"""실습 페이지 생성: ~/cc101-lab 안내 스킬(references)을 정본으로 content/practice.json과 content/ko/practice/NN.md를 만든다.
캡처는 public/images/practice/pNN-K.jpg가 있으면 단계에 붙는다. K는 단계 번호, 새 대화는 n1·n2.
사용: python3 scripts/gen_practice.py [lab 경로]  (기본 ~/cc101-lab)"""
import json, re, sys, pathlib
LAB = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else pathlib.Path.home() / 'cc101-lab')
REF = LAB / '.claude/skills/lab/references'
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'content/ko/practice'
IMG = ROOT / 'public/images/practice'

LEVELS = {1: ('기본기', 'Basics'), 2: ('자료 만들기', 'Making materials'), 3: ('내 작업 공간', 'My workspace'), 4: ('플러그인으로 맡기기', 'Delegate with plugins')}
# 번호: (파일, 레벨, 분, 영문 제목, 한 줄 설명, 영문 한 줄 설명)
PRACTICES = {
  1: ('01-downloads.md', 1, 15, 'Tour and tidy a folder', '폴더 둘러보기, 다운로드 폴더 정리로 5단계 한 바퀴, 지우기 거절, 되돌리기', 'Explore the folder, tidy downloads through the 5-step loop, refuse a delete, roll back'),
  2: ('02-meeting.md', 1, 8, 'To-dos from meeting notes', '회의록 3개에서 할 일 표, 줄마다 원문 근거', 'A to-do table from three meeting notes, with a source line for each row'),
  3: ('03-receipts.md', 1, 8, 'Receipts to a sheet', '영수증 PDF 6장을 엑셀로 열리는 정산표로, 합계 대조', 'Six receipt PDFs to a spreadsheet, totals checked'),
  4: ('04-factory.md', 2, 12, 'Factory report and dashboard', '가상 공장 CSV로 1분기 보고서와 한 화면 대시보드, 숫자마다 출처', 'A quarterly report and one-page dashboard from factory CSVs, with a source for every number'),
  5: ('05-issue.md', 2, 10, "One-page brief on today's news", '웹에서 오늘 화제 3개를 찾고 하나를 골라 출처 달린 HTML 한 장', 'Find three topics on the web and turn one into a sourced one-page HTML'),
  6: ('06-about-me.md', 3, 10, 'Tell CLAUDE.md about you', '질문 8개에 답해 CLAUDE.md "나에 대해"를 채우고 새 대화에서 확인', 'Answer eight questions, fill "About me" in CLAUDE.md, check it in a new chat'),
  7: ('07-skill.md', 3, 15, 'Make a skill with skillers-suda', '주간 보고를 다듬고 skillers-suda 플러그인으로 /weekly 스킬 만들기', 'Polish a weekly report and have the skillers-suda plugin build a /weekly skill'),
  8: ('08-team.md', 4, 15, 'A review team with kkirikkiri', 'kkirikkiri 플러그인으로 세 관점 검토 팀을 꾸려 보고서 검토, 고쳐서 v2', 'Build a three-view review team with the kkirikkiri plugin and revise the report'),
  9: ('09-prd.md', 4, 12, 'Plan a tool with show-me-the-prd', 'show-me-the-prd 플러그인으로 매주 보고서 도구 기획 문서, 확인할 가정 3개', 'Draft a planning doc for a weekly-report tool with show-me-the-prd, pick three assumptions to check'),
  10: ('10-hook-wrap.md', 4, 15, 'Hooks from the docs, then /wrap', 'docs-guide로 공식 문서 확인, 파일 변경을 기록하는 훅, /wrap 기록과 이어 하기', 'Check the official docs with docs-guide, build a change-logging hook, then /wrap and pick up in a new chat'),
}

def esc(t):  # MDX에서 중괄호·꺾쇠는 JSX로 읽히므로 이스케이프
    return t.replace('{', '\\{').replace('}', '\\}').replace('<', '&lt;')

def parse(path):
    s = path.read_text()
    title = re.search(r'^# 실습 \d+ — (.*)$', s, re.M).group(1)
    intro = re.search(r'## 시작 답.*?설명\(이 글 그대로\):\n```\n(.*?)\n```', s, re.S).group(1).split('\n')
    steps = []
    for m in re.finditer(r'^### (단계 \d+\.?\s*[^\n]*|새 대화에서(?: 2)?)\n(.*?)(?=^### |^## )', s, re.M | re.S):
        head, body = m.groups()
        req = re.match(r'```\n(.*?)\n```', body, re.S)
        chk = re.search(r'^확인할 것: (.*)$', body, re.M)
        say = re.search(r'^지금 보낼 말: `([^`]+)`', body, re.M)
        steps.append((head, req.group(1) if req else (say.group(1) if say else None), chk.group(1) if chk else '', body))
    stuck = re.search(r'### 막히면\n(\|.*?)\n\n', s, re.S)
    return title, intro[1:], steps, stuck.group(1) if stuck else ''

def shots(n, key):
    # 선택 창·팀 작업 같은 중간 화면(pNN-K-*.jpg)을 먼저, 결과 화면(pNN-K.jpg)을 마지막에
    extra = sorted(f for f in IMG.glob(f'p{n:02d}-{key}-*.jpg') if not f.stem.endswith('typed'))
    main = IMG / f'p{n:02d}-{key}.jpg'
    return [f'/images/practice/{f.name}' for f in extra + ([main] if main.exists() else [])]

OUT.mkdir(parents=True, exist_ok=True)
practices = []
for n, (fname, level, minutes, title_en, desc_ko, desc_en) in PRACTICES.items():
    title, desc, steps, stuck = parse(REF / fname)
    L = [*[esc(x) for x in desc], '']
    k = 0
    for head, req, chk, body in steps:
        if head.startswith('새 대화에서'):
            key = 'n2' if head.endswith('2') else 'n1'
            label = head
            L += [f'#### {label}', '', '새 대화를 엽니다(데스크톱 앱은 **새로 만들기**, 터미널은 `/clear`). 그리고 아래를 보냅니다.', '']
        else:
            k += 1
            key = str(k)
            label = re.sub(r'^단계 (\d+)\.?\s*', r'\1. ', head)
            L += [f'#### {esc(label)}', '']
            if req is None:  # 요청문 없이 번호만 보내는 단계(그만두기 등)
                first = re.search(r'^참가자가 `([^`]+)`', body, re.M)
                req = first.group(1) if first else None
        if req:
            L += ['```text', req, '```', '']
        for img in shots(n, key):
            what = '선택 창' if '-card' in img else '작업 중 화면' if '-team' in img else '결과 화면'
            L += [f'![{esc(label)} {what}]({img})', '']
        if chk:
            L += [f'**확인할 것** — {esc(chk)}', '']
    if stuck:
        L += ['<details>', '<summary>막히면</summary>', '', esc(stuck), '', '</details>', '']
    out = OUT / f'{n:02d}.md'
    out.write_text('\n'.join(L))
    practices.append({'id': f'practice-{n:02d}', 'order': n, 'level': level, 'title_ko': title, 'title_en': title_en,
                      'description_ko': desc_ko, 'description_en': desc_en, 'minutes': minutes,
                      'file_ko': f'ko/practice/{n:02d}.md', 'file_en': f'en/practice/{n:02d}.md'})
    print('wrote', out.name, len(L), 'lines')

cfg = {'levels': {str(k): {'ko': v[0], 'en': v[1]} for k, v in LEVELS.items()}, 'practices': practices}
(ROOT / 'content/practice.json').write_text(json.dumps(cfg, ensure_ascii=False, indent=2) + '\n')
print('wrote practice.json', len(practices))
