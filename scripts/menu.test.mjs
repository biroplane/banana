import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildMenu } from '../app/utils/menu.ts'

const md = fields => `---\n${fields}\n---\n`

test('raggruppa, ordina, nasconde i disattivati e non perde gli orfani', () => {
  const menu = buildMenu(
    { 'c/dolci.md': md('title: Dolci\norder: 20'), 'c/primi.md': md('title: Primi\norder: 10'), 'c/vuota.md': md('title: Vuota') },
    {
      'd/b.md': md('name: B\ncategory: primi\norder: 20'),
      'd/a.md': md('name: A\ncategory: primi\norder: 10\nprice: €3,00'),
      'd/spento.md': md('name: S\ncategory: dolci\nenabled: false'),
      'd/c.md': md('name: C\ncategory: dolci'),
      'd/orfano.md': md('name: O\ncategory: sparita'),
    },
  )
  assert.deepEqual(menu.map(s => [s.title, s.dishes.map(d => d.name)]),
    [['Primi', ['A', 'B']], ['Dolci', ['C']], ['Altro', ['O']]])
  assert.equal(menu[0].dishes[0].price, '€3,00')
  assert.throws(() => buildMenu({ 'c/x.md': 'title: x' }, {}), /frontmatter/)
})
