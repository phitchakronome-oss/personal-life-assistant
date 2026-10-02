import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  try {
    const id = getRouterParam(event, 'id')
    if (!id) {
      throw createError({ statusCode: 400, statusMessage: 'Note ID is required' })
    }

    await prisma.note.delete({
      where: { id }
    })

    return { success: true, message: 'Note deleted successfully' }
  } catch (error: any) {
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Failed to delete note'
    })
  }
})
