import type { WidgetType, QueryConfig } from '@/modules/dashboard/types'
import type { QueryResult } from '@/modules/query/types'

function buildDateSeries(metric: string): QueryResult {
  return {
    columns: ['order_date', metric],
    rows: [
      { order_date: '2026-03-01', [metric]: 1200 },
      { order_date: '2026-03-02', [metric]: 1680 },
      { order_date: '2026-03-03', [metric]: 1520 },
      { order_date: '2026-03-04', [metric]: 1990 },
      { order_date: '2026-03-05', [metric]: 1750 },
    ],
  }
}

function buildCategorySeries(dimension: string, metric: string): QueryResult {
  const rows =
    dimension === 'region'
      ? [
          { region: '华东', [metric]: 32000 },
          { region: '华南', [metric]: 21000 },
          { region: '华北', [metric]: 18500 },
        ]
      : [
          { category: '数码', [metric]: 26000 },
          { category: '家居', [metric]: 18000 },
          { category: '服饰', [metric]: 14000 },
        ]

  return {
    columns: [dimension, metric],
    rows,
  }
}

function buildMetric(metric: string): QueryResult {
  return {
    columns: [metric],
    rows: [{ [metric]: 98765 }],
  }
}

function buildTable(metric: string, dimension: string): QueryResult {
  return {
    columns: [dimension, metric],
    rows: [
      { [dimension]: '华东', [metric]: 32000 },
      { [dimension]: '华南', [metric]: 21000 },
      { [dimension]: '华北', [metric]: 18500 },
      { [dimension]: '西南', [metric]: 13200 },
    ],
  }
}

export function previewMockQuery(query: QueryConfig, widgetType: WidgetType): QueryResult {
  const metric = query.metrics[0] ?? 'sales_amount'
  const dimension = query.dimensions[0] ?? 'order_date'

  if (widgetType === 'metric') {
    return buildMetric(metric)
  }

  if (widgetType === 'table') {
    return buildTable(metric, dimension)
  }

  if (dimension === 'order_date') {
    return buildDateSeries(metric)
  }

  return buildCategorySeries(dimension, metric)
}
