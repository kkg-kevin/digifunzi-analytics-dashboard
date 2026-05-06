import { Col, Row, Table } from 'react-bootstrap';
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
import { useEngagementQuery } from '../hooks/useAnalyticsQueries';

const days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

function EngagementPage() {
  const { data, isLoading, isError, error } = useEngagementQuery();

  if (isLoading) return <LoadingState />;
  if (isError) return <ErrorState error={error} label="engagement analytics" />;

  return (
    <div>
      <FiltersBar periods={['7D', '30D', '90D']} />
      <KpiGrid items={data.kpis} />

      <Row className="g-3 mb-3">
        <Col md={6}>
          <ChartCard title="DAU / WAU Trend">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.dauWauTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="dau" stroke="#0d6efd" />
                <Line type="monotone" dataKey="wau" stroke="#20c997" />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
        <Col md={6}>
          <ChartCard title="Role Comparison (Login Rate)">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.roleComparison}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="role" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="loginRate" fill="#6f42c1" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
      </Row>

      <Row className="g-3 mb-3">
        <Col md={6}>
          <ChartCard title="Session Duration by Role">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.sessionDuration}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="role" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="minutes" fill="#fd7e14" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
        <Col md={6}>
          <ChartCard title="Peak Usage Times (Heatmap)">
            <Table responsive size="sm" className="mb-0 heatmap-table">
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Mon</th>
                  <th>Tue</th>
                  <th>Wed</th>
                  <th>Thu</th>
                  <th>Fri</th>
                  <th>Sat</th>
                  <th>Sun</th>
                </tr>
              </thead>
              <tbody>
                {data.heatmap.map((row) => (
                  <tr key={row.time}>
                    <td>{row.time}</td>
                    {days.map((day) => (
                      <td key={day}>
                        <div
                          className="heat-cell"
                          style={{ opacity: Math.max(0.2, row[day] / 45) }}
                        >
                          {row[day]}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </Table>
          </ChartCard>
        </Col>
      </Row>
    </div>
  );
}

export default EngagementPage;
