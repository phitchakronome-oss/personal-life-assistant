import type { Prisma } from '@prisma/client'
import { prisma } from '~/server/utils/prisma'
import { UpdateNoteSchema } from '~/types/note'
import { handleServerError } from '~/server/utils/error'

export default defineEventHandler(async (event) => {
  try {
    const id = getRouterParam(event, 'id')
    if (!id) {
      throw createError({ statusCode: 400, statusMessage: 'Note ID is required' })
    }

    const body = await readBody(event)
    const validated = UpdateNoteSchema.parse(body)

    const updateData: Prisma.NoteUpdateInput = {}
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
  } catch (error: unknown) {
    return handleServerError(error, 'Failed to update note')
  }
})
