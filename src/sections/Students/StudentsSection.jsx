import KpiCard from '../../components/ui/KpiCard'
import SectionContainer from '../../components/ui/SectionContainer'
import ChartContainer from '../../components/ui/ChartContainer'
import LoadingSkeleton from '../../components/ui/LoadingSkeleton'
import ErrorState from '../../components/ui/ErrorState'
import LineTrendChart from '../../components/charts/LineTrendChart'
import BarMetricChart from '../../components/charts/BarMetricChart'
import PieMetricChart from '../../components/charts/PieMetricChart'
import { useAnalyticsModule } from '../../services/queries'

function StudentsSection() {
  const { data, isLoading, isError } = useAnalyticsModule('students')

  if (isLoading) return <LoadingSkeleton />
  if (isError) return <ErrorState />

  return (
    <SectionContainer id="students">
      <div className="kpi-grid mb-4">
        {data.kpis.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>
      <div className="row g-3">
        <div className="col-xl-6">
          <ChartContainer title="Enrollment trend chart" subtitle="Total enrolled students">
            <LineTrendChart data={data.enrollment} stroke="#0f9f6e" />
          </ChartContainer>
        </div>
        <div className="col-xl-6">
          <ChartContainer title="Assignment analytics charts" subtitle="Completion, retry, late, and missing work">
            <BarMetricChart data={data.assignment} fill="#d98a13" />
          </ChartContainer>
        </div>
        <div className="col-xl-4">
          <ChartContainer title="Gender distribution" subtitle="Student profile mix">
            <PieMetricChart data={data.gender} />
          </ChartContainer>
        </div>
        <div className="col-xl-4">
          <ChartContainer title="Performance distribution chart" subtitle="Performance bands">
            <BarMetricChart data={data.performance} fill="#7c3aed" />
          </ChartContainer>
        </div>
        <div className="col-xl-4">
          <div className="chart-container p-3 h-100">
            <h3 className="h6 mb-1">Engagement heatmap</h3>
            <p className="small text-muted-analytics mb-3">Lesson view rate by weekday</p>
            <div className="row g-2">
              {data.heatmap.map((cell) => (
                <div className="col-4" key={cell.day}>
                  <div
                    className="heat-cell"
                    style={{ backgroundColor: `rgba(37, 99, 235, ${cell.value / 125})` }}
                  >
                    {cell.day} {cell.value}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}

export default StudentsSection
