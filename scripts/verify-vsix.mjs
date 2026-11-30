// Checks that a compiled VSIX, extracted to a directory, carries every generated color.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { buildTheme, guids, loadSource, variants } from './generate.mjs'

const dir = process.argv[2]
const pkgdefs = readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.pkgdef'))

const readText = (file) => {
  const raw = readFileSync(file)
  return raw[0] === 0xff && raw[1] === 0xfe ? raw.toString('utf16le') : raw.toString('utf8')
}

const formatGuid = (b) => {
  const hex = (bytes) => Buffer.from(bytes).toString('hex')
  return `{${hex(b.subarray(0, 4).reverse())}-${hex(b.subarray(4, 6).reverse())}-${hex(b.subarray(6, 8).reverse())}-${hex(b.subarray(8, 10))}-${hex(b.subarray(10))}}`
}

function decode(data) {
  let at = 8
  const int = () => data.readInt32LE((at += 4) - 4)
  const categories = int()
  const result = new Map()
  for (let i = 0; i < categories; i++) {
    const guid = formatGuid(Buffer.from(data.subarray(at, (at += 16))))
    const colors = new Map()
    for (let n = int(); n > 0; n--) {
      const length = int()
      const name = data.toString('utf8', at, (at += length))
      const color = () => {
        if (data[at++] === 0) return undefined
        const [r, g, b, a] = data.subarray(at, (at += 4))
        return Buffer.from([a, r, g, b]).toString('hex').toUpperCase()
      }
      colors.set(name, { bg: color(), fg: color() })
    }
    result.set(guid, colors)
  }
  return result
}

const compiled = new Map()
for (const file of pkgdefs) {
  const text = readText(join(dir, file)).replace(/\\\r?\n\s*/g, '')
  for (const [, theme, hex] of text.matchAll(/\\Themes\\(\{[^}]+\})\\[^\]]+\]\s*"Data"=hex:([0-9a-f,\s]+)/gi)) {
    const all = compiled.get(theme.toLowerCase()) ?? new Map()
    for (const [guid, colors] of decode(Buffer.from(hex.replace(/[^0-9a-f]/gi, ''), 'hex'))) all.set(guid, colors)
    compiled.set(theme.toLowerCase(), all)
  }
  for (const { guid, name, fallbackId } of variants) {
    if (text.toLowerCase().includes(`"fallbackid"="${fallbackId}"`)) console.log(`${file}: ${name} fallback ok`)
  }
}

const errors = []
const manifest = readText(join(dir, 'extension.vsixmanifest'))
const assets = [...manifest.matchAll(/<Asset [^>]*Path="([^"]+)"/g)].map((m) => m[1])
for (const file of pkgdefs) if (!assets.includes(file)) errors.push(`${file} is not registered as an asset`)
for (const path of assets) if (!pkgdefs.includes(path)) errors.push(`asset ${path} is not in the VSIX`)
let checked = 0
for (const variant of variants) {
  for (const [category, tokens] of Object.entries(buildTheme(loadSource(variant)))) {
    const colors = compiled.get(variant.guid)?.get(guids[category].toLowerCase())
    for (const [token, { bg, fg }] of Object.entries(tokens)) {
      const actual = colors?.get(token)
      checked++
      if (!actual || actual.bg !== bg || actual.fg !== fg) errors.push(`${variant.name} ${category}/${token}: expected ${bg}/${fg}, got ${actual?.bg}/${actual?.fg}`)
    }
  }
}
console.log(`${pkgdefs.join(', ')}: ${checked} tokens checked, ${errors.length} wrong`)
if (errors.length) {
  console.error(errors.slice(0, 20).join('\n'))
  process.exit(1)
}
