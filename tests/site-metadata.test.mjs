import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import ts from 'typescript'
import { load } from '../scripts/blog_integrity.mjs'

test('sitemap has 138 unique production URLs and includes both commercial routes once', () => {
  const entries = load('app/sitemap.ts').default()
  assert.equal(entries.length, 138)
  assert.equal(new Set(entries.map(({ url }) => url)).size, 138)
  const { garments, modelPath } = load('lib/uniforms.ts')
  for (const item of garments) {
    const expected = 'https://cottoncountry.com.pe' + modelPath(item.category, item.slug)
    assert(entries.some(entry => entry.url === expected))
  }
  for (const route of ['/contacto', '/proveedor-de-uniformes-corporativos']) {
    const matches = entries.filter(({ url }) => url === 'https://cottoncountry.com.pe' + route)
    assert.equal(matches.length, 1)
    assert.equal(matches[0].lastModified, undefined)
  }
})

test('root layout applies noindex and nofollow only on Preview', () => {
  const source = fs.readFileSync(new URL('../app/layout.tsx', import.meta.url), 'utf8')
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 },
  })
  const loadMetadata = new Function('require', 'exports', 'process', outputText)
  for (const environment of ['preview', 'production', undefined]) {
    const exports = {}
    loadMetadata(() => ({}), exports, { env: { VERCEL_ENV: environment } })
    assert.equal(exports.metadata.metadataBase.origin, 'https://cottoncountry.com.pe')
    assert.deepEqual(exports.metadata.robots, environment === 'preview' ? { index: false, follow: false } : undefined)
  }
})
