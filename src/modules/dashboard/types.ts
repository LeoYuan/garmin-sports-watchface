export type WidgetType = 'line' | 'bar' | 'pie' | 'metric' | 'table'

export interface LayoutConfig {
  x: number
  y: number
  w: number
  h: number
}

export interface FilterRule {
  field: string
  op: 'eq' | 'in' | 'gt' | 'lt' | 'between' | 'last_n_days'
  value: string | number | string[] | number[]
}

export interface TimeRange {
  type: 'last_n_days' | 'this_month' | 'last_month' | 'custom'
  value?: number
  start?: string
  end?: string
}

export interface SortRule {
  field: string
  order: 'asc' | 'desc'
}

export interface QueryConfig {
  metrics: string[]
  dimensions: string[]
  filters: FilterRule[]
  timeRange?: TimeRange
  sort?: SortRule[]
  limit?: number
}

export interface StyleConfig {
  colorTheme?: string
  showLegend?: boolean
  showAxis?: boolean
  showLabel?: boolean
}

export interface WidgetSchema {
  id: string
  type: WidgetType
  title: string
  datasetId: string
  query: QueryConfig
  style: StyleConfig
  layout: LayoutConfig
}

export interface DashboardSchema {
  id: string
  title: string
  layout: {
    cols: number
    rowHeight: number
  }
  widgets: WidgetSchema[]
}
