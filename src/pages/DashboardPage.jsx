import { Card, Col, Row } from 'react-bootstrap';
import {
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import ChartCard from '../components/ChartCard';
import KpiGrid from '../components/KpiGrid';
import { ErrorState, LoadingState } from '../components/QueryState';
import { useOverviewQuery } from '../hooks/useAnalyticsQueries';

const pieColors = ['#0d6efd', '#20c997', '#ffc107'];

function DashboardPage() {
  const { data, isLoading, isError, error } = useOverviewQuery();

  if (isLoading) return <LoadingState />;
  if (isError) return <ErrorState error={error} label="overview dashboard" />;

  return (
    <div>
      <KpiGrid items={data.kpis} />

      <Row className="g-3 mb-4">
        <Col lg={8}>
          <ChartCard title="Growth Trends (Registrations, User Growth, Enrollment Growth)">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.growthTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="registrations" stroke="#0d6efd" strokeWidth={2} />
                <Line yAxisId="right" type="monotone" dataKey="userGrowth" stroke="#20c997" strokeWidth={2} />
                <Line yAxisId="right" type="monotone" dataKey="enrollmentGrowth" stroke="#fd7e14" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
        <Col lg={4}>
          <ChartCard title="User Distribution">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.userDistribution}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >
                  {data.userDistribution.map((item, index) => (
                    <Cell key={item.name} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
      </Row>

      <Row className="g-3 mb-4">
        <Col lg={4}>
          <ChartCard title="Gender Distribution">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.genderDistribution}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >
                  {data.genderDistribution.map((item, index) => (
                    <Cell key={item.name} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
        <Col lg={4}>
          <ChartCard title="Enrollment Trend">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.enrollmentAndOutcomes}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="enrollments" stroke="#6610f2" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
        <Col lg={4}>
          <ChartCard title="Completion vs Drop-off">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.enrollmentAndOutcomes}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="completionRate" stroke="#198754" strokeWidth={2} />
                <Line type="monotone" dataKey="dropoffRate" stroke="#dc3545" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
      </Row>

      <Card className="shadow-sm panel-card">
        <Card.Header className="panel-title">Quick Insights</Card.Header>
        <Card.Body>
          <ul className="mb-0">
            {data.insights.map((insight) => (
              <li key={insight}>{insight}</li>
            ))}
          </ul>
        </Card.Body>
      </Card>
    </div>
  );
}

export default DashboardPage;
