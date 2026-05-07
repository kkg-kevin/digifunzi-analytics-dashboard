import { useQuery } from '@tanstack/react-query';
import {
  fetchEngagement,
  fetchMentors,
  fetchOverview,
  fetchParents,
  fetchPrograms,
  fetchQaOperations,
  fetchStudents,
} from '../api/analyticsApi';

export const analyticsKeys = {
  overview: ['analytics', 'overview'],
  students: ['analytics', 'students'],
  mentors: ['analytics', 'mentors'],
  parents: ['analytics', 'parents'],
  programs: ['analytics', 'programs'],
  engagement: ['analytics', 'engagement'],
  qaOperations: ['analytics', 'qa-operations'],
};

export function useOverviewQuery() {
  return useQuery({
    queryKey: analyticsKeys.overview,
    queryFn: fetchOverview,
  });
}

export function useStudentsQuery() {
  return useQuery({
    queryKey: analyticsKeys.students,
    queryFn: fetchStudents,
  });
}

export function useMentorsQuery() {
  return useQuery({
    queryKey: analyticsKeys.mentors,
    queryFn: fetchMentors,
  });
}

export function useParentsQuery() {
  return useQuery({
    queryKey: analyticsKeys.parents,
    queryFn: fetchParents,
  });
}

export function useProgramsQuery() {
  return useQuery({
    queryKey: analyticsKeys.programs,
    queryFn: fetchPrograms,
  });
}

export function useEngagementQuery() {
  return useQuery({
    queryKey: analyticsKeys.engagement,
    queryFn: fetchEngagement,
  });
}

export function useQaOperationsQuery() {
  return useQuery({
    queryKey: analyticsKeys.qaOperations,
    queryFn: fetchQaOperations,
  });
}
