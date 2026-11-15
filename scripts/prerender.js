// Renders the page into dist/index.html after `vite build` and the SSR build of
// src/entry-server.jsx, so the content is in the initial HTML. The client hydrates it.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const htmlPath = `${root}dist/index.html`
const ssrDir = `${root}dist-ssr`
const marker = '<div id="root"></div>'

const { render } = await import(pathToFileURL(`${ssrDir}/entry-server.js`).href)
const html = await readFile(htmlPath, 'utf8')

if (!html.includes(marker)) {
  throw new Error(`prerender: ${marker} not found in dist/index.html`)
}

const appHtml = render()
await writeFile(htmlPath, html.replace(marker, () => `<div id="root">${appHtml}</div>`))
await rm(ssrDir, { recursive: true, force: true })

console.log(`prerender: wrote ${appHtml.length} characters into dist/index.html`)
