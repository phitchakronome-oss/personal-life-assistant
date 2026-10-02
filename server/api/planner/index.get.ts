import { prisma } from '~/server/utils/prisma'
import { handleServerError } from '~/server/utils/error'

export default defineEventHandler(async () => {
  try {
    const tasks = await prisma.weeklyTask.findMany({
      orderBy: [
        { dayOfWeek: 'asc' },
        { startTime: 'asc' },
        { createdAt: 'asc' }
      ]
    })

    return tasks
  } catch (error: unknown) {
    return handleServerError(error, 'Failed to fetch weekly schedule')
  }
})
