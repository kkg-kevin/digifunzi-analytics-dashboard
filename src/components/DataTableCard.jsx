import { Badge, Card, Table } from 'react-bootstrap';

function getStatusBadgeVariant(status) {
  const statusMap = {
    'Active': 'success',
    'Inactive': 'secondary',
    'Resolved': 'success',
    'In Progress': 'warning',
    'Low Activity': 'danger',
  };
  return statusMap[status] || 'light';
}

function DataTableCard({ title, columns, rows }) {
  return (
    <Card className="shadow-sm panel-card">
      <Card.Header className="panel-title">{title}</Card.Header>
      <Card.Body className="p-0">
        <Table responsive hover className="mb-0 align-middle data-table">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key}>{column.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id || row.name || JSON.stringify(row)}>
                {columns.map((column) => {
                  const value = row[column.key];
                  const isStatus = column.key === 'status';
                  return (
                    <td key={`${row.id || row.name}-${column.key}`}>
                      {isStatus ? (
                        <Badge bg={getStatusBadgeVariant(value)} className="status-badge">
                          {value}
                        </Badge>
                      ) : (
                        value
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
}

export default DataTableCard;
