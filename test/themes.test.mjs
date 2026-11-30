import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { flatten, parse, toArgb } from '../scripts/color.mjs'
import { buildTheme, loadSource, toXml, variants } from '../scripts/generate.mjs'

test('opaque overlays are unchanged and alpha blends over the base', () => {
  assert.equal(toArgb(flatten(parse('#3691ff'), parse('#282c34'))), 'FF3691FF')
  assert.equal(toArgb(flatten(parse('#ffffff80'), parse('#000000'))), 'FF808080')
})

test('selection looks like VS Code once Visual Studio draws it at 40%', () => {
  const base = parse('#282c34')
  const over = parse('#0084ff4b')
  const stored = flatten(over, base, 0.4)
  assert.equal(toArgb(flatten({ ...stored, a: 0.4 }, base)), toArgb(flatten(over, base)))
})

for (const variant of variants) {
  const source = loadSource(variant)
  const theme = buildTheme(source)

  test(`${variant.name}: committed theme is up to date`, () => {
    const committed = readFileSync(new URL(`../${variant.output}`, import.meta.url), 'utf8')
    assert.equal(committed.replace(/\r\n/g, '\n'), toXml(variant, theme))
  })

  test(`${variant.name}: syntax colors match the VS Code theme`, () => {
    const mef = theme['Text Editor MEF Items']
    const expected = {
      keyword: 'keyword',
      'class name': 'class',
      'interface name': 'interface',
      'method name': 'method',
      'property name': 'property',
      'field name': 'field',
      'parameter name': 'parameter',
      'local name': 'variable',
      'namespace name': 'namespace',
      'enum member name': 'enumMember',
      'constant name': 'constant',
      string: 'string',
      number: 'number',
      comment: 'comment',
      operator: 'operator',
      punctuation: 'punctuation',
    }
    for (const [name, key] of Object.entries(expected)) {
      assert.equal(mef[name].fg, toArgb(parse(source.semanticTokenColors[key])), name)
    }
    const plain = theme['Text Editor Text Manager Items']['Plain Text']
    assert.equal(plain.bg, toArgb(parse(source.colors['editor.background'])))
    assert.equal(plain.fg, toArgb(parse(source.colors['editor.foreground'])))
  })

  test(`${variant.name}: drawn highlights match VS Code`, () => {
    const base = parse(source.colors['editor.background'])
    const near = (stored, opacity, expected, name) => {
      const drawn = flatten({ ...parse(`#${stored.slice(2)}`), a: opacity }, base)
      for (const c of 'rgb') assert.ok(Math.abs(drawn[c] - expected[c]) <= 4, `${name} ${c}: ${drawn[c]} vs ${expected[c]}`)
    }
    const selection = parse(source.colors['editor.selectionBackground'])
    const manager = theme['Text Editor Text Manager Items']
    near(theme['Text Editor MEF Items'].CurrentLineActiveFormat.bg, 0.15, parse(source.colors['editor.lineHighlightBackground']), 'line')
    near(manager['Selected Text'].bg, 0.4, flatten(selection, base), 'selection')
    near(manager['Inactive Selected Text'].bg, 0.4, flatten({ ...selection, a: selection.a / 2 }, base), 'inactive selection')
  })

  test(`${variant.name}: every Fluent color exists in the source theme`, () => {
    const palette = new Set(Object.values(source.colors).map((c) => toArgb(parse(c))))
    for (const category of ['Shell', 'ShellInternal']) {
      for (const [token, { bg }] of Object.entries(theme[category])) assert.ok(palette.has(bg), `${token} ${bg}`)
    }
  })

  test(`${variant.name}: legacy and editor colors are opaque`, () => {
    for (const [category, tokens] of Object.entries(theme)) {
      if (category.startsWith('Shell')) continue
      for (const [token, colors] of Object.entries(tokens)) {
        for (const value of Object.values(colors)) assert.match(value, /^FF[0-9A-F]{6}$/, `${category}/${token}`)
      }
    }
  })
}
