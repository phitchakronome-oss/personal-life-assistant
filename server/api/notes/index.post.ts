import { prisma } from '~/server/utils/prisma'
import { CreateNoteSchema } from '~/types/note'
import { handleServerError } from '~/server/utils/error'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const validated = CreateNoteSchema.parse(body)

    const note = await prisma.note.create({
      data: {
        title: validated.title,
        content: validated.content || '',
        category: validated.category,
        tags: JSON.stringify(validated.tags || [])
      }
    })

    return {
      ...note,
      tags: JSON.parse(note.tags) as string[]
    }
  } catch (error: unknown) {
    return handleServerError(error, 'Failed to create note')
  }
})
