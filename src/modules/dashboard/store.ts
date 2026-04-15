import { create } from 'zustand'

import { createMockDashboard } from '@/modules/dashboard/mock'
import type { DashboardSchema, LayoutConfig, WidgetSchema, WidgetType } from '@/modules/dashboard/types'
import { createDefaultWidget } from '@/modules/dashboard/utils'

function withHistory(state: DashboardStore, dashboard: DashboardSchema) {
  return {
    dashboard,
    history: state.dashboard ? [...state.history, state.dashboard] : state.history,
  }
}

interface DashboardStore {
  dashboard: DashboardSchema | null
  selectedWidgetId: string | null
  history: DashboardSchema[]
  savedAt: number | null
  setDashboard: (dashboard: DashboardSchema) => void
  setSelectedWidgetId: (id: string | null) => void
  addWidget: (type?: WidgetType) => void
  updateWidget: (widgetId: string, patch: Partial<WidgetSchema>) => void
  updateWidgetLayout: (widgetId: string, layout: LayoutConfig) => void
  deleteWidget: (widgetId: string) => void
  save: () => void
  undo: () => void
}

export const useDashboardStore = create<DashboardStore>((set) => ({
  dashboard: null,
  selectedWidgetId: null,
  history: [],
  savedAt: null,
  setDashboard: (dashboard) =>
    set((state) => ({
      ...withHistory(state, dashboard),
      selectedWidgetId: state.selectedWidgetId,
      savedAt: null,
    })),
  setSelectedWidgetId: (id) => set({ selectedWidgetId: id }),
  addWidget: (type = 'line') =>
    set((state) => {
      const currentDashboard = state.dashboard ?? createMockDashboard()
      const widget = createDefaultWidget(currentDashboard.widgets.length, type)
      return {
        ...withHistory(state, {
          ...currentDashboard,
          widgets: [...currentDashboard.widgets, widget],
        }),
        selectedWidgetId: widget.id,
        savedAt: null,
      }
    }),
  updateWidget: (widgetId, patch) =>
    set((state) => {
      if (!state.dashboard) return state
      return {
        ...withHistory(state, {
          ...state.dashboard,
          widgets: state.dashboard.widgets.map((widget) =>
            widget.id === widgetId
              ? {
                  ...widget,
                  ...patch,
                  query: patch.query ? { ...widget.query, ...patch.query } : widget.query,
                  style: patch.style ? { ...widget.style, ...patch.style } : widget.style,
                  layout: patch.layout ? { ...widget.layout, ...patch.layout } : widget.layout,
                }
              : widget,
          ),
        }),
        selectedWidgetId: widgetId,
        savedAt: null,
      }
    }),
  updateWidgetLayout: (widgetId, layout) =>
    set((state) => {
      if (!state.dashboard) return state
      return {
        ...withHistory(state, {
          ...state.dashboard,
          widgets: state.dashboard.widgets.map((widget) =>
            widget.id === widgetId ? { ...widget, layout } : widget,
          ),
        }),
        selectedWidgetId: widgetId,
        savedAt: null,
      }
    }),
  deleteWidget: (widgetId) =>
    set((state) => {
      if (!state.dashboard) return state
      return {
        ...withHistory(state, {
          ...state.dashboard,
          widgets: state.dashboard.widgets.filter((widget) => widget.id !== widgetId),
        }),
        selectedWidgetId: state.selectedWidgetId === widgetId ? null : state.selectedWidgetId,
        savedAt: null,
      }
    }),
  save: () => set({ savedAt: Date.now() }),
  undo: () =>
    set((state) => {
      const previousDashboard = state.history[state.history.length - 1]
      if (!previousDashboard) return state
      return {
        dashboard: previousDashboard,
        history: state.history.slice(0, -1),
        selectedWidgetId: previousDashboard.widgets[previousDashboard.widgets.length - 1]?.id ?? null,
        savedAt: null,
      }
    }),
}))
