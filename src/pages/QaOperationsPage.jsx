import { Col, Row } from 'react-bootstrap';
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
import DataTableCard from '../components/DataTableCard';
import KpiGrid from '../components/KpiGrid';
import { ErrorState, LoadingState } from '../components/QueryState';
import { useQaOperationsQuery } from '../hooks/useAnalyticsQueries';

function QaOperationsPage() {
  const { data, isLoading, isError, error } = useQaOperationsQuery();

  if (isLoading) return <LoadingState />;
  if (isError) return <ErrorState error={error} label="support query analytics" />;

  return (
    <div>
      <KpiGrid items={data.kpis} />

      <Row className="g-3 mb-3">
        <Col md={6}>
          <ChartCard title="Query Trend">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.queryTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="submitted" stroke="#dc3545" />
                <Line type="monotone" dataKey="answered" stroke="#198754" />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
        <Col md={6}>
          <ChartCard title="Response Time by Category">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.responseTimeByCategory}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="days" fill="#0d6efd" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
      </Row>

      <Row className="g-3 mb-3">
        <Col md={12}>
          <ChartCard title="Queries by Category">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.queriesByCategory}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="queries" fill="#fd7e14" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
      </Row>

      <DataTableCard
        title="Recent Support Queries"
        columns={[
          { key: 'query', label: 'Query' },
          { key: 'category', label: 'Category' },
          { key: 'owner', label: 'Owner' },
          { key: 'status', label: 'Status' },
        ]}
        rows={data.queryTable}
      />
    </div>
  );
}

export default QaOperationsPage;
