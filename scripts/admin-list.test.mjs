import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse } from 'yaml'

const { parseDish, menuLayout } = new Function(`${readFileSync(new URL('../public/admin/list.js', import.meta.url), 'utf8')}; return { parseDish, menuLayout }`)()

test('parser delle righe', () => {
  assert.deepEqual(parseDish('Coca | Cola | bevande | €3,00 | 10'), { name: 'Coca | Cola', category: 'bevande', price: '€3,00', order: '10', off: false })
  assert.equal(parseDish('X | panini |  |  | NON ATTIVO').off, true)
  assert.equal(parseDish('Panini'), null)
})

test('ordine come il menu', () => {
  const d = (name, category, order) => ({ name, category, order })
  const categories = { bevande: { title: 'Bevande', order: 70 }, fritti: { title: 'Fritti', order: 20 } }
  const layout = menuLayout([d('a', 'bevande', '10'), d('b', 'fritti', '20'), d('c', 'fritti', '10')], categories)
  assert.deepEqual(layout, [{ rank: 3, section: 'Bevande' }, { rank: 2, section: '' }, { rank: 1, section: 'Fritti' }])
  assert.equal(menuLayout([d('a', 'x', 1), d('b', 'y', 1), d('c', 'x', 1)], {}), null)
})

test('il summary di config.yml è leggibile da parseDish', () => {
  const config = readFileSync(new URL('../public/admin/config.yml', import.meta.url), 'utf8')
  const summary = parse(config).collections.find(c => c.name === 'piatti').summary
  const row = enabled => summary
    .replace("{{fields.enabled | ternary('', ' | NON ATTIVO')}}", enabled ? '' : ' | NON ATTIVO')
    .replace('{{name}}', 'Vegan').replace('{{category}}', 'panini').replace('{{price}}', '€11,50').replace('{{fields.order}}', '30')
  const dish = { name: 'Vegan', category: 'panini', price: '€11,50', order: '30' }
  assert.deepEqual(parseDish(row(true)), { ...dish, off: false })
  assert.deepEqual(parseDish(row(false)), { ...dish, off: true })
})
