import { prisma } from '~/server/utils/prisma'
import { CreateTaskSchema } from '~/types/planner'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const validated = CreateTaskSchema.parse(body)

    const task = await prisma.weeklyTask.create({
      data: {
        content: validated.content,
        dayOfWeek: validated.dayOfWeek,
        startTime: validated.startTime || null,
        endTime: validated.endTime || null,
        category: validated.category || 'ROUTINE',
        weekStartDate: 'WEEKLY'
      }
    })

    return task
  } catch (error: any) {
    if (error.name === 'ZodError') {
      throw createError({
        statusCode: 400,
        statusMessage: error.errors[0]?.message || 'Validation error'
      })
    }

    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Failed to create schedule item'
    })
  }
})
