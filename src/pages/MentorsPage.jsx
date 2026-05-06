import { Col, Row } from 'react-bootstrap';
import {
  Bar,
  BarChart,
  CartesianGrid,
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
import DataTableCard from '../components/DataTableCard';
import FiltersBar from '../components/FiltersBar';
import KpiGrid from '../components/KpiGrid';
import { ErrorState, LoadingState } from '../components/QueryState';
import { useMentorsQuery } from '../hooks/useAnalyticsQueries';

function MentorsPage() {
  const { data, isLoading, isError, error } = useMentorsQuery();

  if (isLoading) return <LoadingState />;
  if (isError) return <ErrorState error={error} label="mentor analytics" />;

  return (
    <div>
      <FiltersBar periods={['7D', '30D', '90D']} />
      <KpiGrid items={data.kpis} />

      <Row className="g-3 mb-3">
        <Col lg={8}>
          <ChartCard title="Mentor Activity Trend">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.mentorActivityTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="sessions" stroke="#0d6efd" />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
        <Col lg={4}>
          <ChartCard title="Gender Distribution">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data.genderDistribution} dataKey="value" nameKey="name" label outerRadius={95} />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
      </Row>

      <Row className="g-3 mb-3">
        <Col md={6}>
          <ChartCard title="Students per Mentor">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.studentsPerMentor}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mentor" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="students" fill="#20c997" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
        <Col md={6}>
          <ChartCard title="Login Rate (7 / 30 / 90 days)">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.loginRate}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="period" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="rate" fill="#6f42c1" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
      </Row>

      <DataTableCard
        title="Mentor Table"
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'students', label: 'Students' },
          { key: 'sessions', label: 'Sessions' },
          { key: 'avgTime', label: 'Avg Time Spent' },
        ]}
        rows={data.mentorTable}
      />
    </div>
  );
}

export default MentorsPage;
