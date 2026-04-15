export default function EmptyCanvas() {
  return (
    <div
      style={{
        minHeight: 320,
        border: '1px dashed #cbd5e1',
        borderRadius: 16,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#fff',
        color: '#64748b',
      }}
    >
      还没有图表，试试左侧添加组件，或输入“新增一个近30天销售额趋势图”。
    </div>
  )
}
