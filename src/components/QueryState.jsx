import { Alert, Card, Col, Placeholder, Row, Spinner } from 'react-bootstrap';

export function LoadingState() {
  return (
    <div className="py-2">
      <div className="text-center mb-3">
        <Spinner animation="border" role="status" />
      </div>
      <Row className="g-3">
        {[1, 2, 3].map((item) => (
          <Col md={4} key={item}>
            <Card className="panel-card">
              <Card.Body>
                <Placeholder as="div" animation="glow">
                  <Placeholder xs={5} />
                </Placeholder>
                <Placeholder as="div" animation="glow" className="mt-2">
                  <Placeholder xs={8} size="lg" />
                </Placeholder>
                <Placeholder as="div" animation="glow" className="mt-2">
                  <Placeholder xs={4} />
                </Placeholder>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export function ErrorState({ error, label = 'data' }) {
  return (
    <Alert variant="danger">
      Unable to load {label}.
      <div className="small mt-2">{error?.message || 'Unknown error'}</div>
    </Alert>
  );
}
