import { Col, Row, Tab, Tabs } from 'react-bootstrap';
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import ChartCard from '../components/ChartCard';
import DataTableCard from '../components/DataTableCard';
import KpiGrid from '../components/KpiGrid';
import { ErrorState, LoadingState } from '../components/QueryState';
import { useProgramsQuery } from '../hooks/useAnalyticsQueries';

function ProgramsPage() {
  const { data, isLoading, isError, error } = useProgramsQuery();

  if (isLoading) return <LoadingState />;
  if (isError) return <ErrorState error={error} label="course analytics" />;

  return (
    <div>
      <KpiGrid items={data.kpis} />

      <Tabs defaultActiveKey="performance" className="mb-3 app-tabs">
        <Tab eventKey="performance" title="Performance">
          <Row className="g-3">
            <Col md={6}>
              <ChartCard title="Enrollment per Course">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.performanceTab.enrollmentPerCourse}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="course" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="enrollments" fill="#0d6efd" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </Col>
            <Col md={6}>
              <ChartCard title="Course Outcomes">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.performanceTab.completionVsDropoff}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="course" />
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
              <ChartCard title="Enrollment Progress">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.performanceTab.enrollmentProgress} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis type="category" dataKey="stage" width={95} />
                    <Tooltip />
                    <Bar dataKey="value" fill="#0d6efd" radius={[0, 6, 6, 0]}>
                      <LabelList dataKey="rate" position="right" />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </Col>
            <Col md={12}>
              <DataTableCard
                title="Course Performance"
                columns={[
                  { key: 'course', label: 'Course' },
                  { key: 'enrollments', label: 'Enrollments' },
                  { key: 'completion', label: 'Completion' },
                  { key: 'dropoff', label: 'Drop-off' },
                  { key: 'lessonViews', label: 'Lesson Views' },
                  { key: 'retryRate', label: 'Retry Rate' },
                  { key: 'health', label: 'Health' },
                ]}
                rows={data.performanceTab.courseTable}
              />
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
              <ChartCard title="At-Risk Lessons">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.contentTab.atRiskLessons}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="lesson" hide />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="risk" fill="#fd7e14" />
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
