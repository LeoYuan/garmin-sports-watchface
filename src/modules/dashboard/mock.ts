import type { DashboardSchema } from '@/modules/dashboard/types'

export function createMockDashboard(id = 'dashboard-001'): DashboardSchema {
  return {
    id,
    title: '销售分析看板',
    layout: {
      cols: 12,
      rowHeight: 80,
    },
    widgets: [],
  }
}
