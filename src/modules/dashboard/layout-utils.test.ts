import test from 'node:test'
import assert from 'node:assert/strict'

import type { DashboardSchema, LayoutConfig } from '@/modules/dashboard/types'
import { resolveDirectionalLayout, buildNarrowLayoutMap } from '@/modules/dashboard/layout-utils'

const dashboard: DashboardSchema = {
  id: 'dashboard-1',
  title: 'Test',
  layout: { cols: 12, rowHeight: 80 },
  widgets: [
    {
      id: 'widget-1',
      type: 'line',
      title: 'A',
      datasetId: 'orders',
      query: { metrics: ['sales_amount'], dimensions: ['order_date'], filters: [] },
      style: {},
      layout: { x: 0, y: 0, w: 12, h: 4 },
    },
  ],
}

test('resolveDirectionalLayout computes right layout from current widget', () => {
  const current: LayoutConfig = { x: 0, y: 0, w: 6, h: 4 }
  const next = resolveDirectionalLayout(current, 'right')

  assert.deepEqual(next, { x: 6, y: 0, w: 6, h: 4 })
})

test('resolveDirectionalLayout computes below layout from current widget', () => {
  const current: LayoutConfig = { x: 0, y: 0, w: 6, h: 4 }
  const next = resolveDirectionalLayout(current, 'below')

  assert.deepEqual(next, { x: 0, y: 4, w: 6, h: 4 })
})

test('resolveDirectionalLayout computes parallel layout with side-by-side split', () => {
  const current: LayoutConfig = { x: 0, y: 0, w: 12, h: 4 }
  const next = resolveDirectionalLayout(current, 'parallel')

  assert.deepEqual(next, { x: 6, y: 0, w: 6, h: 4 })
})

test('buildNarrowLayoutMap derives mobile layout without changing source layout', () => {
  const original = dashboard.widgets[0]?.layout
  const narrow = buildNarrowLayoutMap(dashboard.widgets)

  assert.deepEqual(narrow['widget-1'], { x: 0, y: 0, w: 1, h: 4 })
  assert.deepEqual(dashboard.widgets[0]?.layout, original)
})
