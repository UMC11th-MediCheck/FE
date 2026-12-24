import axios, { type AxiosRequestConfig } from 'axios'
import { ApiError } from '@/api/ApiError'
import type { ApiResponse } from '@/api/types'

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10_000, // 정책서 POL-DRG-04의 분석 타임아웃(잠정)과 같은 값
})

function isApiResponse(body: unknown): body is ApiResponse<unknown> {
  return (
    typeof body === 'object' &&
    body !== null &&
    'success' in body &&
    'code' in body &&
    'message' in body
  )
}

function unknownError(status: number) {
  return new ApiError(
    'UNKNOWN',
    '일시적인 오류가 발생했어요. 잠시 후 다시 시도해 주세요.',
    status,
  )
}

function toApiError(error: unknown): unknown {
  // 요청 취소는 실패가 아니므로 그대로 넘긴다.
  if (!axios.isAxiosError(error) || axios.isCancel(error)) return error

  if (error.response) {
    const { data, status } = error.response
    return isApiResponse(data)
      ? new ApiError(data.code, data.message, status)
      : unknownError(status)
  }

  return new ApiError(
    error.code === 'ECONNABORTED' ? 'TIMEOUT' : 'NETWORK_ERROR',
    '서버에 연결하지 못했어요. 연결 상태를 확인해 주세요.',
  )
}

/** 공통 응답에서 data만 꺼내 반환하고, 실패하면 ApiError를 던진다. */
export async function request<T>(config: AxiosRequestConfig): Promise<T> {
  try {
    const { data: body, status } = await client.request<ApiResponse<T>>(config)
    if (!isApiResponse(body)) {
      throw unknownError(status)
    }
    if (!body.success) throw new ApiError(body.code, body.message, status)
    return body.data
  } catch (error) {
    throw toApiError(error)
  }
}
