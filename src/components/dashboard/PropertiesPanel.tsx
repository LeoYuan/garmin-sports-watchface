'use client'

import { Card, Input, Select, Slider, Space } from 'antd'

import type { DatasetMeta } from '@/modules/dataset/types'
import type { WidgetSchema, WidgetType } from '@/modules/dashboard/types'

const widgetOptions: Array<{ value: WidgetType; label: string }> = [
  { value: 'line', label: '折线图' },
  { value: 'bar', label: '柱状图' },
  { value: 'pie', label: '饼图' },
  { value: 'metric', label: '指标卡' },
  { value: 'table', label: '表格' },
]

const themeOptions = [
  { value: 'blue', label: '蓝色' },
  { value: 'green', label: '绿色' },
  { value: 'purple', label: '紫色' },
  { value: 'orange', label: '橙色' },
]

interface PropertiesPanelProps {
  widget: WidgetSchema | null
  dataset: DatasetMeta | undefined
  onChange: (patch: Partial<WidgetSchema>) => void
}

export default function PropertiesPanel({ widget, dataset, onChange }: PropertiesPanelProps) {
  if (!widget) {
    return <Card size="small" title="图表配置">请选择一个图表后再编辑属性。</Card>
  }

  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Card size="small" title="基础配置">
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          <Input value={widget.title} onChange={(event) => onChange({ title: event.target.value })} placeholder="图表标题" />
          <Select value={widget.type} options={widgetOptions} onChange={(value) => onChange({ type: value })} />
        </Space>
      </Card>

      <Card size="small" title="数据配置">
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          <Select
            value={widget.query.metrics[0]}
            options={dataset?.metrics.map((field) => ({ value: field.name, label: field.label }))}
            onChange={(value) => onChange({ query: { metrics: [value] } as WidgetSchema['query'] })}
          />
          <Select
            value={widget.query.dimensions[0]}
            options={dataset?.dimensions.map((field) => ({ value: field.name, label: field.label }))}
            onChange={(value) => onChange({ query: { dimensions: value ? [value] : [] } as WidgetSchema['query'] })}
            allowClear={widget.type === 'metric'}
          />
          <Select
            value={widget.query.timeRange?.value ?? 30}
            options={[
              { value: 7, label: '最近7天' },
              { value: 30, label: '最近30天' },
              { value: 90, label: '最近90天' },
            ]}
            onChange={(value) =>
              onChange({
                query: {
                  timeRange: { type: 'last_n_days', value },
                } as WidgetSchema['query'],
              })
            }
          />
        </Space>
      </Card>

      <Card size="small" title="样式配置">
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          <Select
            value={widget.style.colorTheme ?? 'blue'}
            options={themeOptions}
            onChange={(value) => onChange({ style: { colorTheme: value } })}
          />
        </Space>
      </Card>

      <Card size="small" title="布局配置">
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          <div>
            <div style={{ fontSize: 12, color: '#64748b', marginBottom: 8 }}>宽度</div>
            <Slider min={3} max={12} step={3} value={widget.layout.w} onChange={(value) => onChange({ layout: { w: value } as WidgetSchema['layout'] })} />
          </div>
          <div>
            <div style={{ fontSize: 12, color: '#64748b', marginBottom: 8 }}>高度</div>
            <Slider min={3} max={8} step={1} value={widget.layout.h} onChange={(value) => onChange({ layout: { h: value } as WidgetSchema['layout'] })} />
          </div>
        </Space>
      </Card>
    </Space>
  )
}
