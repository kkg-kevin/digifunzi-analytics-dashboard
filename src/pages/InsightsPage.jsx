import { Badge, Card, Col, ListGroup, Row } from 'react-bootstrap';
import { ErrorState, LoadingState } from '../components/QueryState';
import { useInsightsQuery } from '../hooks/useAnalyticsQueries';

function InsightsPage() {
  const { data, isLoading, isError, error } = useInsightsQuery();

  if (isLoading) return <LoadingState />;
  if (isError) return <ErrorState error={error} label="insights and alerts" />;

  return (
    <div>
      <Row className="g-3">
        <Col md={4}>
          <Card className="shadow-sm h-100 panel-card">
            <Card.Header className="panel-title">Alerts List</Card.Header>
            <ListGroup variant="flush">
              {data.alerts.map((alert) => (
                <ListGroup.Item key={alert.id}>
                  <div className="d-flex justify-content-between mb-1">
                    <strong>{alert.message}</strong>
                    <Badge bg={alert.severity === 'High' ? 'danger' : 'warning'}>
                      {alert.severity}
                    </Badge>
                  </div>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-sm h-100 panel-card">
            <Card.Header className="panel-title">Trend Highlights</Card.Header>
            <ListGroup variant="flush">
              {data.trendHighlights.map((item) => (
                <ListGroup.Item key={item.metric} className="d-flex justify-content-between">
                  <span>{item.metric}</span>
                  <span className={item.direction === 'up' ? 'text-success' : 'text-danger'}>
                    {item.value}
                  </span>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-sm h-100 panel-card">
            <Card.Header className="panel-title">Recommendations</Card.Header>
            <Card.Body>
              <ul className="mb-0">
                {data.recommendations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default InsightsPage;
