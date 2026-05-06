import { Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <Alert variant="warning">
      Page not found. Go back to <Link to="/dashboard">Dashboard</Link>.
    </Alert>
  );
}

export default NotFoundPage;
