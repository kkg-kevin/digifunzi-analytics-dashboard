import { Card } from 'react-bootstrap';

function ChartCard({ title, height = 300, children }) {
  return (
    <Card className="shadow-sm h-100 panel-card chart-card">
      <Card.Header className="panel-title">{title}</Card.Header>
      <Card.Body style={{ height }}>{children}</Card.Body>
    </Card>
  );
}

export default ChartCard;
