import { test } from 'node:test'
import assert from 'node:assert/strict'
import { arrangePages } from './file.mjs'

/** A stand-in for the Paper app: pages in order with what they hold, and only the commands Paper 0.5.18 has. */
function fakePaper(pages, { failOn } = {}) {
  let made = 0
  const commands = {
    get_basic_info: () => ({ pages: pages.map(({ id, name }) => ({ id, name })) }),
    create_page: ({ name }) => { pages.splice(1, 0, { id: `made-${++made}`, name, holds: [] }) }, // Paper adds it after the page being viewed
    move_nodes: ({ moves }) => moves.forEach(({ nodeId, parentId }) => {
      for (const page of pages) page.holds = page.holds.filter((held) => held !== nodeId)
      pages.find((page) => `root_node_${page.id}` === parentId).holds.push(nodeId)
    }),
    update_styles: () => {},
    update_pages: ({ updates }) => updates.forEach(({ pageId, name }) => { pages.find((page) => page.id === pageId).name = name }),
  }
  const call = async (tool, args) => {
    if (!commands[tool] || tool === failOn) throw new Error(`${tool}: Unknown tool: ${tool}`)
    return { data: commands[tool](args) }
  }
  return { call, data: async (tool, args) => (await call(tool, args)).data, shown: () => pages.map((page) => [page.name, ...page.holds]) }
}

const START = () => [{ id: 'p-1', name: 'Foundations', holds: ['f'] }, { id: 'p-2', name: '❖ Accordion', holds: ['acc'] }, { id: 'p-3', name: '❖ Button', holds: ['btn'] }]
const WANTED = ['Foundations', '❖ Accordion', '❖ Attachment', '❖ Button']
const OWNERS = { Foundations: ['f'], '❖ Accordion': ['acc'], '❖ Button': ['btn'] }
const OWNED = ['p-1', 'p-2', 'p-3']
const DONE = [['Foundations', 'f'], ['❖ Accordion', 'acc'], ['❖ Attachment'], ['❖ Button', 'btn']]

test('a new piece gets its page in order, and every drawing ends up under its own name', async () => {
  const paper = fakePaper(START())
  const arranged = await arrangePages(paper, WANTED, OWNERS, OWNED)
  assert.deepEqual(paper.shown(), DONE)
  assert.equal(arranged.inOrder, true)
  assert.equal(arranged.owned.length, 4)
})

test('a run that broke off halfway is finished by the next one, with no page left over', async () => {
  const pages = START()
  await assert.rejects(arrangePages(fakePaper(pages, { failOn: 'update_pages' }), WANTED, OWNERS, OWNED), /Unknown tool/)
  const paper = fakePaper(pages)
  // the record was never written, so it does not know the page the broken run made
  const arranged = await arrangePages(paper, WANTED, OWNERS, OWNED)
  assert.deepEqual(paper.shown(), DONE)
  assert.deepEqual(arranged.foreign, [])
})
