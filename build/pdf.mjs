#!/usr/bin/env node
// The book as a PDF: prints lib/editions.mjs's document with headless Chrome into dist/book/ (or --out DIR/book/).
// Run it after build.mjs, which empties the output directory.
//   node build/pdf.mjs            the PDF
//   node build/pdf.mjs --cover    og/cover-book.png, the EPUB's cover, from the PDF's first page
// Chrome is found in its usual places, or named by CHROME=/path/to/chrome.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { EDITION } from './lib/book.mjs'
import { COVER, renderPrint, sectionIds } from './lib/editions.mjs'
import { BuildError } from './lib/markdown.mjs'
import { ROOT } from './lib/util.mjs'

function findChrome() {
  if (process.env.CHROME) return process.env.CHROME
  const mac = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  if (existsSync(mac)) return mac
  for (const name of ['google-chrome', 'chromium', 'chromium-browser', 'chrome-headless-shell']) {
    try {
      return execFileSync('which', [name], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
    } catch { /* not this one */ }
  }
  throw new BuildError('no Chrome found; set CHROME=/path/to/chrome')
}

/** Runs Chrome on `html` with the flags that write `out`. */
function chrome(work, html, out, flags) {
  const page = join(work, 'print.html')
  writeFileSync(page, html)
  rmSync(out, { force: true })
  // a CI container has no user namespaces for Chrome's sandbox; the page is our own
  const sandbox = process.env.CI ? ['--no-sandbox'] : []
  try {
    execFileSync(findChrome(), ['--headless=new', '--disable-gpu', `--user-data-dir=${join(work, 'profile')}`, ...sandbox, ...flags, pathToFileURL(page).href],
      { stdio: 'pipe', timeout: 120_000 })
  } catch (error) {
    throw new BuildError(`Chrome failed: ${error.stderr?.toString().trim() || error.message}`)
  }
  if (!existsSync(out)) throw new BuildError(`Chrome wrote no ${out}`)
}

/** The page each named destination of the PDF is on. Chrome writes the page tree and the names uncompressed. */
export function destinations(pdf) {
  const objects = new Map([...pdf.toString('latin1').matchAll(/(?:^|\n)(\d+) 0 obj\s([\s\S]*?)\nendobj/g)].map((m) => [m[1], m[2]]))
  const refs = (text) => [...text.matchAll(/(\d+) 0 R/g)].map((m) => m[1])
  const root = [...objects.values()].find((o) => /\/Type \/Catalog/.test(o))
  const pages = []
  ;(function walk(id) {
    const kids = /\/Kids \[([^\]]*)\]/.exec(objects.get(id))
    if (kids) refs(kids[1]).forEach(walk)
    else pages.push(id)
  })(/\/Pages (\d+) 0 R/.exec(root)[1])
  const names = objects.get(/\/Dests (\d+) 0 R/.exec(root)?.[1]) ?? ''
  const at = new Map([...names.matchAll(/\/([^\s/[\]<>]+) \[(\d+) 0 R \/XYZ/g)].map((m) => [m[1].replace(/#([\dA-F]{2})/gi, (_, h) => String.fromCharCode(parseInt(h, 16))), pages.indexOf(m[2]) + 1]))
  return { count: pages.length, at }
}

function printPdf(work, out) {
  const flags = ['--no-pdf-header-footer', '--generate-pdf-document-outline', `--print-to-pdf=${out}`]
  const ids = sectionIds()
  const print = (pageOf) => {
    chrome(work, renderPrint(pageOf), out, flags)
    const { count, at } = destinations(readFileSync(out))
    const lost = ids.find((id) => !at.get(id))
    if (lost) throw new BuildError(`the PDF has no destination for ${lost}, so its contents page would have no number`)
    return { count, at }
  }
  // CSS cannot ask Chrome for the page a link lands on: print once to learn the numbers, again with them in place
  const first = print(() => '000')
  const second = print((id) => first.at.get(id))
  const moved = ids.find((id) => first.at.get(id) !== second.at.get(id))
  if (moved) throw new BuildError(`${moved} moved from page ${first.at.get(moved)} to ${second.at.get(moved)} when the contents page was filled in`)
  return second.count
}

const args = process.argv.slice(2)
const work = mkdtempSync(join(tmpdir(), 'method-pdf-'))
try {
  if (args.includes('--cover')) {
    const out = join(ROOT, COVER)
    chrome(work, renderPrint(), out, ['--hide-scrollbars', '--force-device-scale-factor=2', '--window-size=794,1120', `--screenshot=${out}`])
    console.log(`cover: ${COVER} written; look at it before committing`)
  } else {
    const dist = args.includes('--out') ? resolve(args[args.indexOf('--out') + 1]) : join(ROOT, 'dist')
    const out = join(dist, 'book', `${EDITION}.pdf`)
    mkdirSync(join(dist, 'book'), { recursive: true })
    const pages = printPdf(work, out)
    console.log(`pdf: ${pages} pages written to ${relative(process.cwd(), out)}`)
  }
} catch (error) {
  if (!(error instanceof BuildError)) throw error
  console.error(`pdf: ${error.message}`)
  process.exitCode = 1
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5 })
}
