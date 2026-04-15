import test from 'node:test'
import assert from 'node:assert/strict'

import { createMockDashboard } from '@/modules/dashboard/mock'
import { useDashboardStore } from '@/modules/dashboard/store'

test('dashboard store undo restores previous dashboard snapshot', () => {
  useDashboardStore.setState({
    dashboard: createMockDashboard(),
    selectedWidgetId: null,
  })

  useDashboardStore.getState().addWidget('line')
  const afterAdd = useDashboardStore.getState().dashboard
  assert.equal(afterAdd?.widgets.length, 1)

  useDashboardStore.getState().undo()
  const afterUndo = useDashboardStore.getState().dashboard

  assert.equal(afterUndo?.widgets.length, 0)
})
