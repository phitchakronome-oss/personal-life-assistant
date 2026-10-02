import { FetchError } from 'ofetch'

export interface ApiErrorResponse {
  statusCode?: number
  statusMessage?: string
  message?: string
}

/**
 * Extracts a human-readable error message from an unknown error in a type-safe manner.
 */
export function getErrorMessage(error: unknown, fallbackMessage = 'เกิดข้อผิดพลาด'): string {
  if (error instanceof FetchError) {
    const errorData = error.data as ApiErrorResponse | undefined
    return (
      errorData?.statusMessage ||
      errorData?.message ||
      error.statusMessage ||
      error.message ||
      fallbackMessage
    )
  }

  if (error instanceof Error) {
    return error.message || fallbackMessage
  }

  if (typeof error === 'object' && error !== null) {
    const obj = error as Record<string, unknown>
    if (typeof obj.data === 'object' && obj.data !== null) {
      const data = obj.data as ApiErrorResponse
      if (typeof data.statusMessage === 'string' && data.statusMessage) {
        return data.statusMessage
      }
      if (typeof data.message === 'string' && data.message) {
        return data.message
      }
    }
    if (typeof obj.statusMessage === 'string' && obj.statusMessage) {
      return obj.statusMessage
    }
    if (typeof obj.message === 'string' && obj.message) {
      return obj.message
    }
  }

  return fallbackMessage
}
