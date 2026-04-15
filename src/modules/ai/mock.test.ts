import test from 'node:test'
import assert from 'node:assert/strict'

import { parsePromptToCommand } from '@/modules/ai/mock'
import { createMockDashboard } from '@/modules/dashboard/mock'

test('parsePromptToCommand creates add widget command for sales trend prompt', () => {
  const result = parsePromptToCommand('新增一个近30天销售额趋势图', createMockDashboard())

  assert.equal(result.command.action, 'add_widget')

  if (result.command.action !== 'add_widget') {
    throw new Error('expected add_widget command')
  }

  assert.equal(result.command.payload.chartType, 'line')
  assert.deepEqual(result.command.payload.query.metrics, ['sales_amount'])
  assert.deepEqual(result.command.payload.query.dimensions, ['order_date'])
  assert.deepEqual(result.command.payload.query.timeRange, { type: 'last_n_days', value: 30 })
})
