'use client'

import { Button, Input } from 'antd'

interface AiCommandBarProps {
  prompt: string
  loading: boolean
  onPromptChange: (value: string) => void
  onParse: () => void
}

export default function AiCommandBar({ prompt, loading, onPromptChange, onParse }: AiCommandBarProps) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 12,
        padding: '16px 20px',
        borderTop: '1px solid #e2e8f0',
        background: '#fff',
      }}
    >
      <Input
        value={prompt}
        onChange={(event) => onPromptChange(event.target.value)}
        placeholder="例如：新增一个近30天销售额趋势图"
        onPressEnter={onParse}
      />
      <Button type="primary" loading={loading} onClick={onParse}>
        解析指令
      </Button>
    </div>
  )
}
