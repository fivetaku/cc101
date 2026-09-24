import assert from 'node:assert/strict'
import { readFileSync, mkdtempSync, mkdirSync, symlinkSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { test } from 'node:test'

for (const lang of ['ko', 'en']) {
  const read = (name) => readFileSync(new URL(`../content/${lang}/${name}.md`, import.meta.url), 'utf8')
  test(`${lang}: playbook enters Plan Mode using the documented command`, () => {
    const text = read('07-prompt-playbook')
    assert.match(text, lang === 'ko' ? /\(\/plan으로 Plan Mode 진입 후\)/ : /\(After entering Plan Mode with \/plan\)/)
    assert.doesNotMatch(text, /Shift\+Tab (?:두 번|twice)/)
    assert.match(text, /\(#06-workflow\)/)
    assert.match(read('06-workflow'), /\/plan/)
  })
  test(`${lang}: playbook bounds work without claiming measured token savings`, () => {
    const text = read('07-prompt-playbook')
    assert.match(text, lang === 'ko' ? /절감률을 측정한.*아닙니다/ : /not.*measured token savings/)
    assert.match(text, lang === 'ko' ? /간단한.*별도 계획/ : /[Ss]imple.*separate plan/)
    assert.match(text, lang === 'ko' ? /차트나 HTML.*만들지 마/ : /[Dd]o not create charts or HTML/)
    assert.match(text, lang === 'ko' ? /2회.*해결되지 않으면.*멈추/ : /after 2 attempts.*stop/)
    assert.match(text, lang === 'ko' ? /관련 검사부터/ : /[Ss]tart with relevant checks/)
    assert.doesNotMatch(text, /통과할 때까지 고쳐줘|fix it until they pass|Read the examples in legal\/past-contracts\/|폴더의 예시들을 읽고/)
    assert.match(text, /\(#23-cost\)/)
  })
  test(`${lang}: sensitive-file guidance describes indirect reads and sandbox enforcement`, () => {
    const text = read('04-security-privacy')
    assert.doesNotMatch(text, /절대 건드리지 못|can never touch/)
    assert.match(text, /Python/)
    assert.match(text, /denyRead/)
  })
  test(`${lang}: approval guidance is mode-dependent`, () => {
    const text = read('04-security-privacy')
    assert.ok(!/상위 폴더의 파일은 명시적 허락 없이 못|cannot change files in parent folders without explicit permission|위험한 명령은 승인 없이 실행하지|won't run dangerous commands without approval/.test(text))
    assert.match(text, /Auto/)
  })
  test(`${lang}: manual-only commit example instructs direct invocation`, () => {
    const text = read('20-skills')
    const example = text.slice(text.indexOf('### Step 2:'), text.indexOf('## ', text.indexOf('### Step 3:') + 4))
    assert.match(example, /disable-model-invocation: true/)
    assert.match(example, /^\/commit$/m)
    assert.doesNotMatch(example, /Claude auto-detects|"commit the changes"/)
    assert.match(example, lang === 'ko' ? /자동 실행을 껐으므로 \/commit으로 직접 실행/ : /automatic invocation is disabled.*use \/commit directly/)
  })
  test(`${lang}: skill allowed-tools preapproves rather than restricts`, () => {
    const text = read('20-skills')
    assert.ok(!/명시적으로 허용된 도구만|Only explicitly allowed tools|Restrict to only these tools/.test(text))
    assert.match(text, lang === 'ko' ? /사전 승인/ : /[Pp]reapprov/)
  })
  test(`${lang}: documented folder hook blocks absolute, relative, normalized and symlink paths`, () => {
    const text = read('19-hooks')
    const section = text.slice(text.indexOf(lang === 'ko' ? '### 민감 폴더 보호' : '### Protect sensitive folders'))
    const config = JSON.parse(section.match(/```json\n([\s\S]*?)\n```/)[1])
    const command = config.hooks.PreToolUse[0].hooks[0].command
    const dir = mkdtempSync(join(tmpdir(), 'cc101-hook-'))
    try {
      mkdirSync(join(dir, 'customers'))
      symlinkSync(join(dir, 'customers'), join(dir, 'alias'))
      for (const [path, expected] of [
        ['customers/client.csv', 2], [join(dir, 'customers/client.csv'), 2],
        ['invoices/bill.csv', 2], ['notes/../customers/new.csv', 2],
        ['alias/client.csv', 2], ['notes/ok.md', 0], ['customers-backup/ok.md', 0],
      ]) {
        const run = spawnSync('bash', ['-c', command], {
          cwd: dir, env: { ...process.env, CLAUDE_PROJECT_DIR: dir },
          input: JSON.stringify({ tool_input: { file_path: path } }), encoding: 'utf8',
        })
        assert.equal(run.status, expected, `${path}: ${run.stderr}`)
      }
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })
  test(`${lang}: cloud context includes file and tool output, not only typed prompts`, () => {
    const text = read('04-security-privacy')
    assert.doesNotMatch(text, /"지시문·답변"만 전송|sending only "instructions and responses"/)
    assert.match(text, lang === 'ko' ? /파일 전체도 포함될 수/ : /can include entire files/)
    assert.match(text, lang === 'ko' ? /모델 요청.*끌 수 없/ : /cannot disable model requests/)
  })
}
