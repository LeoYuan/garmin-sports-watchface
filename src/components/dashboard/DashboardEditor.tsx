'use client'

import { useEffect, useMemo, useState } from 'react'

import { Alert, Spin } from 'antd'

import AiCommandBar from '@/components/dashboard/AiCommandBar'
import CommandPreview from '@/components/dashboard/CommandPreview'
import DashboardCanvas from '@/components/dashboard/DashboardCanvas'
import DashboardHeader from '@/components/dashboard/DashboardHeader'
import DatasetPanel from '@/components/dashboard/DatasetPanel'
import PropertiesPanel from '@/components/dashboard/PropertiesPanel'
import { applyCommandToDashboard } from '@/modules/ai/apply-command'
import { parseAiCommand } from '@/modules/ai/service'
import type { ParseCommandResult } from '@/modules/ai/types'
import { createMockDashboard } from '@/modules/dashboard/mock'
import { useDashboardStore } from '@/modules/dashboard/store'
import type { WidgetSchema, WidgetType } from '@/modules/dashboard/types'
import { fetchDatasets } from '@/modules/dataset/service'
import type { DatasetMeta } from '@/modules/dataset/types'

interface DashboardEditorProps {
  dashboardId: string
}

export default function DashboardEditor({ dashboardId }: DashboardEditorProps) {
  const {
    dashboard,
    selectedWidgetId,
    savedAt,
    setDashboard,
    setSelectedWidgetId,
    addWidget,
    updateWidget,
    updateWidgetLayout,
    deleteWidget,
    save,
    undo,
  } = useDashboardStore()

  const [datasets, setDatasets] = useState<DatasetMeta[]>([])
  const [loading, setLoading] = useState(true)
  const [prompt, setPrompt] = useState('')
  const [parsedResult, setParsedResult] = useState<ParseCommandResult | null>(null)
  const [isParsing, setIsParsing] = useState(false)
  const [isApplying, setIsApplying] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setDashboard(createMockDashboard(dashboardId))
    fetchDatasets()
      .then(setDatasets)
      .catch(() => setError('加载数据集失败'))
      .finally(() => setLoading(false))
  }, [dashboardId, setDashboard])

  const selectedWidget = useMemo(
    () => dashboard?.widgets.find((widget) => widget.id === selectedWidgetId) ?? null,
    [dashboard, selectedWidgetId],
  )

  const selectedDataset = useMemo(
    () => datasets.find((item) => item.id === selectedWidget?.datasetId),
    [datasets, selectedWidget?.datasetId],
  )

  const handleAddWidget = (type: WidgetType) => {
    addWidget(type)
  }

  const handleWidgetPatch = (patch: Partial<WidgetSchema>) => {
    if (!selectedWidgetId) return
    updateWidget(selectedWidgetId, patch)
  }

  const handleParse = async () => {
    if (!dashboard || !prompt.trim()) return
    setIsParsing(true)
    setError(null)

    try {
      const result = await parseAiCommand(prompt, dashboard, selectedWidgetId)
      setParsedResult(result)
    } catch {
      setError('解析指令失败')
    } finally {
      setIsParsing(false)
    }
  }

  const handleApply = async () => {
    if (!dashboard || !parsedResult) return
    if (!parsedResult.needsConfirmation && parsedResult.command.action !== 'delete_widget') {
      const payload = 'payload' in parsedResult.command ? parsedResult.command.payload : {}
      if (Object.keys(payload ?? {}).length === 0) {
        return
      }
    }

    setIsApplying(true)

    try {
      const result = applyCommandToDashboard(dashboard, parsedResult.command)
      setDashboard(result.dashboard)
      setSelectedWidgetId(result.selectedWidgetId)
      setParsedResult(null)
      setPrompt('')
    } finally {
      setIsApplying(false)
    }
  }

  if (loading || !dashboard) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Spin size="large" />
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <DashboardHeader
        title={dashboard.title}
        hasUnsavedChanges={!savedAt}
        onSave={save}
        onUndo={undo}
      />
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '280px 1fr 320px', gap: 16, padding: 16 }}>
        <div>
          <DatasetPanel datasets={datasets} onAddWidget={handleAddWidget} />
        </div>

        <div style={{ minWidth: 0 }}>
          {error ? <Alert style={{ marginBottom: 16 }} type="error" showIcon message={error} /> : null}
          <CommandPreview
            result={parsedResult}
            applying={isApplying}
            onApply={handleApply}
            onCancel={() => setParsedResult(null)}
          />
          <DashboardCanvas
            widgets={dashboard.widgets}
            selectedWidgetId={selectedWidgetId}
            onSelectWidget={setSelectedWidgetId}
            onDeleteWidget={deleteWidget}
            onLayoutChange={updateWidgetLayout}
          />
        </div>

        <div>
          <PropertiesPanel widget={selectedWidget} dataset={selectedDataset} onChange={handleWidgetPatch} />
        </div>
      </div>
      <AiCommandBar prompt={prompt} loading={isParsing} onPromptChange={setPrompt} onParse={handleParse} />
    </div>
  )
}
