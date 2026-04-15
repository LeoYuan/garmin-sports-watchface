import DashboardEditor from '@/components/dashboard/DashboardEditor'

export default async function DashboardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <DashboardEditor dashboardId={id} />
}
