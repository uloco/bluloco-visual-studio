/** '#RRGGBB[AA]' -> { r, g, b, a } with a in 0..1 */
export function parse(hex) {
  const match = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(hex)
  if (!match) throw new Error(`Unsupported color: ${hex}`)
  const n = parseInt(match[1], 16)
  return { r: n >> 16, g: (n >> 8) & 255, b: n & 255, a: match[2] ? parseInt(match[2], 16) / 255 : 1 }
}

const byte = (v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0').toUpperCase()

/** Visual Studio writes colors as AARRGGBB. */
export const toArgb = ({ r, g, b, a }) => byte(a * 255) + byte(r) + byte(g) + byte(b)

/**
 * Opaque color that looks like `over` on `base`. `opacity` is the opacity
 * Visual Studio itself draws the result with, which gets compensated for.
 */
export function flatten(over, base, opacity = 1) {
  const k = over.a / opacity
  const mix = (c) => k * over[c] + (1 - k) * base[c]
  return { r: mix('r'), g: mix('g'), b: mix('b'), a: 1 }
}
