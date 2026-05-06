import { Alert, Button, Card, Col, Placeholder, Row, Spinner } from 'react-bootstrap';

export function LoadingState() {
  return (
    <div className="py-2">
      <Row className="g-3 mb-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
          <Col md={4} xl={3} key={item}>
            <Card className="h-100 shadow-sm kpi-card">
              <Card.Body>
                <Placeholder as="div" animation="glow">
                  <Placeholder xs={6} className="mb-2" />
                </Placeholder>
                <Placeholder as="div" animation="glow">
                  <Placeholder xs={8} size="lg" className="mb-2" />
                </Placeholder>
                <Placeholder as="div" animation="glow">
                  <Placeholder xs={4} />
                </Placeholder>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      <Row className="g-3">
        {[1, 2].map((item) => (
          <Col md={6} key={item}>
            <Card className="h-100 shadow-sm panel-card">
              <Card.Header className="panel-title">
                <Placeholder as="div" animation="glow">
                  <Placeholder xs={5} />
                </Placeholder>
              </Card.Header>
              <Card.Body style={{ height: 300 }}>
                <Placeholder as="div" animation="glow" className="h-100">
                  <Placeholder xs={12} className="h-100" />
                </Placeholder>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export function ErrorState({ error, label = 'data', onRetry }) {
  return (
    <Alert variant="danger" className="d-flex align-items-center justify-content-between">
      <div>
        <Alert.Heading className="h5 mb-2">Unable to load {label}</Alert.Heading>
        <div className="small mb-0">{error?.message || 'Unknown error occurred'}</div>
      </div>
      {onRetry && (
        <Button variant="outline-danger" size="sm" onClick={onRetry}>
          Retry
        </Button>
      )}
    </Alert>
  );
}
