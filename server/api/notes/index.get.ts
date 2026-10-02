import type { Prisma } from '@prisma/client'
import { prisma } from '~/server/utils/prisma'
import { handleServerError } from '~/server/utils/error'

export default defineEventHandler(async (event) => {
  try {
    const query = getQuery(event)
    const category = typeof query.category === 'string' ? query.category : undefined
    const search = typeof query.search === 'string' ? query.search.trim() : undefined
    const tag = typeof query.tag === 'string' ? query.tag.trim() : undefined

    const where: Prisma.NoteWhereInput = {}

    if (category && category !== 'ALL') {
      where.category = category
    }

    if (search) {
      where.OR = [
        { title: { contains: search } },
        { content: { contains: search } }
      ]
    }

    if (tag) {
      where.tags = { contains: `"${tag}"` }
    }

    const notes = await prisma.note.findMany({
      where,
      orderBy: { updatedAt: 'desc' }
    })

    return notes.map((note) => ({
      ...note,
      tags: JSON.parse(note.tags || '[]') as string[]
    }))
  } catch (error: unknown) {
    return handleServerError(error, 'Failed to fetch notes')
  }
})
