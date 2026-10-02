import { prisma } from '~/server/utils/prisma'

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
  } catch (error: any) {
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Failed to fetch weekly schedule'
    })
  }
})
