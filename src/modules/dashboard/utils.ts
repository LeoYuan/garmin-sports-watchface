import type { LayoutConfig, QueryConfig, WidgetSchema, WidgetType } from '@/modules/dashboard/types'

let widgetSeed = 1

export function createWidgetId() {
  widgetSeed += 1
  return `widget-${widgetSeed}`
}

export function createDefaultLayout(index: number): LayoutConfig {
  const isEven = index % 2 === 0
  return {
    x: isEven ? 0 : 6,
    y: Math.floor(index / 2) * 4,
    w: 6,
    h: 4,
  }
}

export function createDefaultQuery(widgetType: WidgetType): QueryConfig {
  if (widgetType === 'metric') {
    return {
      metrics: ['sales_amount'],
      dimensions: [],
      filters: [],
      timeRange: { type: 'last_n_days', value: 30 },
    }
  }

  return {
    metrics: ['sales_amount'],
    dimensions: [widgetType === 'pie' ? 'region' : 'order_date'],
    filters: [],
    timeRange: { type: 'last_n_days', value: 30 },
  }
}

export function createDefaultWidget(index: number, type: WidgetType = 'line'): WidgetSchema {
  return {
    id: createWidgetId(),
    type,
    title: getDefaultTitle(type),
    datasetId: 'orders',
    query: createDefaultQuery(type),
    style: {
      colorTheme: 'blue',
      showAxis: type !== 'metric',
      showLegend: type === 'pie',
      showLabel: type === 'metric',
    },
    layout: createDefaultLayout(index),
  }
}

export function getDefaultTitle(type: WidgetType) {
  switch (type) {
    case 'line':
      return '近30天销售趋势'
    case 'bar':
      return '按地区销售额'
    case 'pie':
      return '销售占比'
    case 'metric':
      return '销售额总览'
    case 'table':
      return '销售明细'
    default:
      return '新图表'
  }
}
