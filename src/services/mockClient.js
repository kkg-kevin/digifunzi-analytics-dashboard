import axios from 'axios'
import users from '../mocks/users.json'
import centers from '../mocks/centers.json'
import students from '../mocks/students.json'
import mentors from '../mocks/mentors.json'
import teachers from '../mocks/teachers.json'
import parents from '../mocks/parents.json'

const datasets = {
  users,
  centers,
  students,
  mentors,
  teachers,
  parents,
}

export const apiClient = axios.create({
  baseURL: '/mock',
})

export function fetchMockModule(moduleName) {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(datasets[moduleName])
    }, 180)
  })
}
