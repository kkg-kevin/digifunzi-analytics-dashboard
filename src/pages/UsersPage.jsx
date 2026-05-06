import { useMemo, useState } from 'react';
import {
  Badge,
  Button,
  Card,
  Col,
  Form,
  Offcanvas,
  Row,
  Table,
} from 'react-bootstrap';
import FiltersBar from '../components/FiltersBar';
import KpiGrid from '../components/KpiGrid';
import { ErrorState, LoadingState } from '../components/QueryState';
import { useUsersQuery } from '../hooks/useAnalyticsQueries';

function UsersPage() {
  const { data, isLoading, isError, error } = useUsersQuery();
  const [search, setSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return data?.users ?? [];

    return (data?.users ?? []).filter(
      (user) =>
        user.name.toLowerCase().includes(q) ||
        user.email.toLowerCase().includes(q) ||
        user.role.toLowerCase().includes(q),
    );
  }, [data, search]);

  if (isLoading) return <LoadingState />;
  if (isError) return <ErrorState error={error} label="users analytics" />;

  return (
    <div>
      <FiltersBar periods={['7D', '30D', '90D']} />
      <KpiGrid items={data.kpis} />

      <Row className="mb-3">
        <Col md={4}>
          <Form.Control
            placeholder="Search by name, email, or role"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Header className="panel-title">User Table</Card.Header>
        <Card.Body className="p-0">
          <Table responsive hover className="mb-0 align-middle data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Status</th>
                <th>Last Login</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length ? (
                filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>
                    <td>{user.role}</td>
                    <td>
                      <Badge bg={user.status === 'Active' ? 'success' : 'secondary'}>
                        {user.status}
                      </Badge>
                    </td>
                    <td>{user.lastLogin}</td>
                    <td>
                      <Button
                        size="sm"
                        variant="outline-primary"
                        onClick={() => setSelectedUser(user)}
                      >
                        View
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center py-4 text-muted">
                    No users found for this search.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Offcanvas
        show={Boolean(selectedUser)}
        onHide={() => setSelectedUser(null)}
        placement="end"
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>User Profile</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          {selectedUser ? (
            <div className="d-grid gap-3">
              <section>
                <h6>Personal Info</h6>
                <div>{selectedUser.name}</div>
                <div>{selectedUser.email}</div>
                <div>{selectedUser.phone}</div>
                <div>{selectedUser.role}</div>
              </section>
              <section>
                <h6>Activity Metrics</h6>
                <div>Status: {selectedUser.status}</div>
                <div>Activity: {selectedUser.activity}</div>
                <div>Last Login: {selectedUser.lastLogin}</div>
              </section>
              <section>
                <h6>Performance Data</h6>
                <div>Program: {selectedUser.program}</div>
                <div>Performance: {selectedUser.performance}</div>
              </section>
            </div>
          ) : null}
        </Offcanvas.Body>
      </Offcanvas>
    </div>
  );
}

export default UsersPage;
