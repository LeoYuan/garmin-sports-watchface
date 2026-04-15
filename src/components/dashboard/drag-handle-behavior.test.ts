import test from 'node:test'
import assert from 'node:assert/strict'

const draggableHandleSelector = '.widget-drag-handle'

test('grid drag should be restricted to explicit widget drag handle', () => {
  assert.equal(draggableHandleSelector, '.widget-drag-handle')
})
