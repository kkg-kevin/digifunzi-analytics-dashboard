import KpiCard from '../../components/ui/KpiCard'
import SectionContainer from '../../components/ui/SectionContainer'
import ChartContainer from '../../components/ui/ChartContainer'
import LoadingSkeleton from '../../components/ui/LoadingSkeleton'
import ErrorState from '../../components/ui/ErrorState'
import LineTrendChart from '../../components/charts/LineTrendChart'
import PieMetricChart from '../../components/charts/PieMetricChart'
import BarMetricChart from '../../components/charts/BarMetricChart'
import { useAnalyticsModule } from '../../services/queries'

function UsersSection() {
  const { data, isLoading, isError } = useAnalyticsModule('users')

  if (isLoading) return <LoadingSkeleton />
  if (isError) return <ErrorState />

  return (
    <SectionContainer id="users" title={data.title} subtitle={data.subtitle}>
      <div className="kpi-grid mb-4">
        {data.kpis.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>
      <div className="row g-3">
        <div className="col-xl-6">
          <ChartContainer title="User growth line chart" subtitle="Cumulative users by month">
            <LineTrendChart data={data.growth} />
          </ChartContainer>
        </div>
        <div className="col-xl-3">
          <ChartContainer title="User role pie chart" subtitle="Active users by role">
            <PieMetricChart data={data.roles} />
          </ChartContainer>
        </div>
        <div className="col-xl-3">
          <ChartContainer title="Monthly activity trend" subtitle="Active rate percentage">
            <BarMetricChart data={data.activity} xKey="month" fill="#7c3aed" />
          </ChartContainer>
        </div>
      </div>
    </SectionContainer>
  )
}

export default UsersSection
