import { Card, Col, Row } from 'react-bootstrap';

function KpiGrid({ items }) {
  return (
    <Row className="g-3 mb-4">
      {items.map((item) => (
        <Col key={item.label} md={4} xl={3}>
          <Card className="h-100 shadow-sm kpi-card">
            <Card.Body>
              <Card.Subtitle className="kpi-label mb-2">{item.label}</Card.Subtitle>
              <Card.Title className="h3 mb-1 kpi-value">{item.value}</Card.Title>
              {item.delta ? (
                <Card.Text
                  className={`small fw-semibold mb-0 ${
                    item.delta.includes('-') ? 'text-danger' : 'text-success'
                  }`}
                >
                  {item.delta}
                </Card.Text>
              ) : null}
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
}

export default KpiGrid;
