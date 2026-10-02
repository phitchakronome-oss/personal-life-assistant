import { z } from 'zod'

export const SendMessageSchema = z.object({
  sessionId: z.string().optional(),
  content: z.string().trim().min(1, 'กรุณาพิมพ์ข้อความก่อนส่ง').max(4000, 'ข้อความยาวเกินไป')
})
export type SendMessageInput = z.infer<typeof SendMessageSchema>

export interface ChatMessageItem {
  id: string
  sessionId: string
  role: 'user' | 'assistant'
  content: string
  createdAt: string | Date
}

export interface ChatSessionItem {
  id: string
  title: string
  createdAt: string | Date
  updatedAt: string | Date
  messages?: ChatMessageItem[]
  _count?: {
    messages: number
  }
}
