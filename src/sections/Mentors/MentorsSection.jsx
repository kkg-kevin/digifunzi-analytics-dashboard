import KpiCard from '../../components/ui/KpiCard'
import SectionContainer from '../../components/ui/SectionContainer'
import ChartContainer from '../../components/ui/ChartContainer'
import LoadingSkeleton from '../../components/ui/LoadingSkeleton'
import ErrorState from '../../components/ui/ErrorState'
import AnalyticsTable from '../../components/tables/AnalyticsTable'
import LineTrendChart from '../../components/charts/LineTrendChart'
import BarMetricChart from '../../components/charts/BarMetricChart'
import PieMetricChart from '../../components/charts/PieMetricChart'
import { useAnalyticsModule } from '../../services/queries'

const columns = [
  { key: 'name', label: 'Mentor' },
  { key: 'center', label: 'Center' },
  { key: 'students', label: 'Students' },
  { key: 'response', label: 'Response' },
  { key: 'turnaround', label: 'Turnaround' },
]

function MentorsSection() {
  const { data, isLoading, isError } = useAnalyticsModule('mentors')

  if (isLoading) return <LoadingSkeleton />
  if (isError) return <ErrorState />

  return (
    <SectionContainer id="mentors">
      <div className="kpi-grid mb-4">
        {data.kpis.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>
      <div className="row g-3">
        <div className="col-xl-4">
          <ChartContainer title="Mentor activity trends" subtitle="Login rate by month">
            <LineTrendChart data={data.activity} />
          </ChartContainer>
        </div>
        <div className="col-xl-4">
          <ChartContainer title="Mentor workload chart" subtitle="Students per mentor by center">
            <BarMetricChart data={data.workload} fill="#0f9f6e" />
          </ChartContainer>
        </div>
        <div className="col-xl-4">
          <ChartContainer title="Gender distribution" subtitle="Mentor profile mix">
            <PieMetricChart data={data.gender} />
          </ChartContainer>
        </div>
        <div className="col-12">
          <h3 className="h6 mb-3">Mentor comparison table</h3>
          <AnalyticsTable columns={columns} rows={data.table} />
        </div>
      </div>
    </SectionContainer>
  )
}

export default MentorsSection
