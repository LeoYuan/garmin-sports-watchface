'use client'

import { Children, cloneElement, isValidElement, useEffect, useMemo, useRef, useState } from 'react'
import GridLayout from 'react-grid-layout'
import type { ReactElement, ReactNode } from 'react'

import { MOBILE_BREAKPOINT, selectRenderLayouts } from '@/components/dashboard/responsive-grid-layout'
import type { LayoutConfig, WidgetSchema } from '@/modules/dashboard/types'

interface ResponsiveGridProps {
  children: ReactNode
  widgets: WidgetSchema[]
  cols: number
  rowHeight: number
  margin: [number, number]
  onDragStop: React.ComponentProps<typeof GridLayout>['onDragStop']
  onResizeStop: React.ComponentProps<typeof GridLayout>['onResizeStop']
}

export default function ResponsiveGrid({
  children,
  widgets,
  cols,
  rowHeight,
  margin,
  onDragStop,
  onResizeStop,
}: ResponsiveGridProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [width, setWidth] = useState(860)

  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      setWidth(Math.max(320, Math.floor(entry.contentRect.width)))
    })

    observer.observe(element)
    setWidth(Math.max(320, Math.floor(element.getBoundingClientRect().width)))

    return () => observer.disconnect()
  }, [])

  const renderLayouts = useMemo(() => selectRenderLayouts(widgets, width), [widgets, width])
  const effectiveCols = width < MOBILE_BREAKPOINT ? 1 : cols

  const effectiveChildren = useMemo(
    () =>
      Children.map(children, (child) => {
        if (!isValidElement(child)) return child

        const key = child.key == null ? null : String(child.key)
        if (!key) return child

        const nextLayout = renderLayouts[key]
        if (!nextLayout) return child

        return cloneElement(child as ReactElement<{ 'data-grid'?: LayoutConfig & { i: string } }>, {
          'data-grid': {
            ...nextLayout,
            i: key,
          },
        })
      }),
    [children, renderLayouts],
  )

  return (
    <div ref={containerRef} style={{ width: '100%' }}>
      <GridLayout
        className="layout"
        cols={effectiveCols}
        rowHeight={rowHeight}
        width={width}
        margin={margin}
        isBounded
        draggableHandle=".widget-drag-handle"
        onDragStop={onDragStop}
        onResizeStop={onResizeStop}
      >
        {effectiveChildren}
      </GridLayout>
    </div>
  )
}
