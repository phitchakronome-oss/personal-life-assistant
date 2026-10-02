import { H3Error, createError } from 'h3'
import { z } from 'zod'

/**
 * Type-safe error handler for server event handlers
 */
export function handleServerError(error: unknown, defaultMessage = 'Internal Server Error'): never {
  if (error instanceof H3Error) {
    throw error
  }

  if (error instanceof z.ZodError) {
    const firstIssue = error.errors[0]
    throw createError({
      statusCode: 400,
      statusMessage: firstIssue?.message || 'ข้อมูลไม่ถูกต้อง'
    })
  }

  const message = error instanceof Error ? error.message : defaultMessage

  throw createError({
    statusCode: 500,
    statusMessage: message || defaultMessage
  })
}
