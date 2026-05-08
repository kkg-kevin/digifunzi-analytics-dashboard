import KpiCard from '../../components/ui/KpiCard'
import SectionContainer from '../../components/ui/SectionContainer'
import ChartContainer from '../../components/ui/ChartContainer'
import LoadingSkeleton from '../../components/ui/LoadingSkeleton'
import ErrorState from '../../components/ui/ErrorState'
import LineTrendChart from '../../components/charts/LineTrendChart'
import BarMetricChart from '../../components/charts/BarMetricChart'
import PieMetricChart from '../../components/charts/PieMetricChart'
import { useAnalyticsModule } from '../../services/queries'

function ParentsSection() {
  const { data, isLoading, isError } = useAnalyticsModule('parents')

  if (isLoading) return <LoadingSkeleton />
  if (isError) return <ErrorState />

  return (
    <SectionContainer id="parents">
      <div className="kpi-grid mb-4">
        {data.kpis.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>
      <div className="row g-3">
        <div className="col-xl-4">
          <ChartContainer title="Parent activity trends" subtitle="Engagement rate by month">
            <LineTrendChart data={data.activity} stroke="#0f9f6e" />
          </ChartContainer>
        </div>
        <div className="col-xl-4">
          <ChartContainer title="Engagement charts" subtitle="Progress checks and interactions">
            <BarMetricChart data={data.engagement} fill="#d98a13" />
          </ChartContainer>
        </div>
        <div className="col-xl-4">
          <ChartContainer title="Gender distribution" subtitle="Parent account profile mix">
            <PieMetricChart data={data.gender} />
          </ChartContainer>
        </div>
      </div>
    </SectionContainer>
  )
}

export default ParentsSection
