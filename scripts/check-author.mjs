import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import ts from 'typescript'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

const require = createRequire(import.meta.url)
const source = readFileSync(new URL('../src/components/Footer.tsx', import.meta.url), 'utf8')
const compiled = ts.transpileModule(source, { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS } }).outputText
const compiledModule = { exports: {} }
new Function('require', 'module', 'exports', compiled)(require, compiledModule, compiledModule.exports)
for (const lang of ['ko', 'en']) {
  const html = renderToStaticMarkup(createElement(compiledModule.exports.Footer, { lang }))
  assert.match(html, /href="https:\/\/www\.threads\.com\/@gptaku_ai"/, `${lang}: author's Threads link`)
  assert.match(html, /GPTaku/, `${lang}: named author`)
  assert.match(html, lang === 'ko' ? /만든 사람/ : /Created by/, `${lang}: explicit attribution`)
}
console.log('PASS: Footer renders GPTaku attribution and Threads link in both locales')
