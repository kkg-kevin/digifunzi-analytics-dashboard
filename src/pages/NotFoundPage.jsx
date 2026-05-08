import { Link } from 'react-router-dom'
import EmptyState from '../components/ui/EmptyState'

function NotFoundPage() {
  return (
    <div className="section-container p-4">
      <EmptyState title="Page not found" message="The requested dashboard route does not exist." />
      <div className="text-center">
        <Link className="btn btn-primary" to="/">
          Back to overview
        </Link>
      </div>
    </div>
  )
}

export default NotFoundPage
