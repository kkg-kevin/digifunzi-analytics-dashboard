import { useQuery } from '@tanstack/react-query';
import {
  fetchEngagement,
  fetchInsights,
  fetchMentors,
  fetchOverview,
  fetchParents,
  fetchPrograms,
  fetchQaOperations,
  fetchRetention,
  fetchStudents,
  fetchUsers,
} from '../api/analyticsApi';

export const analyticsKeys = {
  overview: ['analytics', 'overview'],
  students: ['analytics', 'students'],
  mentors: ['analytics', 'mentors'],
  parents: ['analytics', 'parents'],
  programs: ['analytics', 'programs'],
  engagement: ['analytics', 'engagement'],
  retention: ['analytics', 'retention'],
  qaOperations: ['analytics', 'qa-operations'],
  users: ['analytics', 'users'],
  insights: ['analytics', 'insights'],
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

export function useRetentionQuery() {
  return useQuery({
    queryKey: analyticsKeys.retention,
    queryFn: fetchRetention,
  });
}

export function useQaOperationsQuery() {
  return useQuery({
    queryKey: analyticsKeys.qaOperations,
    queryFn: fetchQaOperations,
  });
}

export function useUsersQuery() {
  return useQuery({
    queryKey: analyticsKeys.users,
    queryFn: fetchUsers,
  });
}

export function useInsightsQuery() {
  return useQuery({
    queryKey: analyticsKeys.insights,
    queryFn: fetchInsights,
  });
}
