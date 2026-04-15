'use client'

import { Alert, Button, Card, Space } from 'antd'

import type { ParseCommandResult } from '@/modules/ai/types'

interface CommandPreviewProps {
  result: ParseCommandResult | null
  applying: boolean
  onApply: () => void
  onCancel: () => void
}

export default function CommandPreview({ result, applying, onApply, onCancel }: CommandPreviewProps) {
  if (!result) {
    return null
  }

  return (
    <Card size="small" title="AI 操作预览" style={{ marginBottom: 16 }}>
      <Space direction="vertical" size={12} style={{ width: '100%' }}>
        <div>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>摘要</div>
          <div style={{ color: '#475569' }}>{result.summary}</div>
        </div>

        <pre
          style={{
            margin: 0,
            padding: 12,
            borderRadius: 12,
            background: '#0f172a',
            color: '#e2e8f0',
            overflow: 'auto',
            fontSize: 12,
          }}
        >
          {JSON.stringify(result.command, null, 2)}
        </pre>

        {result.warnings?.map((warning) => (
          <Alert key={warning} type="warning" showIcon message={warning} />
        ))}

        <Space>
          <Button type="primary" loading={applying} onClick={onApply}>
            确认执行
          </Button>
          <Button onClick={onCancel}>取消</Button>
        </Space>
      </Space>
    </Card>
  )
}
