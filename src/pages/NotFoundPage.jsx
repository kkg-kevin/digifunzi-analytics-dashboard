import { Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <Alert variant="warning">
      Page not found. Go back to <Link to="/overview">Overview</Link>.
    </Alert>
  );
}

export default NotFoundPage;
