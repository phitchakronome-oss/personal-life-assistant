import { z } from 'zod'

export const CreateTaskSchema = z.object({
  content: z.string().trim().min(1, 'กรุณาระบุสิ่งที่ทำหรือกิจกรรม').max(300, 'ข้อความยาวเกินไป'),
  dayOfWeek: z.number().int().min(1).max(7), // 1 = Mon, 7 = Sun
  startTime: z.string().trim().optional().default(''),
  endTime: z.string().trim().optional().default(''),
  category: z.string().trim().optional().default('ROUTINE')
})
export type CreateTaskInput = z.infer<typeof CreateTaskSchema>

export const UpdateTaskSchema = z.object({
  content: z.string().trim().min(1).max(300).optional(),
  dayOfWeek: z.number().int().min(1).max(7).optional(),
  startTime: z.string().trim().optional(),
  endTime: z.string().trim().optional(),
  category: z.string().trim().optional()
})
export type UpdateTaskInput = z.infer<typeof UpdateTaskSchema>

export interface WeeklyTaskItem {
  id: string
  content: string
  dayOfWeek: number
  startTime?: string | null
  endTime?: string | null
  category?: string | null
  isCompleted?: boolean
  weekStartDate?: string
  createdAt: string | Date
  updatedAt: string | Date
}
