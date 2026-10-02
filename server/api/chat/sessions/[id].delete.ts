import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Session ID is required' })
  }

  await prisma.chatSession.delete({
    where: { id }
  })

  return { success: true, message: 'Chat session deleted' }
})
