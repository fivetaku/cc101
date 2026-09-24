import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const config = JSON.parse(readFileSync(`${root}content/sections.json`, 'utf8'))
const ids = new Set(config.sections.map((section) => section.id))
const errors = []
let links = 0
assert.equal(ids.size, config.sections.length, 'Section IDs must be unique')
for (const [tier, meta] of Object.entries(config.tiers)) {
  assert.equal(config.sections.filter((section) => section.tier === tier).length, meta.count, `${tier} count`)
}
for (const section of config.sections) {
  for (const lang of ['ko', 'en']) {
    const path = `content/${section[`file_${lang}`]}`
    assert.ok(existsSync(`${root}${path}`), `${path} exists`)
    const text = readFileSync(`${root}${path}`, 'utf8')
    for (const match of text.matchAll(/\]\(#([^\s)]+)\)/g)) {
      links++
      if (!ids.has(match[1])) errors.push(`${path}: missing target #${match[1]}`)
    }
  }
}
assert.deepEqual(errors, [], 'Every content fragment must match a rendered section ID')
console.log(`PASS: ${config.sections.length} sections, both locales, ${links} fragment links, tier counts`)
