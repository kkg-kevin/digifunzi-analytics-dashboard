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

export function fetchEnrollmentTrend() {
  return getWithDelay('mock/enrollment-trend.json');
}

export function fetchStudents() {
  return getWithDelay('mock/students.json');
}
