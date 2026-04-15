import { mockDatasets } from '@/modules/dataset/mock'
import type { DatasetMeta } from '@/modules/dataset/types'

export async function fetchDatasets(): Promise<DatasetMeta[]> {
  await new Promise((resolve) => setTimeout(resolve, 120))
  return mockDatasets
}
