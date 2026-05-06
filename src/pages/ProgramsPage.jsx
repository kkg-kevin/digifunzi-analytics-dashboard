import { Col, Row, Tab, Tabs } from 'react-bootstrap';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Funnel,
  FunnelChart,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import ChartCard from '../components/ChartCard';
import FiltersBar from '../components/FiltersBar';
import KpiGrid from '../components/KpiGrid';
import { ErrorState, LoadingState } from '../components/QueryState';
import { useProgramsQuery } from '../hooks/useAnalyticsQueries';

function ProgramsPage() {
  const { data, isLoading, isError, error } = useProgramsQuery();

  if (isLoading) return <LoadingState />;
  if (isError) return <ErrorState error={error} label="program analytics" />;

  return (
    <div>
      <FiltersBar periods={['30D', '90D', '180D']} />
      <KpiGrid items={data.kpis} />

      <Tabs defaultActiveKey="performance" className="mb-3 app-tabs">
        <Tab eventKey="performance" title="Performance">
          <Row className="g-3">
            <Col md={6}>
              <ChartCard title="Enrollment per Program">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.performanceTab.enrollmentPerProgram}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="program" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="enrollments" fill="#0d6efd" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </Col>
            <Col md={6}>
              <ChartCard title="Completion vs Drop-off">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.performanceTab.completionVsDropoff}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="program" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="completion" fill="#198754" />
                    <Bar dataKey="dropoff" fill="#dc3545" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </Col>
            <Col md={12}>
              <ChartCard title="Enrollment Funnel">
                <ResponsiveContainer width="100%" height="100%">
                  <FunnelChart>
                    <Tooltip />
                    <Funnel dataKey="value" data={data.performanceTab.funnel} isAnimationActive />
                  </FunnelChart>
                </ResponsiveContainer>
              </ChartCard>
            </Col>
          </Row>
        </Tab>

        <Tab eventKey="content" title="Content">
          <Row className="g-3">
            <Col md={4}>
              <ChartCard title="Lesson Views">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.contentTab.lessonViews}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="lesson" hide />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="views" fill="#20c997" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </Col>
            <Col md={4}>
              <ChartCard title="High Drop-off Lessons">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.contentTab.dropoffLessons}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="lesson" hide />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="dropoff" fill="#fd7e14" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </Col>
            <Col md={4}>
              <ChartCard title="Difficult Assignments">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.contentTab.assignmentDifficulty}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="assignment" hide />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="retryRate" fill="#6f42c1" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </Col>
          </Row>
        </Tab>
      </Tabs>
    </div>
  );
}

export default ProgramsPage;
