import { prisma } from '~/server/utils/prisma'
import { handleServerError } from '~/server/utils/error'

export default defineEventHandler(async (event) => {
  try {
    const id = getRouterParam(event, 'id')
    if (!id) {
      throw createError({ statusCode: 400, statusMessage: 'Task ID is required' })
    }

    await prisma.weeklyTask.delete({
      where: { id }
    })

    return { success: true, message: 'Task deleted successfully' }
  } catch (error: unknown) {
    return handleServerError(error, 'Failed to delete task')
  }
})
