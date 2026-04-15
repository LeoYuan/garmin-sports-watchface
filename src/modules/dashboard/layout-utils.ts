import type { LayoutConfig, WidgetSchema } from '@/modules/dashboard/types'

export type DirectionalPlacement = 'right' | 'below' | 'parallel'

export function clampLayout(layout: LayoutConfig): LayoutConfig {
  return {
    x: Math.max(0, layout.x),
    y: Math.max(0, layout.y),
    w: Math.min(12, Math.max(1, layout.w)),
    h: Math.max(1, layout.h),
  }
}

export function resolveDirectionalLayout(current: LayoutConfig, placement: DirectionalPlacement): LayoutConfig {
  if (placement === 'below') {
    return {
      ...current,
      y: current.y + current.h,
    }
  }

  if (placement === 'parallel') {
    const nextWidth = Math.max(3, Math.floor(current.w / 2))
    return {
      x: current.x + nextWidth,
      y: current.y,
      w: nextWidth,
      h: current.h,
    }
  }

  return {
    ...current,
    x: current.x + current.w,
  }
}

export function buildNarrowLayoutMap(widgets: WidgetSchema[]) {
  const ordered = [...widgets].sort((left, right) => {
    if (left.layout.y === right.layout.y) {
      return left.layout.x - right.layout.x
    }
    return left.layout.y - right.layout.y
  })

  let currentY = 0

  return ordered.reduce<Record<string, LayoutConfig>>((accumulator, widget) => {
    accumulator[widget.id] = {
      x: 0,
      y: currentY,
      w: 1,
      h: widget.layout.h,
    }
    currentY += widget.layout.h
    return accumulator
  }, {})
}
