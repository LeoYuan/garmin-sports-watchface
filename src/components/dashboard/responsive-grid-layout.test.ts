import test from 'node:test'
import assert from 'node:assert/strict'

import type { WidgetSchema } from '@/modules/dashboard/types'
import { selectRenderLayouts, MOBILE_BREAKPOINT } from '@/components/dashboard/responsive-grid-layout'

const widgets: WidgetSchema[] = [
  {
    id: 'widget-2',
    type: 'line',
    title: 'B',
    datasetId: 'orders',
    query: { metrics: ['sales_amount'], dimensions: ['order_date'], filters: [] },
    style: {},
    layout: { x: 6, y: 0, w: 6, h: 4 },
  },
  {
    id: 'widget-1',
    type: 'line',
    title: 'A',
    datasetId: 'orders',
    query: { metrics: ['sales_amount'], dimensions: ['order_date'], filters: [] },
    style: {},
    layout: { x: 0, y: 0, w: 6, h: 4 },
  },
  {
    id: 'widget-3',
    type: 'line',
    title: 'C',
    datasetId: 'orders',
    query: { metrics: ['sales_amount'], dimensions: ['order_date'], filters: [] },
    style: {},
    layout: { x: 0, y: 4, w: 12, h: 4 },
  },
]

test('selectRenderLayouts uses narrow layout below mobile breakpoint', () => {
  const result = selectRenderLayouts(widgets, MOBILE_BREAKPOINT - 1)

  assert.deepEqual(result['widget-1'], { x: 0, y: 0, w: 1, h: 4 })
  assert.deepEqual(result['widget-2'], { x: 0, y: 4, w: 1, h: 4 })
  assert.deepEqual(result['widget-3'], { x: 0, y: 8, w: 1, h: 4 })
})

test('selectRenderLayouts uses desktop layout at or above mobile breakpoint', () => {
  const result = selectRenderLayouts(widgets, MOBILE_BREAKPOINT)

  assert.deepEqual(result['widget-1'], widgets[1]?.layout)
  assert.deepEqual(result['widget-2'], widgets[0]?.layout)
  assert.deepEqual(result['widget-3'], widgets[2]?.layout)
})
