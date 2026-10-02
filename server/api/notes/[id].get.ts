import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Note ID is required' })
  }

  const note = await prisma.note.findUnique({
    where: { id }
  })

  if (!note) {
    throw createError({ statusCode: 404, statusMessage: 'Note not found' })
  }

  return {
    ...note,
    tags: JSON.parse(note.tags || '[]') as string[]
  }
})
