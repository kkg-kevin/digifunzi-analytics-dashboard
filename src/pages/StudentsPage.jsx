import { Alert, Badge, Card, Spinner, Table } from 'react-bootstrap';
import { useStudentsQuery } from '../hooks/useAnalyticsQueries';

function StudentsPage() {
  const { data, isLoading, isError, error } = useStudentsQuery();

  if (isLoading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" role="status" />
      </div>
    );
  }

  if (isError) {
    return (
      <Alert variant="danger">
        Unable to load students.
        <div className="small mt-2">{error?.message || 'Unknown error'}</div>
      </Alert>
    );
  }

  return (
    <Card className="shadow-sm">
      <Card.Header className="fw-semibold">Student Performance Snapshot</Card.Header>
      <Card.Body className="p-0">
        <Table responsive hover className="mb-0 align-middle">
          <thead>
            <tr>
              <th>Name</th>
              <th>Program</th>
              <th>Progress</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.program}</td>
                <td>{student.progress}%</td>
                <td>
                  <Badge bg={student.status === 'On Track' ? 'success' : 'warning'}>
                    {student.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
}

export default StudentsPage;
