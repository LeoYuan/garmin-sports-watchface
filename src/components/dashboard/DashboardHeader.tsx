'use client'

import { Button, Input, Tag } from 'antd'

interface DashboardHeaderProps {
  title: string
  hasUnsavedChanges: boolean
  onSave: () => void
  onUndo: () => void
}

export default function DashboardHeader({ title, hasUnsavedChanges, onSave, onUndo }: DashboardHeaderProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        padding: '16px 20px',
        borderBottom: '1px solid #e2e8f0',
        background: '#fff',
      }}
    >
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ fontSize: 20, fontWeight: 700 }}>{title}</div>
          <Tag color={hasUnsavedChanges ? 'orange' : 'green'}>{hasUnsavedChanges ? '未保存' : '已保存'}</Tag>
        </div>
        <div style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>Mocked AI dashboard editor MVP</div>
      </div>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', minWidth: 420 }}>
        <Input placeholder="搜索组件或字段（预留）" />
        <Button onClick={onUndo}>撤销</Button>
        <Button onClick={onSave}>保存</Button>
        <Button type="primary">发布</Button>
      </div>
    </div>
  )
}
