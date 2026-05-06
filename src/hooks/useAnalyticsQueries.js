import { useQuery } from '@tanstack/react-query';
import {
  fetchEnrollmentTrend,
  fetchOverview,
  fetchStudents,
} from '../api/analyticsApi';

export const analyticsKeys = {
  overview: ['analytics', 'overview'],
  enrollmentTrend: ['analytics', 'enrollment-trend'],
  students: ['analytics', 'students'],
};

export function useOverviewQuery() {
  return useQuery({
    queryKey: analyticsKeys.overview,
    queryFn: fetchOverview,
  });
}

export function useEnrollmentTrendQuery() {
  return useQuery({
    queryKey: analyticsKeys.enrollmentTrend,
    queryFn: fetchEnrollmentTrend,
  });
}

export function useStudentsQuery() {
  return useQuery({
    queryKey: analyticsKeys.students,
    queryFn: fetchStudents,
  });
}
