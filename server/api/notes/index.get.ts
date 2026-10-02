import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  try {
    const query = getQuery(event)
    const category = query.category as string | undefined
    const search = (query.search as string | undefined)?.trim()
    const tag = (query.tag as string | undefined)?.trim()

    const where: any = {}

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
  } catch (error: any) {
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Failed to fetch notes'
    })
  }
})
