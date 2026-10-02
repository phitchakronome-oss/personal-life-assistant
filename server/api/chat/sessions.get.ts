import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async () => {
  try {
    const sessions = await prisma.chatSession.findMany({
      orderBy: { updatedAt: 'desc' },
      include: {
        _count: {
          select: { messages: true }
        }
      }
    })
    return sessions
  } catch (error: any) {
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Failed to fetch chat sessions'
    })
  }
})
