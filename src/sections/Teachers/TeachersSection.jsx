import KpiCard from '../../components/ui/KpiCard'
import SectionContainer from '../../components/ui/SectionContainer'
import ChartContainer from '../../components/ui/ChartContainer'
import LoadingSkeleton from '../../components/ui/LoadingSkeleton'
import ErrorState from '../../components/ui/ErrorState'
import LineTrendChart from '../../components/charts/LineTrendChart'
import BarMetricChart from '../../components/charts/BarMetricChart'
import PieMetricChart from '../../components/charts/PieMetricChart'
import { useAnalyticsModule } from '../../services/queries'

function TeachersSection() {
  const { data, isLoading, isError } = useAnalyticsModule('teachers')

  if (isLoading) return <LoadingSkeleton />
  if (isError) return <ErrorState />

  return (
    <SectionContainer id="teachers">
      <div className="kpi-grid mb-4">
        {data.kpis.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>
      <div className="row g-3">
        <div className="col-xl-4">
          <ChartContainer title="Teacher activity trend" subtitle="Login rate by month">
            <LineTrendChart data={data.activity} stroke="#7c3aed" />
          </ChartContainer>
        </div>
        <div className="col-xl-4">
          <ChartContainer title="Teacher workload chart" subtitle="Classes, students, reviews, attendance">
            <BarMetricChart data={data.workload} fill="#2563eb" />
          </ChartContainer>
        </div>
        <div className="col-xl-4">
          <ChartContainer title="Engagement charts" subtitle="Teacher engagement bands">
            <PieMetricChart data={data.engagement} />
          </ChartContainer>
        </div>
      </div>
    </SectionContainer>
  )
}

export default TeachersSection
