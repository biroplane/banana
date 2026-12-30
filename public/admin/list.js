// Ridisegna la lista piatti a partire dal summary "nome | categoria | prezzo | ordine[ | NON ATTIVO]".
// Il DOM di React non viene spostato né riscritto: solo attributi e `order` flex, mostrati da index.html.

// Si legge da destra: il nome può contenere "|".
function parseDish(text) {
  const parts = text.split('|').map(s => s.trim())
  const off = parts.at(-1) === 'NON ATTIVO' && Boolean(parts.pop())
  if (parts.length < 4) return null
  const order = parts.pop()
  const price = parts.pop()
  const category = parts.pop()
  return { name: parts.join(' | '), category, price, order, off }
}

// Ordine del menu pubblicato (app/utils/menu.ts), solo se le categorie sono contigue,
// cioè con l'ordinamento predefinito. Con altri ordinamenti decide Decap e si ritorna null.
function menuLayout(dishes, categories) {
  const runs = dishes.filter((d, i) => d.category !== dishes[i - 1]?.category).length
  if (runs !== new Set(dishes.map(d => d.category)).size) return null
  const num = v => v === '' || v == null ? Number.MAX_SAFE_INTEGER : Number(v)
  const sorted = [...dishes].sort((a, b) =>
    num(categories[a.category]?.order) - num(categories[b.category]?.order)
    || a.category.localeCompare(b.category)
    || num(a.order) - num(b.order)
    || a.name.localeCompare(b.name))
  return dishes.map(d => {
    const rank = sorted.indexOf(d)
    const first = sorted[rank - 1]?.category !== d.category
    return { rank: rank + 1, section: first ? categories[d.category]?.title ?? d.category.replace(/-/g, ' ') : '' }
  })
}

if (typeof document !== 'undefined') {
  // La vista a griglia è nascosta: chi l'aveva scelta torna alla lista.
  localStorage.removeItem('decap-cms.entries.viewStyle')

  let categories = {}
  const set = (el, key, value) => {
    if (!el) return
    if (!value) delete el.dataset[key]
    else if (el.dataset[key] !== value) el.dataset[key] = value
  }
  const decorate = () => {
    const rows = [...document.querySelectorAll('[class*="-ListCardTitle"]')]
      .map(h => ({ h, li: h.closest('li'), dish: parseDish(h.textContent) }))
    const dishes = rows.filter(r => r.dish)
    // shortcut: `order` cambia solo la posizione visiva, Tab e screen reader seguono Decap.
    const layout = menuLayout(dishes.map(r => r.dish), categories)
    rows.forEach(({ h, li, dish }) => {
      const spot = layout?.[dishes.findIndex(r => r.h === h)]
      const label = categories[dish?.category]?.title ?? dish?.category.replace(/-/g, ' ')
      set(h, 'name', dish?.name)
      set(h, 'price', dish?.price)
      set(li, 'off', dish?.off && 'si')
      set(li, 'section', spot?.section)
      set(h.querySelector('[class*="-TitleIcons"]'), 'category', dish && !layout && label)
      const order = String(spot?.rank ?? '')
      if (li.style.order !== order) li.style.order = order
    })
  }
  new MutationObserver(decorate).observe(document.documentElement, { childList: true, subtree: true, characterData: true })
  // categories.json è generato da nuxt.config.ts: titoli e ordine aggiornati a ogni deploy.
  fetch('/admin/categories.json')
    .then(r => r.ok ? r.json() : {})
    .then(data => { categories = data; decorate() })
    .catch(e => console.warn('categories.json non disponibile', e))
}
