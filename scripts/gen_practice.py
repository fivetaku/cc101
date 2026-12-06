#!/usr/bin/env python3
"""실습 코스 페이지 생성: ~/cc101-lab 안내 스킬(references)을 정본으로 content/ko/practice/*.md를 만든다.
사용: python3 scripts/gen_practice.py [lab 경로]  (기본 ~/cc101-lab)"""
import re, sys, pathlib
LAB = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else pathlib.Path.home() / 'cc101-lab')
REF = LAB / '.claude/skills/lab/references'
OUT = pathlib.Path(__file__).resolve().parent.parent / 'content/ko/practice'

# 블록 파일 → (블록 제목, 단계별 캡처 이름). None이면 캡처 없음
COURSES = {
  1: ('첫걸음', '처음 쓰는 분 · 약 20분', [
      ('1-block0-start.md', ['c1-02']),
      ('1-block1-downloads.md', ['c1-03', 'c1-05', 'c1-06', 'c1-07']),
      ('1-block2-wrap.md', ['c1-08', 'c1-09'])]),
  2: ('자료 만들기', '사무·기획 · 약 25분', [
      ('2-block1-graph.md', ['c2-10', 'c2-12', 'c2-13']),
      ('2-block2-meeting.md', ['c2-14', 'c2-15']),
      ('2-block3-receipts.md', ['c2-16', 'c2-17']),
      ('2-block4-issue.md', ['c2-18', 'c2-20'])]),
  3: ('내 작업 공간', '모든 사용자 · 약 20분', [
      ('3-block1-about-me.md', ['c3-21', 'c3-24', 'c3-25']),
      ('3-block2-skill.md', ['c3-26', 'c3-27', 'c3-28', 'c3-29']),
      ('3-block3-wrap.md', ['c3-30', 'c3-31'])]),
}

def esc(t):  # MDX에서 중괄호·꺾쇠는 JSX로 읽히므로 이스케이프
    return t.replace('{', '\\{').replace('}', '\\}').replace('<', '&lt;')

def parse(path):
    s = path.read_text()
    intro = re.search(r'## 시작 답.*?설명\(이 글 그대로\):\n```\n(.*?)\n```', s, re.S).group(1).split('\n')
    steps = []
    for m in re.finditer(r'^### (단계 \d+\.?\s*[^\n]*|새 대화에서)\n```\n(.*?)\n```(.*?)(?=^### |^## )', s, re.M | re.S):
        head, req, rest = m.groups()
        chk = re.search(r'^확인할 것: (.*)$', rest, re.M)
        steps.append((head, req, chk.group(1) if chk else ''))
    stuck = re.search(r'### 막히면\n(\|.*?)\n\n', s, re.S)
    return intro[0], intro[1:], steps, stuck.group(1) if stuck else ''

OUT.mkdir(parents=True, exist_ok=True)
for n, (title, meta, blocks) in COURSES.items():
    L = [f'*{meta}* — 실습 폴더 `cc101-lab`에서 `/lab`을 보내면 아래 순서대로 안내가 나옵니다. 이 페이지는 같은 내용을 미리 보거나 안내 없이 따라 할 때 씁니다.', '']
    for fname, shots in blocks:
        btitle, bdesc, steps, stuck = parse(REF / fname)
        L += [f'## {esc(btitle)}', '', *[esc(x) for x in bdesc], '']
        for i, (head, req, chk) in enumerate(steps):
            label = '새 대화에서' if head == '새 대화에서' else re.sub(r'^단계 (\d+)\.?\s*', r'\1. ', head)
            L += [f'### {esc(label)}', '']
            if head == '새 대화에서':
                L += ['새 대화를 엽니다(데스크톱 앱은 **새로 만들기**, 터미널은 `/clear`). 그리고 아래를 보냅니다.', '']
            L += ['```text', req, '```', '']
            if i < len(shots) and shots[i]:
                L += [f'![{esc(label)} 결과 화면](/images/practice/{shots[i]}.jpg)', '']
            if chk:
                L += [f'**확인할 것** — {esc(chk)}', '']
        if fname == '1-block1-downloads.md':
            L += ['### 4. 그만두기', '', '지우기 전에 Claude가 지울 목록과 번호 선택지를 먼저 보여 줍니다. 이번에는 그만두기를 고릅니다.', '',
                  '```text', '3', '```', '', '![4. 그만두기 결과 화면](/images/practice/c1-07.jpg)', '',
                  '**확인할 것** — 거절해도 아무 일도 일어나지 않았는지(중복 파일이 그대로 남아 있는지).', '']
        if stuck:
            L += ['<details>', '<summary>막히면</summary>', '', esc(stuck), '', '</details>', '']
    (OUT / f'course-{n}.md').write_text('\n'.join(L))
    print('wrote', OUT / f'course-{n}.md', len(L))
