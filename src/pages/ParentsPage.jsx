import { Col, Row } from 'react-bootstrap';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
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
import { useParentsQuery } from '../hooks/useAnalyticsQueries';

function ParentsPage() {
  const { data, isLoading, isError, error } = useParentsQuery();

  if (isLoading) return <LoadingState />;
  if (isError) return <ErrorState error={error} label="parent analytics" />;

  return (
    <div>
      <FiltersBar periods={['7D', '30D', '90D']} />
      <KpiGrid items={data.kpis} />

      <Row className="g-3 mb-3">
        <Col md={6}>
          <ChartCard title="Login Frequency">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.loginFrequency}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="logins" fill="#0d6efd" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
        <Col md={6}>
          <ChartCard title="Engagement Trend">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.engagementTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="engagement" stroke="#198754" />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
      </Row>

      <DataTableCard
        title="Parent Table"
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'linkedStudents', label: 'Linked Students' },
          { key: 'checkins', label: 'Progress Check-ins' },
          { key: 'status', label: 'Status' },
        ]}
        rows={data.parentTable}
      />
    </div>
  );
}

export default ParentsPage;
