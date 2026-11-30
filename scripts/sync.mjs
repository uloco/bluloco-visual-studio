import { copyFile } from 'node:fs/promises'

const root = new URL('../', import.meta.url)

for (const variant of ['dark', 'light']) {
  const file = `bluloco-${variant}-color-theme.json`
  await copyFile(
    new URL(`../theme-bluloco-${variant}/themes/${file}`, root),
    new URL(`source/${file}`, root),
  )
  console.log(`synced ${file}`)
}
