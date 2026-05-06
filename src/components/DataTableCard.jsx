import { Card, Table } from 'react-bootstrap';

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
                {columns.map((column) => (
                  <td key={`${row.id || row.name}-${column.key}`}>{row[column.key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
}

export default DataTableCard;
