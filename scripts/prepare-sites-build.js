import { copyFile, mkdir } from 'node:fs/promises'

await mkdir(new URL('../dist/server/', import.meta.url), { recursive: true })
await copyFile(
  new URL('../dist/lin_xiaojie_portfolio/index.js', import.meta.url),
  new URL('../dist/server/index.js', import.meta.url),
)
