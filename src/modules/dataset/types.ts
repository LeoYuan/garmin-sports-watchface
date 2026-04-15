export interface DatasetField {
  name: string
  label: string
  dataType: 'string' | 'number' | 'date' | 'datetime'
  fieldRole: 'dimension' | 'metric'
  aggregations?: Array<'sum' | 'avg' | 'count' | 'distinct_count'>
  aliases?: string[]
}

export interface DatasetMeta {
  id: string
  name: string
  dimensions: DatasetField[]
  metrics: DatasetField[]
}
