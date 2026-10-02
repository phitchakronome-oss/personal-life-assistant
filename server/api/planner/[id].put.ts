import { prisma } from '~/server/utils/prisma'
import { UpdateTaskSchema } from '~/types/planner'
import { handleServerError } from '~/server/utils/error'

export default defineEventHandler(async (event) => {
  try {
    const id = getRouterParam(event, 'id')
    if (!id) {
      throw createError({ statusCode: 400, statusMessage: 'Task ID is required' })
    }

    const body = await readBody(event)
    const validated = UpdateTaskSchema.parse(body)

    const updatedTask = await prisma.weeklyTask.update({
      where: { id },
      data: validated
    })

    return updatedTask
  } catch (error: unknown) {
    return handleServerError(error, 'Failed to update schedule item')
  }
})
