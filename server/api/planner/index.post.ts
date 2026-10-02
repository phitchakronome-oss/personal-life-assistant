import { prisma } from '~/server/utils/prisma'
import { CreateTaskSchema } from '~/types/planner'
import { handleServerError } from '~/server/utils/error'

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
  } catch (error: unknown) {
    return handleServerError(error, 'Failed to create schedule item')
  }
})
