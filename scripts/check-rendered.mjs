import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const config = JSON.parse(readFileSync(new URL('../content/sections.json', import.meta.url), 'utf8'))
for (const lang of ['ko', 'en']) {
  const html = readFileSync(new URL(`../.next/server/app/${lang}.html`, import.meta.url), 'utf8')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1])
  for (const section of config.sections) {
    assert.equal(ids.filter((id) => id === section.id).length, 1, `${lang}: unique section ${section.id}`)
  }
  const fragments = [...html.matchAll(/\bhref="#([^"]+)"/g)].map((match) => match[1])
  for (const fragment of fragments) {
    assert.ok(ids.includes(decodeURIComponent(fragment)), `${lang}: rendered target #${fragment}`)
  }
  assert.match(html, /href="https:\/\/www\.threads\.com\/@gptaku_ai"/, `${lang}: creator Threads link`)
  assert.match(html, /GPTaku/, `${lang}: named creator`)
  assert.match(html, lang === 'ko' ? /만든 사람/ : /Created by/, `${lang}: visible attribution`)
  assert.match(html, /brxce\.ai/, `${lang}: retained third-party attribution`)
  assert.match(html, /https:\/\/swhan0329\.github\.io\/codex-101\//, `${lang}: inspiration credit`)
  console.log(`PASS: /${lang}, ${config.sections.length} unique sections, ${fragments.length} rendered fragment links, creator and third-party credits`)
}
