import { parsePromptToCommand } from '@/modules/ai/mock'
import type { ParseCommandResult } from '@/modules/ai/types'
import type { DashboardSchema } from '@/modules/dashboard/types'

export async function parseAiCommand(
  prompt: string,
  dashboard: DashboardSchema,
  selectedWidgetId?: string | null,
): Promise<ParseCommandResult> {
  await new Promise((resolve) => setTimeout(resolve, 180))
  return parsePromptToCommand(prompt, dashboard, selectedWidgetId)
}
