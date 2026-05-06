import apiClient from './client';

async function getWithDelay(path, delayMs = 250) {
  const [response] = await Promise.all([
    apiClient.get(path),
    new Promise((resolve) => setTimeout(resolve, delayMs)),
  ]);

  return response.data;
}

export function fetchOverview() {
  return getWithDelay('mock/overview.json');
}

export function fetchStudents() {
  return getWithDelay('mock/students.json');
}

export function fetchMentors() {
  return getWithDelay('mock/mentors.json');
}

export function fetchParents() {
  return getWithDelay('mock/parents.json');
}

export function fetchPrograms() {
  return getWithDelay('mock/programs.json');
}

export function fetchEngagement() {
  return getWithDelay('mock/engagement.json');
}

export function fetchRetention() {
  return getWithDelay('mock/retention.json');
}

export function fetchQaOperations() {
  return getWithDelay('mock/qa-operations.json');
}

export function fetchUsers() {
  return getWithDelay('mock/users.json');
}

export function fetchInsights() {
  return getWithDelay('mock/insights.json');
}
