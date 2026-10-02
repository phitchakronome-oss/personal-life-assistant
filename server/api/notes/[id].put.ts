import { prisma } from '~/server/utils/prisma'
import { UpdateNoteSchema } from '~/types/note'

export default defineEventHandler(async (event) => {
  try {
    const id = getRouterParam(event, 'id')
    if (!id) {
      throw createError({ statusCode: 400, statusMessage: 'Note ID is required' })
    }

    const body = await readBody(event)
    const validated = UpdateNoteSchema.parse(body)

    const updateData: any = {}
    if (validated.title !== undefined) updateData.title = validated.title
    if (validated.content !== undefined) updateData.content = validated.content
    if (validated.category !== undefined) updateData.category = validated.category
    if (validated.tags !== undefined) updateData.tags = JSON.stringify(validated.tags)

    const updatedNote = await prisma.note.update({
      where: { id },
      data: updateData
    })

    return {
      ...updatedNote,
      tags: JSON.parse(updatedNote.tags) as string[]
    }
  } catch (error: any) {
    if (error.name === 'ZodError') {
      throw createError({
        statusCode: 400,
        statusMessage: error.errors[0]?.message || 'Validation error'
      })
    }

    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Failed to update note'
    })
  }
})
