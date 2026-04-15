'use client'

import EmptyCanvas from '@/components/dashboard/EmptyCanvas'
import ResponsiveGrid from '@/components/dashboard/ResponsiveGrid'
import WidgetCard from '@/components/dashboard/WidgetCard'
import type { LayoutConfig, WidgetSchema } from '@/modules/dashboard/types'

interface DashboardCanvasProps {
  widgets: WidgetSchema[]
  selectedWidgetId: string | null
  onSelectWidget: (id: string) => void
  onDeleteWidget: (id: string) => void
  onLayoutChange: (id: string, layout: LayoutConfig) => void
}

export default function DashboardCanvas({
  widgets,
  selectedWidgetId,
  onSelectWidget,
  onDeleteWidget,
  onLayoutChange,
}: DashboardCanvasProps) {
  if (widgets.length === 0) {
    return <EmptyCanvas />
  }

  return (
    <ResponsiveGrid
      widgets={widgets}
      cols={12}
      rowHeight={80}
      margin={[16, 16]}
      onDragStop={(_, __, layoutItem) =>
        onLayoutChange(layoutItem.i, {
          x: layoutItem.x,
          y: layoutItem.y,
          w: layoutItem.w,
          h: layoutItem.h,
        })
      }
      onResizeStop={(_, __, layoutItem) =>
        onLayoutChange(layoutItem.i, {
          x: layoutItem.x,
          y: layoutItem.y,
          w: layoutItem.w,
          h: layoutItem.h,
        })
      }
    >
      {widgets.map((widget) => (
        <div key={widget.id} data-grid={{ ...widget.layout, i: widget.id }}>
          <WidgetCard
            widget={widget}
            selected={selectedWidgetId === widget.id}
            onSelect={() => onSelectWidget(widget.id)}
            onDelete={() => onDeleteWidget(widget.id)}
          />
        </div>
      ))}
    </ResponsiveGrid>
  )
}
