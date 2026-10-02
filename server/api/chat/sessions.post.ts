import { prisma } from '~/server/utils/prisma'
import { handleServerError } from '~/server/utils/error'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody<{ title?: string }>(event).catch(() => ({} as { title?: string }))
    const title = body?.title?.trim() || 'บทสนทนาใหม่'

    const session = await prisma.chatSession.create({
      data: { title }
    })

    return session
  } catch (error: unknown) {
    return handleServerError(error, 'Failed to create chat session')
  }
})
