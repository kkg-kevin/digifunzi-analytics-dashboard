import { useMemo } from 'react';
import {
  Alert,
  Button,
  ButtonGroup,
  Card,
  Col,
  Row,
  Spinner,
} from 'react-bootstrap';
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
import {
  useEnrollmentTrendQuery,
  useOverviewQuery,
} from '../hooks/useAnalyticsQueries';
import { useUiStore } from '../store/uiStore';

const periodMap = {
  '6M': 6,
  '12M': 12,
  ALL: Number.POSITIVE_INFINITY,
};

function DashboardPage() {
  const { data: overview, isLoading, isError, error } = useOverviewQuery();
  const {
    data: enrollmentTrend,
    isLoading: trendLoading,
    isError: trendError,
    error: trendFetchError,
  } = useEnrollmentTrendQuery();

  const period = useUiStore((state) => state.period);
  const chartType = useUiStore((state) => state.chartType);
  const setPeriod = useUiStore((state) => state.setPeriod);
  const toggleChartType = useUiStore((state) => state.toggleChartType);

  const filteredTrend = useMemo(() => {
    if (!enrollmentTrend?.months?.length) {
      return [];
    }

    const limit = periodMap[period];
    return Number.isFinite(limit)
      ? enrollmentTrend.months.slice(-limit)
      : enrollmentTrend.months;
  }, [enrollmentTrend, period]);

  if (isLoading || trendLoading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" role="status" />
      </div>
    );
  }

  if (isError || trendError) {
    return (
      <Alert variant="danger">
        Unable to load dashboard data.
        <div className="small mt-2">
          {(error || trendFetchError)?.message || 'Unknown error'}
        </div>
      </Alert>
    );
  }

  return (
    <div>
      <Row className="g-3 mb-4">
        {overview.metrics.map((item) => (
          <Col key={item.label} md={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Subtitle className="text-muted mb-2">
                  {item.label}
                </Card.Subtitle>
                <Card.Title className="display-6 mb-1">{item.value}</Card.Title>
                <Card.Text className="text-success fw-semibold">
                  {item.delta}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Card className="shadow-sm mb-4">
        <Card.Header className="d-flex justify-content-between align-items-center flex-wrap gap-2">
          <span className="fw-semibold">Monthly Enrollment Trend</span>
          <div className="d-flex gap-2 align-items-center">
            <ButtonGroup size="sm">
              {['6M', '12M', 'ALL'].map((value) => (
                <Button
                  key={value}
                  variant={period === value ? 'primary' : 'outline-primary'}
                  onClick={() => setPeriod(value)}
                >
                  {value}
                </Button>
              ))}
            </ButtonGroup>
            <Button size="sm" variant="outline-secondary" onClick={toggleChartType}>
              {chartType === 'line' ? 'Switch to Bar' : 'Switch to Line'}
            </Button>
          </div>
        </Card.Header>
        <Card.Body style={{ height: 320 }}>
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'line' ? (
              <LineChart data={filteredTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="enrolled"
                  stroke="#0d6efd"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            ) : (
              <BarChart data={filteredTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="enrolled" fill="#0d6efd" radius={[4, 4, 0, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </Card.Body>
      </Card>

      <Card className="shadow-sm">
        <Card.Header className="fw-semibold">Course Completion</Card.Header>
        <Card.Body style={{ height: 320 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={overview.courseCompletion}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="course" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="completed" fill="#198754" />
              <Bar dataKey="target" fill="#adb5bd" />
            </BarChart>
          </ResponsiveContainer>
        </Card.Body>
      </Card>
    </div>
  );
}

export default DashboardPage;
