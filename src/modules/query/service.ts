import type { QueryConfig, WidgetType } from '@/modules/dashboard/types'
import { previewMockQuery } from '@/modules/query/mock'
import type { QueryResult } from '@/modules/query/types'

export async function previewQuery(query: QueryConfig, widgetType: WidgetType): Promise<QueryResult> {
  await new Promise((resolve) => setTimeout(resolve, 120))
  return previewMockQuery(query, widgetType)
}
