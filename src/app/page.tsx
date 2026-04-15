import Link from 'next/link'

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 640,
          background: '#fff',
          borderRadius: 16,
          padding: 32,
          boxShadow: '0 16px 48px rgba(15, 23, 42, 0.08)',
        }}
      >
        <h1 style={{ marginTop: 0 }}>Palette Dashboard Builder</h1>
        <p style={{ color: '#475569', lineHeight: 1.6 }}>
          前端优先的仪表盘编辑器 MVP，支持图表配置、拖拽布局和自然语言操作预览。
        </p>
        <Link
          href="/dashboards/dashboard-001"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '10px 18px',
            borderRadius: 10,
            background: '#1677ff',
            color: '#fff',
            fontWeight: 600,
          }}
        >
          打开仪表盘编辑器
        </Link>
      </div>
    </main>
  )
}
