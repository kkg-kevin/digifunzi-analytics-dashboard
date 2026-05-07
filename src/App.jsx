import { Container, Nav, Navbar } from 'react-bootstrap';
import { NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import PageHero from './components/PageHero';
import DashboardPage from './pages/DashboardPage';
import EngagementPage from './pages/EngagementPage';
import MentorsPage from './pages/MentorsPage';
import NotFoundPage from './pages/NotFoundPage';
import ParentsPage from './pages/ParentsPage';
import ProgramsPage from './pages/ProgramsPage';
import QaOperationsPage from './pages/QaOperationsPage';
import StudentsPage from './pages/StudentsPage';

const routes = [
  {
    path: '/overview',
    label: 'Overview',
    title: 'Executive Overview',
    description: 'High-level business health, growth, and enrollment outcomes.',
    element: <DashboardPage />,
  },
  {
    path: '/students',
    label: 'Students',
    title: 'Student Analytics',
    description: 'Enrollment, engagement, and learning performance insights.',
    element: <StudentsPage />,
  },
  {
    path: '/mentors',
    label: 'Mentors',
    title: 'Mentor Analytics',
    description: 'Mentor activity, effectiveness, and performance visibility.',
    element: <MentorsPage />,
  },
  {
    path: '/parents',
    label: 'Parents',
    title: 'Parent Analytics',
    description: 'Parent login behavior and engagement trends.',
    element: <ParentsPage />,
  },
  {
    path: '/programs',
    label: 'Courses',
    title: 'Course Analytics',
    description: 'Course performance, content outcomes, and enrollment progression.',
    element: <ProgramsPage />,
  },
  {
    path: '/engagement',
    label: 'Engagement',
    title: 'Cross-Role Engagement',
    description: 'Platform usage patterns across students, mentors, and parents.',
    element: <EngagementPage />,
  },
  {
    path: '/qa-operations',
    label: 'QA & Ops',
    title: 'Support Queries & FAQ Operations',
    description: 'App-wide help requests, FAQ usage, and query resolution performance.',
    element: <QaOperationsPage />,
  },
];

function App() {
  const location = useLocation();
  const currentRoute =
    routes.find((item) => item.path === location.pathname) || routes[0];

  return (
    <div className="app-shell">
      <Navbar expand="lg" className="app-navbar sticky-top">
        <Container fluid className="px-3">
          <Navbar.Brand className="brand-lockup">
            <span className="brand-title">Digifunzi Analytics</span>
            <span className="brand-subtitle">Learning Intelligence Hub</span>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="top-nav" />
          <Navbar.Collapse id="top-nav">
            <Nav className="me-auto app-nav">
              {routes.map((item) => (
                <Nav.Link key={item.path} as={NavLink} to={item.path}>
                  {item.label}
                </Nav.Link>
              ))}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container fluid className="py-4 px-3 page-container">
        <PageHero
          title={currentRoute.title}
          description={currentRoute.description}
        />
        <Routes>
          <Route path="/" element={<Navigate to="/overview" replace />} />
          {routes.map((item) => (
            <Route key={item.path} path={item.path} element={item.element} />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Container>
    </div>
  );
}

export default App;
