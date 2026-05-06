import { Button, Col, Form, Row } from 'react-bootstrap';
import { useUiStore } from '../store/uiStore';

function FiltersBar({ periods = ['7D', '30D', '90D'] }) {
  const period = useUiStore((state) => state.period);
  const role = useUiStore((state) => state.role);
  const program = useUiStore((state) => state.program);
  const learningMode = useUiStore((state) => state.learningMode);
  const setPeriod = useUiStore((state) => state.setPeriod);
  const setRole = useUiStore((state) => state.setRole);
  const setProgram = useUiStore((state) => state.setProgram);
  const setLearningMode = useUiStore((state) => state.setLearningMode);
  const resetFilters = useUiStore((state) => state.resetFilters);

  return (
    <Row className="g-2 mb-4 filters-wrap">
      <Col md={6} lg={3}>
        <Form.Label className="filter-label">Period</Form.Label>
        <Form.Select value={period} onChange={(e) => setPeriod(e.target.value)}>
          {periods.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </Form.Select>
      </Col>
      <Col md={6} lg={3}>
        <Form.Label className="filter-label">Role</Form.Label>
        <Form.Select value={role} onChange={(e) => setRole(e.target.value)}>
          <option>All Roles</option>
          <option>Students</option>
          <option>Mentors</option>
          <option>Parents</option>
        </Form.Select>
      </Col>
      <Col md={6} lg={3}>
        <Form.Label className="filter-label">Program</Form.Label>
        <Form.Select value={program} onChange={(e) => setProgram(e.target.value)}>
          <option>All Programs</option>
          <option>Web Dev</option>
          <option>Data Science</option>
          <option>UX Design</option>
          <option>Marketing</option>
        </Form.Select>
      </Col>
      <Col md={6} lg={3}>
        <Form.Label className="filter-label">Learning Mode</Form.Label>
        <Form.Select
          value={learningMode}
          onChange={(e) => setLearningMode(e.target.value)}
        >
          <option>All Modes</option>
          <option>Centre</option>
          <option>Online</option>
          <option>Homeschool</option>
        </Form.Select>
      </Col>
      <Col xs={12} className="d-flex justify-content-end pt-1">
        <Button variant="outline-secondary" size="sm" onClick={resetFilters}>
          Reset Filters
        </Button>
      </Col>
    </Row>
  );
}

export default FiltersBar;
