import { parse } from 'yaml'

export interface Dish { name: string, category: string, price?: string, description?: string, enabled?: boolean, order?: number }
interface Category { title: string, order?: number }

// path → contenuto del file markdown; lo slug è il nome del file
type Files = Record<string, string>

function read<T>(files: Files) {
  return Object.entries(files).map(([path, text]) => {
    const front = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)
    if (!front) throw new Error(`${path}: frontmatter mancante`)
    return { ...(parse(front[1]!) as T), slug: path.split('/').pop()!.replace(/\.md$/, '') }
  })
}

const byOrder = (a: { order?: number, slug: string }, b: { order?: number, slug: string }) =>
  (a.order ?? Infinity) - (b.order ?? Infinity) || a.slug.localeCompare(b.slug)

export function buildMenu(categoryFiles: Files, dishFiles: Files) {
  const categories = read<Category>(categoryFiles).sort(byOrder)
  const dishes = read<Dish>(dishFiles).filter(d => d.enabled !== false).sort(byOrder)
  const known = new Set(categories.map(c => c.slug))
  const sections = categories.map(c => ({ title: c.title, dishes: dishes.filter(d => d.category === c.slug) }))
  // categoria cancellata dall'admin: il piatto resta visibile invece di sparire
  sections.push({ title: 'Altro', dishes: dishes.filter(d => !known.has(d.category)) })
  return sections.filter(s => s.dishes.length)
}
