import { QueryClient } from '@tanstack/react-query'
import { ApiError } from '@/api/ApiError'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 4xx는 다시 요청해도 결과가 같으므로 재시도하지 않는다.
      retry: (failureCount, error) => {
        const isClientError =
          error instanceof ApiError &&
          error.status !== undefined &&
          error.status < 500
        return !isClientError && failureCount < 1
      },
    },
  },
})
