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
import FiltersBar from '../components/FiltersBar';
import KpiGrid from '../components/KpiGrid';
import { ErrorState, LoadingState } from '../components/QueryState';
import { useQaOperationsQuery } from '../hooks/useAnalyticsQueries';

function QaOperationsPage() {
  const { data, isLoading, isError, error } = useQaOperationsQuery();

  if (isLoading) return <LoadingState />;
  if (isError) return <ErrorState error={error} label="QA and operations analytics" />;

  return (
    <div>
      <FiltersBar periods={['7D', '30D', '90D']} />
      <KpiGrid items={data.kpis} />

      <Row className="g-3 mb-3">
        <Col md={6}>
          <ChartCard title="Issues Trend">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.issuesTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="reported" stroke="#dc3545" />
                <Line type="monotone" dataKey="resolved" stroke="#198754" />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
        <Col md={6}>
          <ChartCard title="Resolution Time by Program">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.resolutionTime}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="program" />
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
          <ChartCard title="Issues by Program">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.issuesByProgram}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="program" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="issues" fill="#fd7e14" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
      </Row>

      <DataTableCard
        title="QA Table"
        columns={[
          { key: 'issue', label: 'Issue' },
          { key: 'program', label: 'Program' },
          { key: 'mentor', label: 'Mentor' },
          { key: 'status', label: 'Status' },
        ]}
        rows={data.qaTable}
      />
    </div>
  );
}

export default QaOperationsPage;
