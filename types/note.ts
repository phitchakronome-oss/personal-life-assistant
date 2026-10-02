import { z } from 'zod'

export const NoteCategorySchema = z.enum(['VOCABULARY', 'FRAMEWORK', 'LIBRARY'])
export type NoteCategory = z.infer<typeof NoteCategorySchema>

export const CreateNoteSchema = z.object({
  title: z.string().trim().min(1, 'กรุณาระบุหัวข้อหรือคำศัพท์').max(200, 'หัวข้อยาวเกินไป'),
  content: z.string().optional().default(''),
  category: NoteCategorySchema.default('VOCABULARY'),
  tags: z.array(z.string().trim()).optional().default([])
})
export type CreateNoteInput = z.infer<typeof CreateNoteSchema>

export const UpdateNoteSchema = z.object({
  title: z.string().trim().min(1, 'กรุณาระบุหัวข้อหรือคำศัพท์').max(200, 'หัวข้อยาวเกินไป').optional(),
  content: z.string().optional(),
  category: NoteCategorySchema.optional(),
  tags: z.array(z.string().trim()).optional()
})
export type UpdateNoteInput = z.infer<typeof UpdateNoteSchema>

export interface NoteItem {
  id: string
  title: string
  content: string
  category: NoteCategory
  tags: string[]
  createdAt: string | Date
  updatedAt: string | Date
}
