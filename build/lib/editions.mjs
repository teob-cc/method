// The book as one file. Both editions are made from the same sections, in reading order: the introduction (index.md)
// and the chapters.
//   renderEpub()   the EPUB, one XHTML file per section; part of the ordinary build
//   renderPrint()  one HTML document for a browser to print; build/pdf.mjs makes the PDF from it
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chapterBody, contentsBody, loadBook, openerLabel } from './book.mjs'
import { createMarkdown, esc, fail } from './markdown.mjs'
import { ROOT, fill, fontFiles, fontsCss } from './util.mjs'
import { zip } from './zip.mjs'

const theme = (name) => readFileSync(join(ROOT, 'theme', name), 'utf8')
export const COVER = 'og/cover-book.png'

/** Every section of the book: { id, page (its file in book/ on the site), title, short, part, html }. */
function sections(loaded) {
  const md = createMarkdown('book')
  const { book, pieces } = loaded
  const intro = contentsBody(md, loaded)
  const all = [
    {
      id: 'introduction',
      page: 'index.html',
      title: 'Introduction',
      short: 'Introduction',
      part: null,
      html: opener(book.tagline, null, 'Introduction', intro.standfirst) + intro.body,
    },
    ...pieces.map((piece) => ({
      id: `s-${piece.slug}`,
      page: piece.href,
      title: piece.meta.title,
      short: `${piece.number} · ${piece.meta.title}`,
      part: piece.part,
      html: opener(piece.part.label, openerLabel(loaded, piece), piece.meta.title, '') + chapterBody(md, loaded, piece),
    })),
  ]
  return all.map((s) => ({ ...s, html: s.html.replace(/<table[\s\S]*?<\/table>/g, withHead) }))
}

/** The site's tables have no <thead>; with one, a table that runs over a page repeats its column heads. */
const withHead = (table) =>
  table.replace(/<tr>(?:\s*<th[^>]*>(?:(?!<\/?t[hdr]\b)[\s\S])*<\/th>)+\s*<\/tr>/, (row) => `<thead>\n${row}\n</thead>\n<tbody>`).replace('</table>', (end) => (table.includes('<th') ? `</tbody>\n${end}` : end))

const opener = (part, number, title, standfirst) =>
  `<div class="opener">\n<div class="partline">${esc(part)}</div>\n` +
  (number ? `<span class="chno">${esc(number)}</span>\n` : '') +
  `<h1>${esc(title)}</h1>\n${standfirst}\n</div>\n`

/** Links between sections go through `local(section)`; every other link leaves the file, so it becomes absolute. */
function relink(html, all, site, local) {
  return html.replace(/(<a\s[^>]*?href=")([^"]+)"/g, (_, before, href) => {
    const url = new URL(href, site)
    const target = all.find((s) => new URL(s.page, site).href === url.href)
    // a link to an anchor inside the book would need the anchors carried into both editions; no chapter has one yet
    if (!target && url.hash && all.some((s) => new URL(s.page, site).href === url.href.replace(url.hash, ''))) {
      fail('book', `the EPUB and the PDF cannot follow the link "${href}" to an anchor in a chapter`)
    }
    return `${before}${target ? local(target) : url.href}"`
  })
}

/** The contents, grouped by part: [[part or null, sections]]. */
function byPart(all) {
  const groups = []
  for (const s of all) {
    if (groups.at(-1)?.[0] !== s.part) groups.push([s.part, []])
    groups.at(-1)[1].push(s)
  }
  return groups
}

// ----------------------------------------------------------------------------------------------------- print
/** The document the PDF is printed from. `pageOf` gives the page number of a section id, once it is known. */
export function renderPrint(pageOf = () => '') {
  const loaded = loadBook()
  const { book } = loaded
  const all = sections(loaded)
  const body = all.map((s) => `<section class="sheet" id="${s.id}" style="page:${s.id}">\n${relink(s.html, all, book.social.url, (t) => `#${t.id}`)}</section>\n`).join('')
  const ids = [...body.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])
  const twice = ids.find((id, i) => ids.indexOf(id) !== i)
  if (twice) fail('book', `the id "${twice}" is used twice in the book, which is one document in the PDF`)
  const cssText = (s) => `"${s.replace(/["\\]/g, '\\$&')}"`
  const heads = all.map((s) => `@page ${s.id}{@top-left{content:${cssText(book.title)}}@top-right{content:${cssText(s.short)}}}`)
  const row = (s) => `<li><a href="#${s.id}"><span class="t">${esc(s.short)}</span><span class="n">${pageOf(s.id)}</span></a></li>\n`
  const toc = byPart(all).map(([part, list]) => (part ? `<h2>${esc(part.label)}</h2>\n` : '') + `<ol>\n${list.map(row).join('')}</ol>\n`)
  return fill(
    theme('templates/book/print.html'),
    {
      title: esc(book.title),
      description: esc(book.social.description),
      css: [fontsCss(pathToFileURL(join(ROOT, 'theme')).href + '/'), loaded.css, theme('print.css'), ...heads].join('\n'),
      tagline: esc(book.tagline),
      cover_parts: book.parts.map((p) => `<li><span>Part ${esc(p.id)}</span>${esc(p.name)}</li>`).join('\n'),
      version: esc(book.version),
      date: esc(book.date),
      url: esc(book.social.url.replace(/^https:\/\/|\/$/g, '')),
      toc: toc.join(''),
      body,
    },
    join(ROOT, 'theme/templates/book/print.html'),
  )
}
export const sectionIds = () => sections(loadBook()).map((s) => s.id)

// ------------------------------------------------------------------------------------------------------ epub
// An EPUB is XML: void elements closed, and of the named entities only XML's own.
function xhtml(html, file) {
  const out = html.replace(/<(br|hr)\s*>/g, '<$1/>').replace(/&nbsp;/g, '&#160;')
  const entity = /&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[\da-f]+);)[^\s;]{0,12};?/i.exec(out)
  if (entity) fail(file, `"${entity[0]}" is not XML; write the character itself`)
  return out
}

// book.css writes the label over each box (PRIMER, ANTI-PATTERN …) as ::before content, which not every reader shows:
// the EPUB carries it as text.
function boxLabels(css) {
  const labels = [...css.matchAll(/\.([\w.]+)::before\{content:"([^"]+)"/g)].map((m) => [m[1].split('.'), m[2]])
  if (!labels.length) fail('theme/book.css', 'no box label found; the EPUB takes them from the ::before rules')
  labels.sort((a, b) => b[0].length - a[0].length)
  return (html) =>
    html.replace(/<div class="([^"]+)"[^>]*>/g, (tag, cls) => {
      const classes = cls.split(' ')
      const label = labels.find(([need]) => need.every((c) => classes.includes(c)))
      return label ? `${tag}\n<p class="label">${esc(label[1])}</p>` : tag
    })
}

export function renderEpub() {
  const loaded = loadBook()
  const { book } = loaded
  const all = sections(loaded)
  if (!existsSync(join(ROOT, COVER))) fail(COVER, 'does not exist; `npm run cover` makes it')
  // reading apps know little of CSS variables: book.css's palette is written out
  const palette = Object.fromEntries([...loaded.css.matchAll(/--([\w-]+):([^;]+);/g)].map((m) => [m[1], m[2]]))
  const plain = (s) => s.replace(/var\(--([\w-]+)\)/g, (_, k) => (palette[k] ? plain(palette[k]) : fail('theme/epub.css', `--${k} is not in book.css`)))
  const label = boxLabels(loaded.css)
  const page = (title, body, attrs = '') =>
    '<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE html>\n' +
    '<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="en" xml:lang="en">\n' +
    `<head>\n<title>${esc(title)}</title>\n<link rel="stylesheet" type="text/css" href="book.css"/>\n</head>\n<body${attrs}>\n${body}</body>\n</html>\n`

  const files = all.map((s) => ({
    id: s.id,
    name: `${s.id}.xhtml`,
    type: 'application/xhtml+xml',
    properties: s.html.includes('<svg') ? 'svg' : '',
    spine: true,
    data: page(s.short, xhtml(plain(label(relink(s.html, all, book.social.url, (t) => `${t.id}.xhtml`))), `book (${s.page})`)),
  }))
  const item = (s) => `<li><a href="${s.id}.xhtml">${esc(s.short)}</a></li>`
  const nav = byPart(all).map(([part, list]) =>
    part ? `<li><a href="${list[0].id}.xhtml">${esc(part.label)}</a>\n<ol>\n${list.map(item).join('\n')}\n</ol></li>` : list.map(item).join('\n'))
  const fonts = fontFiles().filter((f) => f.startsWith('ibm-plex'))
  const items = [
    { id: 'cover', name: 'cover.xhtml', type: 'application/xhtml+xml', spine: true,
      data: page(book.title, `<div class="cover"><img src="cover.png" alt="${esc(book.title)}"/></div>\n`, ' epub:type="cover"') },
    { id: 'nav', name: 'nav.xhtml', type: 'application/xhtml+xml', properties: 'nav', spine: true,
      data: page('Contents', `<nav epub:type="toc" id="toc">\n<h1>Contents</h1>\n<ol>\n${nav.join('\n')}\n</ol>\n</nav>\n`) },
    ...files,
    { id: 'css', name: 'book.css', type: 'text/css',
      data: fontsCss('').split('\n').filter((l) => l.includes('ibm-plex')).join('\n') + '\n' + plain(theme('epub.css')) },
    { id: 'cover-image', name: 'cover.png', type: 'image/png', properties: 'cover-image', data: readFileSync(join(ROOT, COVER)) },
    ...fonts.map((f) => ({ id: f.replace('.woff2', ''), name: `fonts/${f}`, type: 'font/woff2', data: readFileSync(join(ROOT, 'theme/fonts', f)) })),
    { id: 'font-licence', name: 'fonts/LICENSE-IBM-Plex.txt', type: 'text/plain', data: readFileSync(join(ROOT, 'theme/fonts/LICENSE-IBM-Plex.txt')) },
  ]
  const opf = `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="id" xml:lang="en">
<metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
<dc:identifier id="id">${esc(book.social.url)}</dc:identifier>
<dc:title>${esc(book.title)}</dc:title>
<dc:language>en</dc:language>
<dc:publisher>Lambda House</dc:publisher>
<dc:date>${esc(book.date)}</dc:date>
<dc:description>${esc(book.social.description)}</dc:description>
<dc:rights>MIT licence</dc:rights>
<meta property="dcterms:modified">${esc(book.date)}T00:00:00Z</meta>
</metadata>
<manifest>
${items.map((i) => `<item id="${i.id}" href="${i.name}" media-type="${i.type}"${i.properties ? ` properties="${i.properties}"` : ''}/>`).join('\n')}
</manifest>
<spine>
${items.filter((i) => i.spine).map((i) => `<itemref idref="${i.id}"/>`).join('\n')}
</spine>
</package>
`
  const container = `<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
<rootfiles><rootfile full-path="EPUB/package.opf" media-type="application/oebps-package+xml"/></rootfiles>
</container>
`
  return zip(
    [
      { name: 'mimetype', data: 'application/epub+zip', store: true }, // the format asks for it first and uncompressed
      { name: 'META-INF/container.xml', data: container },
      { name: 'EPUB/package.opf', data: opf },
      ...items.map((i) => ({ name: `EPUB/${i.name}`, data: i.data, store: /\.(png|woff2)$/.test(i.name) })),
    ],
    String(book.date),
  )
}
