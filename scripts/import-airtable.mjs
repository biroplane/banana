// Import una tantum: node scripts/import-airtable.mjs <menu.csv> <info.csv> [--force]
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export function parseCsv(text) {
  const rows = [[]]
  let cell = '', quoted = false
  text = text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c !== '"') cell += c
      else if (text[i + 1] === '"') { cell += c; i++ }
      else quoted = false
    } else if (c === '"') quoted = true
    else if (c === ',' || c === '\n') {
      rows.at(-1).push(cell)
      cell = ''
      if (c === '\n') rows.push([])
    } else cell += c
  }
  if (cell || rows.at(-1).length) rows.at(-1).push(cell)
  const [header = [], ...body] = rows.filter(r => r.some(v => v !== ''))
  return body.map(r => Object.fromEntries(header.map((h, i) => [h.trim().toLowerCase(), (r[i] ?? '').trim()])))
}

function requireColumns(rows, columns, file) {
  if (!rows.length) throw new Error(`${file}: nessuna riga`)
  const missing = columns.filter(c => !(c in rows[0]))
  if (missing.length) throw new Error(`${file}: colonne mancanti: ${missing.join(', ')}. Trovate: ${Object.keys(rows[0]).join(', ')}`)
}

export function toMenu(rows) {
  requireColumns(rows, ['name', 'section', 'enabled'], 'menu')
  // stesso ordine del vecchio sito (campo "order"); i disattivati restano al loro posto
  const sorted = rows.filter(r => r.name).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
  // le sezioni seguono il primo piatto attivo: un piatto spento non le sposta
  const titleOf = r => r.section || 'Unknown'
  const sections = new Map([...sorted.filter(r => r.enabled), ...sorted].map(r => [titleOf(r), []]))
  for (const r of sorted) {
    sections.get(titleOf(r)).push({
      name: r.name,
      price: r.price ?? '',
      description: r.description ?? '',
      enabled: r.enabled !== '',
    })
  }
  return { sections: [...sections].map(([title, dishes]) => ({ title, dishes })) }
}

export function toInfo(rows) {
  requireColumns(rows, ['value'], 'info')
  // ordine della vista esportata, come il vecchio /api/config
  return { items: rows.filter(r => r.key || r.value).map(r => ({ key: r.key ?? '', value: r.value })) }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const force = process.argv.includes('--force')
  const [menuCsv, infoCsv] = process.argv.slice(2).filter(a => a !== '--force')
  if (!menuCsv || !infoCsv) {
    console.error('Uso: node scripts/import-airtable.mjs <menu.csv> <info.csv> [--force]')
    process.exit(1)
  }
  const outputs = [
    ['menu.json', 'sections', toMenu(parseCsv(readFileSync(menuCsv, 'utf8')))],
    ['info.json', 'items', toInfo(parseCsv(readFileSync(infoCsv, 'utf8')))],
  ].map(([name, key, data]) => [new URL(`../content/${name}`, import.meta.url), key, data])

  // non sovrascrive le modifiche fatte dall'admin
  if (!force && outputs.some(([url, key]) => JSON.parse(readFileSync(url, 'utf8'))[key]?.length)) {
    console.error('content/ contiene già dati: usa --force per sovrascriverli.')
    process.exit(1)
  }
  for (const [url, key, data] of outputs) {
    writeFileSync(url, JSON.stringify(data, null, 2) + '\n')
    console.log(`${fileURLToPath(url)}: ${data[key].length} ${key}`)
  }
}
