import type { AiCommand } from '@/modules/ai/types'
import type { DashboardSchema } from '@/modules/dashboard/types'
import { clampLayout, resolveDirectionalLayout } from '@/modules/dashboard/layout-utils'
import { createDefaultLayout, createWidgetId } from '@/modules/dashboard/utils'

export interface ApplyCommandResult {
  dashboard: DashboardSchema
  selectedWidgetId: string | null
}

export function applyCommandToDashboard(dashboard: DashboardSchema, command: AiCommand): ApplyCommandResult {
  if (command.action === 'add_widget') {
    const widgetCount = dashboard.widgets.length
    const width = command.payload.layoutHint?.width === 'full' ? 12 : command.payload.layoutHint?.width === 'quarter' ? 3 : 6
    const height = command.payload.layoutHint?.height === 'large' ? 6 : command.payload.layoutHint?.height === 'small' ? 3 : 4
    const baseLayout = createDefaultLayout(widgetCount)
    const widgetId = createWidgetId()

    return {
      dashboard: {
        ...dashboard,
        widgets: [
          ...dashboard.widgets,
          {
            id: widgetId,
            type: command.payload.chartType,
            title: command.payload.title ?? '新图表',
            datasetId: command.payload.datasetId,
            query: command.payload.query,
            style: {
              colorTheme: 'blue',
              showAxis: command.payload.chartType !== 'metric',
              showLegend: command.payload.chartType === 'pie',
              showLabel: command.payload.chartType === 'metric',
              ...command.payload.style,
            },
            layout: {
              ...baseLayout,
              w: width,
              h: height,
              y: command.payload.layoutHint?.position === 'top' ? 0 : baseLayout.y,
            },
          },
        ],
      },
      selectedWidgetId: widgetId,
    }
  }

  if (command.action === 'update_widget') {
    return {
      dashboard: {
        ...dashboard,
        widgets: dashboard.widgets.map((widget) =>
          widget.id === command.targetWidgetId
            ? {
                ...widget,
                title: command.payload.title ?? widget.title,
                type: command.payload.chartType ?? widget.type,
                query: command.payload.query ? { ...widget.query, ...command.payload.query } : widget.query,
                style: command.payload.style ? { ...widget.style, ...command.payload.style } : widget.style,
              }
            : widget,
        ),
      },
      selectedWidgetId: command.targetWidgetId,
    }
  }

  if (command.action === 'delete_widget') {
    const widgets = dashboard.widgets.filter((widget) => widget.id !== command.targetWidgetId)
    return {
      dashboard: {
        ...dashboard,
        widgets,
      },
      selectedWidgetId: widgets[widgets.length - 1]?.id ?? null,
    }
  }

  return {
    dashboard: {
      ...dashboard,
      widgets: dashboard.widgets.map((widget) => {
        if (widget.id !== command.targetWidgetId) {
          return widget
        }

        const directionalLayout =
          command.payload.relation === 'right_of'
            ? resolveDirectionalLayout(widget.layout, 'right')
            : command.payload.relation === 'below'
              ? resolveDirectionalLayout(widget.layout, 'below')
              : undefined

        return {
          ...widget,
          layout: clampLayout({
            ...(directionalLayout ?? widget.layout),
            ...command.payload.layout,
          }),
        }
      }),
    },
    selectedWidgetId: command.targetWidgetId,
  }
}
