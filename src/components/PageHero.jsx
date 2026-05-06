import { Badge } from 'react-bootstrap';
import { useUiStore } from '../store/uiStore';

function PageHero({ title, description, showContext = true }) {
  const period = useUiStore((state) => state.period);
  const role = useUiStore((state) => state.role);
  const program = useUiStore((state) => state.program);
  const learningMode = useUiStore((state) => state.learningMode);

  return (
    <section className="page-hero mb-4">
      <div>
        <h1 className="page-title">{title}</h1>
        <p className="page-description mb-0">{description}</p>
      </div>
      {showContext ? (
        <div className="page-meta">
          <Badge bg="light" text="dark" className="context-chip">
            Period: {period}
          </Badge>
          <Badge bg="light" text="dark" className="context-chip">
            Role: {role}
          </Badge>
          <Badge bg="light" text="dark" className="context-chip">
            Program: {program}
          </Badge>
          <Badge bg="light" text="dark" className="context-chip">
            Mode: {learningMode}
          </Badge>
        </div>
      ) : null}
    </section>
  );
}

export default PageHero;
