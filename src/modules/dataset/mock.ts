import type { DatasetMeta } from '@/modules/dataset/types'

export const mockDatasets: DatasetMeta[] = [
  {
    id: 'orders',
    name: '订单表',
    dimensions: [
      {
        name: 'order_date',
        label: '下单日期',
        dataType: 'date',
        fieldRole: 'dimension',
        aliases: ['日期', '时间'],
      },
      {
        name: 'region',
        label: '地区',
        dataType: 'string',
        fieldRole: 'dimension',
        aliases: ['区域'],
      },
      {
        name: 'category',
        label: '品类',
        dataType: 'string',
        fieldRole: 'dimension',
        aliases: ['类目'],
      },
    ],
    metrics: [
      {
        name: 'sales_amount',
        label: '销售额',
        dataType: 'number',
        fieldRole: 'metric',
        aggregations: ['sum'],
        aliases: ['GMV', '销售'],
      },
      {
        name: 'order_count',
        label: '订单数',
        dataType: 'number',
        fieldRole: 'metric',
        aggregations: ['sum', 'count'],
        aliases: ['单量'],
      },
    ],
  },
]
