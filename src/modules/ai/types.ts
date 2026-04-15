import type { LayoutConfig, QueryConfig, StyleConfig, WidgetType } from '@/modules/dashboard/types'

export interface AddWidgetCommand {
  action: 'add_widget'
  payload: {
    chartType: WidgetType
    title?: string
    datasetId: string
    query: QueryConfig
    style?: Partial<StyleConfig>
    layoutHint?: {
      position?: 'top' | 'bottom' | 'left' | 'right'
      width?: 'quarter' | 'half' | 'full'
      height?: 'small' | 'medium' | 'large'
    }
  }
}

export interface UpdateWidgetCommand {
  action: 'update_widget'
  targetWidgetId: string
  payload: {
    title?: string
    chartType?: WidgetType
    query?: Partial<QueryConfig>
    style?: Partial<StyleConfig>
  }
}

export interface MoveWidgetCommand {
  action: 'move_widget'
  targetWidgetId: string
  payload: {
    layout?: Partial<LayoutConfig>
    relativeToWidgetId?: string
    relation?: 'left_of' | 'right_of' | 'above' | 'below'
  }
}

export interface DeleteWidgetCommand {
  action: 'delete_widget'
  targetWidgetId: string
}

export type AiCommand = AddWidgetCommand | UpdateWidgetCommand | MoveWidgetCommand | DeleteWidgetCommand

export interface ParseCommandResult {
  command: AiCommand
  summary: string
  warnings?: string[]
  needsConfirmation: boolean
}
