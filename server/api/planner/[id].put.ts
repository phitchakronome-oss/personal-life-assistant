import { prisma } from '~/server/utils/prisma'
import { UpdateTaskSchema } from '~/types/planner'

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
  } catch (error: any) {
    if (error.name === 'ZodError') {
      throw createError({
        statusCode: 400,
        statusMessage: error.errors[0]?.message || 'Validation error'
      })
    }

    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Failed to update schedule item'
    })
  }
})
