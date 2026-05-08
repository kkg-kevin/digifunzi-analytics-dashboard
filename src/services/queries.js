import { useQuery } from '@tanstack/react-query'
import { fetchMockModule } from './mockClient'

export function useAnalyticsModule(moduleName) {
  return useQuery({
    queryKey: ['analytics', moduleName],
    queryFn: () => fetchMockModule(moduleName),
  })
}
