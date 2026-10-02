import { prisma } from '~/server/utils/prisma'
import { handleServerError } from '~/server/utils/error'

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
  } catch (error: unknown) {
    return handleServerError(error, 'Failed to delete note')
  }
})
