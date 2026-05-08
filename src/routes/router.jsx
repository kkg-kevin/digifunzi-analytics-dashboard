import { createBrowserRouter, Navigate } from 'react-router-dom'
import DashboardLayout from '../layout/DashboardLayout'
import OverviewPage from '../pages/OverviewPage'
import UsersPage from '../pages/UsersPage'
import CentersPage from '../pages/CentersPage'
import StudentsPage from '../pages/StudentsPage'
import MentorsPage from '../pages/MentorsPage'
import TeachersPage from '../pages/TeachersPage'
import ParentsPage from '../pages/ParentsPage'
import NotFoundPage from '../pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <DashboardLayout />,
    children: [
      { index: true, element: <OverviewPage /> },
      { path: 'overview', element: <Navigate to="/" replace /> },
      { path: 'users', element: <UsersPage /> },
      { path: 'centers', element: <CentersPage /> },
      { path: 'students', element: <StudentsPage /> },
      { path: 'mentors', element: <MentorsPage /> },
      { path: 'teachers', element: <TeachersPage /> },
      { path: 'parents', element: <ParentsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
