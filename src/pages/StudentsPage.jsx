import { Col, Row, Tab, Tabs } from 'react-bootstrap';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import ChartCard from '../components/ChartCard';
import FiltersBar from '../components/FiltersBar';
import KpiGrid from '../components/KpiGrid';
import { ErrorState, LoadingState } from '../components/QueryState';
import { useStudentsQuery } from '../hooks/useAnalyticsQueries';

function StudentsPage() {
  const { data, isLoading, isError, error } = useStudentsQuery();

  if (isLoading) return <LoadingState />;
  if (isError) return <ErrorState error={error} label="students analytics" />;

  return (
    <div>
      <FiltersBar periods={['7D', '30D', '90D']} />
      <KpiGrid items={data.kpis} />

      <Tabs defaultActiveKey="overview" className="mb-3 app-tabs">
        <Tab eventKey="overview" title="Overview">
          <Row className="g-3">
            <Col md={6}>
              <ChartCard title="Enrollment Trend">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.overviewTab.enrollmentTrend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="students" stroke="#0d6efd" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartCard>
            </Col>
            <Col md={6}>
              <ChartCard title="Students per Program">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.overviewTab.studentsPerProgram}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="program" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="students" fill="#20c997" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </Col>
          </Row>
        </Tab>

        <Tab eventKey="engagement" title="Engagement">
          <Row className="g-3">
            <Col md={4}>
              <ChartCard title="Active Students">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.engagementTab.activeStudents}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="active" stroke="#6610f2" />
                  </LineChart>
                </ResponsiveContainer>
              </ChartCard>
            </Col>
            <Col md={4}>
              <ChartCard title="Session Duration">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.engagementTab.sessionDuration}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="module" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="minutes" fill="#fd7e14" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </Col>
            <Col md={4}>
              <ChartCard title="Lesson Views">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.engagementTab.lessonViews}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="lesson" hide />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="views" fill="#198754" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </Col>
          </Row>
        </Tab>

        <Tab eventKey="performance" title="Performance">
          <Row className="g-3">
            <Col md={4}>
              <ChartCard title="Pass Rate">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.performanceTab.passRate}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="rate" stroke="#198754" />
                  </LineChart>
                </ResponsiveContainer>
              </ChartCard>
            </Col>
            <Col md={4}>
              <ChartCard title="Retry Rate">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.performanceTab.retryRate}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="rate" stroke="#dc3545" />
                  </LineChart>
                </ResponsiveContainer>
              </ChartCard>
            </Col>
            <Col md={4}>
              <ChartCard title="Score Distribution">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.performanceTab.scoreDistribution}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="range" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="students" fill="#0dcaf0" />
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

export default StudentsPage;
