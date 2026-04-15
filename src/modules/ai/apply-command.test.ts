import test from 'node:test'
import assert from 'node:assert/strict'

import { applyCommandToDashboard } from '@/modules/ai/apply-command'
import { createMockDashboard } from '@/modules/dashboard/mock'

test('applyCommandToDashboard returns selected new widget id for add_widget command', () => {
  const dashboard = createMockDashboard()

  const result = applyCommandToDashboard(dashboard, {
    action: 'add_widget',
    payload: {
      chartType: 'line',
      title: '近30天销售额趋势',
      datasetId: 'orders',
      query: {
        metrics: ['sales_amount'],
        dimensions: ['order_date'],
        filters: [],
        timeRange: { type: 'last_n_days', value: 30 },
      },
      layoutHint: {
        width: 'half',
        height: 'medium',
      },
    },
  })

  assert.equal(result.dashboard.widgets.length, 1)
  assert.equal(result.dashboard.widgets[0]?.title, '近30天销售额趋势')
  assert.equal(result.selectedWidgetId, result.dashboard.widgets[0]?.id ?? null)
})

test('applyCommandToDashboard preserves selected widget id for update_widget command', () => {
  const dashboard = createMockDashboard()
  dashboard.widgets.push({
    id: 'widget-1',
    type: 'line',
    title: '旧标题',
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

  const result = applyCommandToDashboard(dashboard, {
    action: 'update_widget',
    targetWidgetId: 'widget-1',
    payload: {
      title: '新标题',
      chartType: 'bar',
    },
  })

  assert.equal(result.dashboard.widgets[0]?.title, '新标题')
  assert.equal(result.dashboard.widgets[0]?.type, 'bar')
  assert.equal(result.selectedWidgetId, 'widget-1')
})

test('applyCommandToDashboard preserves selected widget id for move_widget command', () => {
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
    layout: { x: 0, y: 2, w: 6, h: 4 },
  })

  const result = applyCommandToDashboard(dashboard, {
    action: 'move_widget',
    targetWidgetId: 'widget-1',
    payload: {
      layout: { x: 6, y: 0, w: 12 },
    },
  })

  assert.deepEqual(result.dashboard.widgets[0]?.layout, { x: 6, y: 0, w: 12, h: 4 })
  assert.equal(result.selectedWidgetId, 'widget-1')
})

test('applyCommandToDashboard leaves dashboard unchanged for empty update payload', () => {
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
    layout: { x: 0, y: 2, w: 6, h: 4 },
  })

  const result = applyCommandToDashboard(dashboard, {
    action: 'update_widget',
    targetWidgetId: 'widget-1',
    payload: {},
  })

  assert.deepEqual(result.dashboard, dashboard)
  assert.equal(result.selectedWidgetId, 'widget-1')
})
