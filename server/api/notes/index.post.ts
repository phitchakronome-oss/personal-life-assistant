import { prisma } from '~/server/utils/prisma'
import { CreateNoteSchema } from '~/types/note'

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
  } catch (error: any) {
    if (error.name === 'ZodError') {
      throw createError({
        statusCode: 400,
        statusMessage: error.errors[0]?.message || 'Validation error'
      })
    }

    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Failed to create note'
    })
  }
})
