import test from 'node:test'
import assert from 'node:assert/strict'

import { parsePromptToCommand } from '@/modules/ai/mock'
import { applyCommandToDashboard } from '@/modules/ai/apply-command'
import { createMockDashboard } from '@/modules/dashboard/mock'

function makeDashboard() {
  const dashboard = createMockDashboard()
  dashboard.widgets.push({
    id: 'widget-1',
    type: 'line',
    title: '销售趋势',
    datasetId: 'orders',
    query: {
      metrics: ['sales_amount'],
      dimensions: ['order_date'],
      filters: [],
      timeRange: { type: 'last_n_days', value: 30 },
    },
    style: {},
    layout: { x: 0, y: 0, w: 6, h: 4 },
  })
  return dashboard
}

test('parsePromptToCommand parses delete prompt for selected widget', () => {
  const dashboard = makeDashboard()
  const result = parsePromptToCommand('删除这个图', dashboard, 'widget-1')

  assert.equal(result.command.action, 'delete_widget')
})

test('parsePromptToCommand parses right-side move prompt into directional relation', () => {
  const dashboard = makeDashboard()
  const result = parsePromptToCommand('把这个图放到右边', dashboard, 'widget-1')

  assert.equal(result.command.action, 'move_widget')
  if (result.command.action !== 'move_widget') {
    throw new Error('expected move_widget command')
  }

  assert.equal(result.command.payload.relation, 'right_of')
})

test('parsePromptToCommand parses below move prompt into directional relation', () => {
  const dashboard = makeDashboard()
  const result = parsePromptToCommand('把这个图放到下方', dashboard, 'widget-1')

  assert.equal(result.command.action, 'move_widget')
  if (result.command.action !== 'move_widget') {
    throw new Error('expected move_widget command')
  }

  assert.equal(result.command.payload.relation, 'below')
})

test('parsePromptToCommand parses pie and category transform prompt', () => {
  const dashboard = makeDashboard()
  const result = parsePromptToCommand('改成按品类分组的饼图', dashboard, 'widget-1')

  assert.equal(result.command.action, 'update_widget')
  if (result.command.action !== 'update_widget') {
    throw new Error('expected update_widget command')
  }

  assert.equal(result.command.payload.chartType, 'pie')
  assert.deepEqual(result.command.payload.query?.dimensions, ['category'])
})

test('applyCommandToDashboard removes widget for delete command', () => {
  const dashboard = makeDashboard()
  const result = applyCommandToDashboard(dashboard, {
    action: 'delete_widget',
    targetWidgetId: 'widget-1',
  })

  assert.equal(result.dashboard.widgets.length, 0)
  assert.equal(result.selectedWidgetId, null)
})
