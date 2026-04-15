import type { LayoutConfig, WidgetSchema } from '@/modules/dashboard/types'
import { buildNarrowLayoutMap } from '@/modules/dashboard/layout-utils'

export const MOBILE_BREAKPOINT = 640

export function selectRenderLayouts(widgets: WidgetSchema[], width: number): Record<string, LayoutConfig> {
  if (width < MOBILE_BREAKPOINT) {
    return buildNarrowLayoutMap(widgets)
  }

  return widgets.reduce<Record<string, LayoutConfig>>((accumulator, widget) => {
    accumulator[widget.id] = widget.layout
    return accumulator
  }, {})
}
