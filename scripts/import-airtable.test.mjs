import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseCsv, toMenu, toInfo } from './import-airtable.mjs'

test('CSV con BOM, CRLF, virgole, virgolette e a capo', () => {
  assert.deepEqual(parseCsv('\uFEFFname,description\r\n"A, B","dice ""ciao""\r\nancora"\r\n'),
    [{ name: 'A, B', description: 'dice "ciao"\nancora' }])
})

test('raggruppa per sezione, ordina e conserva i disattivati', () => {
  const menu = toMenu(parseCsv('name,price,enabled,order,section\nspento,1,,0,Dolci\nb,2,checked,2,Primi\na,3,checked,1,Primi\nc,4,checked,3,Dolci\n'))
  assert.deepEqual(menu.sections.map(s => [s.title, s.dishes.map(d => d.name)]),
    [['Primi', ['a', 'b']], ['Dolci', ['spento', 'c']]])
  assert.equal(menu.sections[1].dishes[0].enabled, false)
})

test('info nell’ordine del file; colonne mancanti = errore', () => {
  assert.deepEqual(toInfo(parseCsv('key,value\nTel,1\n,nota\n')).items,
    [{ key: 'Tel', value: '1' }, { key: '', value: 'nota' }])
  assert.throws(() => toMenu(parseCsv('nome\nx\n')), /colonne mancanti/)
})
