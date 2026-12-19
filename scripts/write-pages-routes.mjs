import { copyFile, mkdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'

const output = process.argv[2] ?? 'dist'
const index = join(output, 'index.html')
const html = await readFile(index, 'utf8')
const routes = html.matchAll(/<section\b[^>]*\bdata-route="\/([a-z0-9-]+(?:\/[a-z0-9-]+)*)"/g)

// Copy the app entry point into known routes so direct requests return HTTP 200.
for (const [, route] of routes) {
  const directory = join(output, route)
  await mkdir(directory, { recursive: true })
  await copyFile(index, join(directory, 'index.html'))
}

await copyFile(index, join(output, '404.html'))
