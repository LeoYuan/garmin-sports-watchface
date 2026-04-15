'use client'

import { useEffect, useState } from 'react'
import ReactECharts from 'echarts-for-react'
import { Table } from 'antd'

import { previewQuery } from '@/modules/query/service'
import type { QueryResult } from '@/modules/query/types'
import type { WidgetSchema } from '@/modules/dashboard/types'

interface WidgetRendererProps {
  widget: WidgetSchema
}

export default function WidgetRenderer({ widget }: WidgetRendererProps) {
  const [result, setResult] = useState<QueryResult | null>(null)

  useEffect(() => {
    let cancelled = false

    previewQuery(widget.query, widget.type).then((response) => {
      if (!cancelled) setResult(response)
    })

    return () => {
      cancelled = true
    }
  }, [widget])

  if (!result) {
    return <div style={{ color: '#64748b' }}>加载图表数据中...</div>
  }

  if (widget.type === 'metric') {
    const metric = widget.query.metrics[0] ?? 'sales_amount'
    return (
      <div style={{ padding: 12 }}>
        <div style={{ fontSize: 13, color: '#64748b' }}>{metric}</div>
        <div style={{ fontSize: 32, fontWeight: 700, marginTop: 8 }}>{result.rows[0]?.[metric] ?? '-'}</div>
      </div>
    )
  }

  if (widget.type === 'table') {
    return (
      <Table
        pagination={false}
        size="small"
        columns={result.columns.map((column) => ({ title: column, dataIndex: column, key: column }))}
        dataSource={result.rows.map((row, index) => ({ key: index, ...row }))}
      />
    )
  }

  const dimension = result.columns[0]
  const metric = result.columns[1]

  const option =
    widget.type === 'pie'
      ? {
          tooltip: { trigger: 'item' },
          series: [
            {
              type: 'pie',
              radius: '65%',
              data: result.rows.map((row) => ({ name: String(row[dimension]), value: Number(row[metric]) })),
            },
          ],
        }
      : {
          tooltip: { trigger: 'axis' },
          xAxis: {
            type: 'category',
            data: result.rows.map((row) => row[dimension]),
          },
          yAxis: { type: 'value' },
          series: [
            {
              type: widget.type,
              data: result.rows.map((row) => row[metric]),
              smooth: widget.type === 'line',
            },
          ],
        }

  return <ReactECharts option={option} style={{ height: '100%', minHeight: 240 }} />
}
