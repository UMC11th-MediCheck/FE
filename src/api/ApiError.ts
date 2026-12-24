/** API 실패를 한 가지 형태로 다루기 위한 에러. message는 화면에 그대로 보여줄 수 있다. */
export class ApiError extends Error {
  /** BE 에러 코드(예: UNAUTHORIZED) 또는 FE에서 정한 TIMEOUT, NETWORK_ERROR, UNKNOWN */
  readonly code: string
  /** HTTP 상태 코드. 응답을 받지 못했으면 undefined */
  readonly status?: number

  constructor(code: string, message: string, status?: number) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.status = status
  }
}
