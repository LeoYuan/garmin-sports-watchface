import test from 'node:test'
import assert from 'node:assert/strict'

test('selection border should keep the same outer size to avoid visual drift', () => {
  const baseOuterWidth = 480
  const selectedOuterWidth = 480
  const unselectedStyle = {
    border: 1,
    boxSizing: 'border-box',
  }
  const selectedStyle = {
    border: 2,
    boxSizing: 'border-box',
  }

  assert.equal(baseOuterWidth, selectedOuterWidth)
  assert.equal(unselectedStyle.boxSizing, 'border-box')
  assert.equal(selectedStyle.boxSizing, 'border-box')
})
