import type { ParseCommandResult } from '@/modules/ai/types'
import type { DashboardSchema } from '@/modules/dashboard/types'

function resolveChartType(prompt: string) {
  if (prompt.includes('柱状')) return 'bar'
  if (prompt.includes('饼')) return 'pie'
  if (prompt.includes('指标')) return 'metric'
  if (prompt.includes('表格')) return 'table'
  return 'line'
}

function resolveDimension(prompt: string) {
  if (prompt.includes('地区')) return 'region'
  if (prompt.includes('品类')) return 'category'
  return 'order_date'
}

function resolveTimeRange(prompt: string) {
  if (prompt.includes('90')) return { type: 'last_n_days' as const, value: 90 }
  if (prompt.includes('7')) return { type: 'last_n_days' as const, value: 7 }
  return { type: 'last_n_days' as const, value: 30 }
}

function getSelectedWidgetId(dashboard: DashboardSchema, selectedWidgetId?: string | null) {
  if (selectedWidgetId) return selectedWidgetId
  return dashboard.widgets[dashboard.widgets.length - 1]?.id
}

export function parsePromptToCommand(
  prompt: string,
  dashboard: DashboardSchema,
  selectedWidgetId?: string | null,
): ParseCommandResult {
  const normalized = prompt.trim()
  const hasAddIntent = normalized.includes('新增') || normalized.includes('加一个') || normalized.includes('做一个')
  const hasUpdateIntent =
    normalized.includes('改成') ||
    normalized.includes('标题改成') ||
    normalized.includes('时间范围') ||
    normalized.includes('按地区') ||
    normalized.includes('按品类') ||
    normalized.includes('最近') ||
    normalized.includes('近')
  const hasMoveIntent =
    normalized.includes('第一行') || normalized.includes('左边') || normalized.includes('右边') || normalized.includes('下方') || normalized.includes('并排') || normalized.includes('放大') || normalized.includes('缩小')

  if (!normalized) {
    return {
      command: {
        action: 'update_widget',
        targetWidgetId: selectedWidgetId ?? '',
        payload: {},
      },
      summary: '请输入操作指令。',
      warnings: ['空指令不会修改仪表盘。'],
      needsConfirmation: false,
    }
  }

  const targetWidgetId = getSelectedWidgetId(dashboard, selectedWidgetId)

  if (!targetWidgetId && !hasAddIntent) {
    return {
      command: {
        action: 'add_widget',
        payload: {
          chartType: 'line',
          title: '近30天销售趋势',
          datasetId: 'orders',
          query: {
            metrics: ['sales_amount'],
            dimensions: ['order_date'],
            filters: [],
            timeRange: { type: 'last_n_days', value: 30 },
          },
        },
      },
      summary: '当前没有可编辑图表，建议先新增一个图表。',
      warnings: ['没有选中图表，已返回默认新增建议。'],
      needsConfirmation: true,
    }
  }

  const selectedTargetWidgetId = targetWidgetId ?? ''

  if (hasAddIntent) {
    const chartType = resolveChartType(normalized)
    const metric = normalized.includes('订单') ? 'order_count' : 'sales_amount'
    const dimension = chartType === 'metric' ? undefined : resolveDimension(normalized)
    const timeRange = resolveTimeRange(normalized)

    return {
      command: {
        action: 'add_widget',
        payload: {
          chartType,
          title: normalized,
          datasetId: 'orders',
          query: {
            metrics: [metric],
            dimensions: dimension ? [dimension] : [],
            filters: [],
            timeRange,
          },
          layoutHint: {
            position: 'top',
            width: 'half',
            height: 'medium',
          },
        },
      },
      summary: `新增${chartType}图表：${normalized}`,
      needsConfirmation: true,
    }
  }

  if (normalized.includes('删除')) {
    return {
      command: {
        action: 'delete_widget',
        targetWidgetId: selectedTargetWidgetId,
      },
      summary: '删除当前图表',
      needsConfirmation: true,
    }
  }

  if (hasUpdateIntent) {
    const payload: ParseCommandResult['command'] = {
      action: 'update_widget',
      targetWidgetId: selectedTargetWidgetId,
      payload: {},
    }

    if (normalized.includes('改成')) {
      payload.payload.chartType = resolveChartType(normalized)
    }

    if (normalized.includes('标题改成')) {
      payload.payload.title = normalized.replace('标题改成', '').trim() || '新的图表标题'
    }

    if (normalized.includes('时间范围') || normalized.includes('最近') || normalized.includes('近')) {
      payload.payload.query = {
        ...(payload.payload.query ?? {}),
        timeRange: resolveTimeRange(normalized),
      }
    }

    if (normalized.includes('地区') || normalized.includes('品类')) {
      payload.payload.query = {
        ...(payload.payload.query ?? {}),
        dimensions: [resolveDimension(normalized)],
      }
    }

    if (normalized.includes('订单')) {
      payload.payload.query = {
        ...(payload.payload.query ?? {}),
        metrics: ['order_count'],
      }
    }

    if (normalized.includes('销售')) {
      payload.payload.query = {
        ...(payload.payload.query ?? {}),
        metrics: ['sales_amount'],
      }
    }

    return {
      command: payload,
      summary: '更新当前图表配置',
      needsConfirmation: true,
    }
  }

  if (hasMoveIntent) {
    const layout: Record<string, number> = {}

    if (normalized.includes('第一行')) layout.y = 0
    if (normalized.includes('左边')) layout.x = 0
    if (normalized.includes('放大')) layout.w = 12
    if (normalized.includes('缩小')) layout.w = 6

    return {
      command: {
        action: 'move_widget',
        targetWidgetId: selectedTargetWidgetId,
        payload: {
          layout,
          relation: normalized.includes('右边') || normalized.includes('并排') ? 'right_of' : normalized.includes('下方') ? 'below' : undefined,
        },
      },
      summary: '调整当前图表布局',
      needsConfirmation: true,
    }
  }

  return {
    command: {
      action: 'update_widget',
      targetWidgetId: selectedTargetWidgetId,
      payload: {},
    },
    summary: '暂未识别该指令，请尝试新增、改成、放到第一行等表达。',
    warnings: ['当前为规则 mock 解析，仅支持受控指令。'],
    needsConfirmation: false,
  }
}
