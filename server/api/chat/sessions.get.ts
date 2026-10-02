import { prisma } from '~/server/utils/prisma'
import { handleServerError } from '~/server/utils/error'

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
  } catch (error: unknown) {
    return handleServerError(error, 'Failed to fetch chat sessions')
  }
})
