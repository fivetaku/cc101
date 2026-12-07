import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

// 기초 필수는 /{lang}, 고급 확장은 /{lang}/advanced 페이지에 렌더된다
const config = JSON.parse(readFileSync(new URL('../content/sections.json', import.meta.url), 'utf8'))
const read = (file) =>
  readFileSync(new URL(`../.next/server/app/${file}.html`, import.meta.url), 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
for (const lang of ['ko', 'en']) {
  const pages = { core: read(lang), advanced: read(`${lang}/advanced`) }
  let fragmentCount = 0
  for (const [tier, html] of Object.entries(pages)) {
    const ids = [...html.matchAll(/(?<![\w-])id="([^"]+)"/g)].map((m) => m[1])
    for (const section of config.sections.filter((s) => s.tier === tier)) {
      assert.equal(ids.filter((id) => id === section.id).length, 1, `${lang}/${tier}: unique section ${section.id}`)
    }
    const fragments = [...html.matchAll(/\bhref="#([^"]+)"/g)].map((m) => m[1])
    for (const fragment of fragments) assert.ok(ids.includes(decodeURIComponent(fragment)), `${lang}/${tier}: rendered target #${fragment}`)
    fragmentCount += fragments.length
    // 다른 페이지로 가는 장 링크(/ko/advanced#20-skills)는 그 페이지에 대상이 있어야 한다
    for (const [, path, frag] of html.matchAll(new RegExp(`href="/${lang}(/advanced)?#([^"]+)"`, 'g'))) {
      const target = path ? pages.advanced : pages.core
      assert.match(target, new RegExp(`(?<![\\w-])id="${frag}"`), `${lang}: cross-page link ${path ?? ''}#${frag}`)
    }
  }
  const html = pages.core
  assert.match(html, /href="https:\/\/www\.threads\.com\/@gptaku_ai"/, `${lang}: creator Threads link`)
  assert.match(html, /GPTaku/, `${lang}: named creator`)
  assert.match(html, lang === 'ko' ? /만든 사람/ : /Created by/, `${lang}: visible attribution`)
  assert.match(html + pages.advanced, /brxce\.ai/, `${lang}: retained third-party attribution`)
  assert.match(html, /https:\/\/swhan0329\.github\.io\/codex-101\//, `${lang}: inspiration credit`)
  console.log(`PASS: /${lang} + /${lang}/advanced, ${config.sections.length} unique sections, ${fragmentCount} same-page fragment links, cross-page links, creator and third-party credits`)
}
