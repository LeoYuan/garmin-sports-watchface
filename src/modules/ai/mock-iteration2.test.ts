import test from 'node:test'
import assert from 'node:assert/strict'

import { parsePromptToCommand } from '@/modules/ai/mock'
import { createMockDashboard } from '@/modules/dashboard/mock'

test('parsePromptToCommand parses combined update prompt for chart type, dimension, and time range', () => {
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

  const result = parsePromptToCommand('把这个图改成最近7天按地区分组的柱状图', dashboard, 'widget-1')

  assert.equal(result.command.action, 'update_widget')
  if (result.command.action !== 'update_widget') {
    throw new Error('expected update_widget command')
  }

  assert.equal(result.command.payload.chartType, 'bar')
  assert.deepEqual(result.command.payload.query?.dimensions, ['region'])
  assert.deepEqual(result.command.payload.query?.timeRange, { type: 'last_n_days', value: 7 })
})

test('parsePromptToCommand parses title change prompt', () => {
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

  const result = parsePromptToCommand('标题改成本周订单趋势', dashboard, 'widget-1')

  assert.equal(result.command.action, 'update_widget')
  if (result.command.action !== 'update_widget') {
    throw new Error('expected update_widget command')
  }

  assert.equal(result.command.payload.title, '本周订单趋势')
})
