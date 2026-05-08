import { useMemo, useState } from 'react'
import KpiCard from '../../components/ui/KpiCard'
import SectionContainer from '../../components/ui/SectionContainer'
import ChartContainer from '../../components/ui/ChartContainer'
import LoadingSkeleton from '../../components/ui/LoadingSkeleton'
import ErrorState from '../../components/ui/ErrorState'
import AnalyticsTable from '../../components/tables/AnalyticsTable'
import BarMetricChart from '../../components/charts/BarMetricChart'
import { useAnalyticsModule } from '../../services/queries'

const centerColumns = [
  { key: 'name', label: 'Center' },
  { key: 'students', label: 'Students' },
  { key: 'mentors', label: 'Mentors' },
  { key: 'teachers', label: 'Teachers' },
  { key: 'qaVisits', label: 'QA Visits' },
  { key: 'score', label: 'Score' },
]

const splitList = (value) => value.split(',').map((item) => item.trim()).filter(Boolean)

const extractPercentages = (value) =>
  Array.from(value.matchAll(/(\d+)%/g), (match) => Number(match[1]))

const extractHours = (value) => value.match(/(\d+)h/)?.[1]

const extractSessions = (value) => value.match(/(\d+(?:\.\d+)?) sessions/)?.[1]

const getScoreTone = (score) => {
  if (score >= 88) return 'strong'
  if (score >= 80) return 'steady'
  return 'watch'
}

function CentersSection() {
  const { data, isLoading, isError } = useAnalyticsModule('centers')
  const [selectedCenterId, setSelectedCenterId] = useState('nairobi')

  const selectedCenter = useMemo(
    () => data?.centers.find((center) => center.id === selectedCenterId),
    [data, selectedCenterId],
  )

  const selectedCenterSummary = useMemo(() => {
    if (!selectedCenter) return null

    const scoreNumber = Number.parseInt(selectedCenter.score, 10)
    const studentRates = extractPercentages(selectedCenter.studentAnalytics)
    const mentorRates = extractPercentages(selectedCenter.mentorAnalytics)
    const teacherRates = extractPercentages(selectedCenter.teacherAnalytics)
    const qaRates = extractPercentages(selectedCenter.qaAnalytics)
    const gradingHours = extractHours(selectedCenter.mentorAnalytics)
    const responseHours = extractHours(selectedCenter.qaAnalytics)
    const sessions = extractSessions(selectedCenter.teacherAnalytics)

    return {
      branches: splitList(selectedCenter.branches),
      streams: splitList(selectedCenter.streams),
      scoreNumber,
      scoreTone: getScoreTone(scoreNumber),
      stats: [
        { label: 'Students', value: selectedCenter.students.toLocaleString() },
        { label: 'Mentors', value: selectedCenter.mentors.toLocaleString() },
        { label: 'Teachers', value: selectedCenter.teachers.toLocaleString() },
        { label: 'QA visits', value: selectedCenter.qaVisits.toLocaleString() },
      ],
      metrics: [
        {
          code: 'ST',
          label: 'Student progress',
          headline: `${studentRates[0]}% active`,
          detail: selectedCenter.studentAnalytics,
          tone: 'success',
          bars: [
            { label: 'Active learners', value: studentRates[0] },
            { label: 'Completion', value: studentRates[1] },
          ],
        },
        {
          code: 'MT',
          label: 'Mentor support',
          headline: `${mentorRates[0]}% response`,
          detail: `${gradingHours}h grading turnaround`,
          tone: 'brand',
          bars: [{ label: 'Response rate', value: mentorRates[0] }],
        },
        {
          code: 'TC',
          label: 'Teacher coverage',
          headline: `${teacherRates[0]}% attendance`,
          detail: `${sessions} sessions per week`,
          tone: 'warning',
          bars: [{ label: 'Attendance', value: teacherRates[0] }],
        },
        {
          code: 'QA',
          label: 'QA operations',
          headline: `${qaRates[0]}% resolution`,
          detail: `${responseHours}h avg response, ${selectedCenter.qaVisits} visits`,
          tone: 'danger',
          bars: [{ label: 'Resolution', value: qaRates[0] }],
        },
      ],
    }
  }, [selectedCenter])

  if (isLoading) return <LoadingSkeleton />
  if (isError) return <ErrorState />

  return (
    <>
      <SectionContainer id="centers">
        <div className="kpi-grid mb-4">
          {data.kpis.map((kpi) => (
            <KpiCard key={kpi.label} {...kpi} />
          ))}
        </div>
        <div className="row g-3">
          <div className="col-xl-7">
            <ChartContainer title="Center ranking chart" subtitle="Performance score by center">
              <BarMetricChart data={data.ranking} fill="#2563eb" />
            </ChartContainer>
          </div>
          <div className="col-xl-5">
            <h3 className="h6 mb-3">Centers comparison table</h3>
            <AnalyticsTable columns={centerColumns} rows={data.centers} />
          </div>
        </div>
      </SectionContainer>

      <SectionContainer
        id="center-details"
        actions={
          <select
            className="form-select center-select"
            value={selectedCenterId}
            onChange={(event) => setSelectedCenterId(event.target.value)}
            aria-label="Select center"
          >
            {data.centers.map((center) => (
              <option key={center.id} value={center.id}>
                {center.name}
              </option>
            ))}
          </select>
        }
      >
        {selectedCenter && selectedCenterSummary && (
          <div className="center-profile">
            <div className="center-profile-hero">
              <div className="center-profile-main">
                <div className="center-avatar">{selectedCenter.name.slice(0, 2).toUpperCase()}</div>
                <div>
                  <span className={`center-score-badge ${selectedCenterSummary.scoreTone}`}>
                    {selectedCenter.score} performance score
                  </span>
                  <h3 className="h4 mb-2 mt-2">{selectedCenter.name}</h3>
                  <p className="text-muted-analytics mb-0">{selectedCenter.schedule}</p>
                </div>
              </div>

              <div
                className="center-score-ring"
                style={{ '--score': `${selectedCenterSummary.scoreNumber}%` }}
              >
                <strong>{selectedCenter.score}</strong>
                <span>Score</span>
              </div>
            </div>

            <div className="center-stat-grid">
              {selectedCenterSummary.stats.map((stat) => (
                <div className="center-stat" key={stat.label}>
                  <span>{stat.label}</span>
                  <strong>{stat.value}</strong>
                </div>
              ))}
            </div>

            <div className="center-chip-grid">
              <div>
                <p className="small text-muted-analytics fw-semibold mb-2">Branches</p>
                <div className="center-chip-row">
                  {selectedCenterSummary.branches.map((branch) => (
                    <span className="center-chip" key={branch}>
                      {branch}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="small text-muted-analytics fw-semibold mb-2">Streams</p>
                <div className="center-chip-row">
                  {selectedCenterSummary.streams.map((stream) => (
                    <span className="center-chip" key={stream}>
                      {stream}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="center-metric-grid">
              {selectedCenterSummary.metrics.map((metric) => (
                <article className={`center-metric center-metric-${metric.tone}`} key={metric.label}>
                  <div className="d-flex align-items-start gap-3 mb-3">
                    <span className="center-metric-code">{metric.code}</span>
                    <div>
                      <p className="small text-muted-analytics fw-semibold mb-1">{metric.label}</p>
                      <h4 className="h6 mb-0">{metric.headline}</h4>
                    </div>
                  </div>
                  <p className="center-metric-detail">{metric.detail}</p>
                  <div className="d-grid gap-2">
                    {metric.bars.map((bar) => (
                      <div key={bar.label}>
                        <div className="d-flex justify-content-between gap-3 small fw-semibold mb-1">
                          <span>{bar.label}</span>
                          <span>{bar.value}%</span>
                        </div>
                        <div className="center-progress" aria-hidden="true">
                          <span style={{ width: `${bar.value}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </SectionContainer>
    </>
  )
}

export default CentersSection
