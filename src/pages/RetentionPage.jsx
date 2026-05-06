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
import { useRetentionQuery } from '../hooks/useAnalyticsQueries';

function RetentionPage() {
  const { data, isLoading, isError, error } = useRetentionQuery();

  if (isLoading) return <LoadingState />;
  if (isError) return <ErrorState error={error} label="retention analytics" />;

  return (
    <div>
      <FiltersBar periods={['Week 1', 'Month 1', 'Month 3']} />
      <KpiGrid items={data.kpis} />

      <DataTableCard
        title="Cohort Table"
        columns={[
          { key: 'cohort', label: 'Cohort' },
          { key: 'week1', label: 'Week 1' },
          { key: 'month1', label: 'Month 1' },
          { key: 'month3', label: 'Month 3' },
        ]}
        rows={data.cohortTable}
      />

      <Row className="g-3 mt-1">
        <Col md={6}>
          <ChartCard title="Retention Curve">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.retentionCurve}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="period" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="retention" stroke="#0d6efd" />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
        <Col md={6}>
          <ChartCard title="Drop-off Timeline">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.dropoffTimeline}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="period" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="dropoff" fill="#dc3545" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
      </Row>
    </div>
  );
}

export default RetentionPage;
