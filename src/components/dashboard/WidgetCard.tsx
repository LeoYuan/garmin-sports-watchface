'use client'

import { Button } from 'antd'

import WidgetRenderer from '@/components/dashboard/WidgetRenderer'
import type { WidgetSchema } from '@/modules/dashboard/types'

interface WidgetCardProps {
  widget: WidgetSchema
  selected: boolean
  onSelect: () => void
  onDelete: () => void
}

export default function WidgetCard({ widget, selected, onSelect, onDelete }: WidgetCardProps) {
  return (
    <div
      onClick={onSelect}
      style={{
        height: '100%',
        borderRadius: 16,
        background: '#fff',
        border: selected ? '2px solid #1677ff' : '1px solid #e2e8f0',
        boxSizing: 'border-box',
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.06)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      <div
        className="widget-drag-handle"
        style={{
          padding: '12px 14px',
          borderBottom: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          cursor: 'grab',
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {widget.title}
          </div>
          <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>{widget.type.toUpperCase()}</div>
        </div>
        <Button
          size="small"
          danger
          onClick={(event) => {
            event.stopPropagation()
            onDelete()
          }}
        >
          删除
        </Button>
      </div>
      <div style={{ flex: 1, minHeight: 0, padding: 8 }}>
        <WidgetRenderer widget={widget} />
      </div>
    </div>
  )
}
