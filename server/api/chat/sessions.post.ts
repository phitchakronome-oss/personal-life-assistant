import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event).catch(() => ({}))
    const title = body?.title?.trim() || 'บทสนทนาใหม่'

    const session = await prisma.chatSession.create({
      data: { title }
    })

    return session
  } catch (error: any) {
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Failed to create chat session'
    })
  }
})
