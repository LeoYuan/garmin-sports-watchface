'use client'

import { Button, Card, Divider, List, Space } from 'antd'

import type { DatasetMeta } from '@/modules/dataset/types'
import type { WidgetType } from '@/modules/dashboard/types'

const widgetTypes: Array<{ type: WidgetType; label: string }> = [
  { type: 'line', label: '折线图' },
  { type: 'bar', label: '柱状图' },
  { type: 'pie', label: '饼图' },
  { type: 'metric', label: '指标卡' },
  { type: 'table', label: '表格' },
]

interface DatasetPanelProps {
  datasets: DatasetMeta[]
  onAddWidget: (type: WidgetType) => void
}

export default function DatasetPanel({ datasets, onAddWidget }: DatasetPanelProps) {
  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Card size="small" title="添加图表">
        <Space wrap>
          {widgetTypes.map((item) => (
            <Button key={item.type} onClick={() => onAddWidget(item.type)}>
              {item.label}
            </Button>
          ))}
        </Space>
      </Card>

      {datasets.map((dataset) => (
        <Card key={dataset.id} size="small" title={dataset.name}>
          <div style={{ fontSize: 12, color: '#64748b', marginBottom: 8 }}>维度</div>
          <List
            size="small"
            dataSource={dataset.dimensions}
            renderItem={(field) => <List.Item>{field.label}</List.Item>}
          />
          <Divider style={{ margin: '12px 0' }} />
          <div style={{ fontSize: 12, color: '#64748b', marginBottom: 8 }}>指标</div>
          <List size="small" dataSource={dataset.metrics} renderItem={(field) => <List.Item>{field.label}</List.Item>} />
        </Card>
      ))}
    </Space>
  )
}
