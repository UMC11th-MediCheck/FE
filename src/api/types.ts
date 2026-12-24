/** BE 공통 응답 형식 (com.medicheck.global.apiPayload.ApiResponse) */
export interface ApiResponse<T> {
  success: boolean
  code: string
  message: string
  data: T
}
