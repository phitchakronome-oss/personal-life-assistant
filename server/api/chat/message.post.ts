import { prisma } from '~/server/utils/prisma'
import { SendMessageSchema } from '~/types/chat'
import { buildUserContext } from '~/server/utils/contextBuilder'
import { generateGeminiReply } from '~/server/utils/gemini'
import type { ChatMessageItem } from '~/types/chat'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { sessionId: inputSessionId, content } = SendMessageSchema.parse(body)

    let sessionId = inputSessionId

    // 1. ถ้าไม่มี sessionId หรือหาไม่เจอ ให้สร้าง Session ใหม่
    if (!sessionId) {
      const newSession = await prisma.chatSession.create({
        data: {
          title: content.slice(0, 30) + (content.length > 30 ? '...' : '')
        }
      })
      sessionId = newSession.id
    }

    // 2. ดึงประวัติข้อความก่อนหน้านี้ของเซสชันนี้
    const previousMessages = await prisma.chatMessage.findMany({
      where: { sessionId },
      orderBy: { createdAt: 'asc' }
    })

    // 3. บันทึกข้อความของผู้ใช้ลงฐานข้อมูล
    const userMessage = await prisma.chatMessage.create({
      data: {
        sessionId,
        role: 'user',
        content
      }
    })

    // 4. สร้าง System Instruction พร้อมฉีด Context (Weekly Plan + Notes)
    const systemContext = await buildUserContext()

    // 5. ส่งคำขอไปยัง Gemini API
    const replyText = await generateGeminiReply(
      systemContext,
      previousMessages as ChatMessageItem[],
      content
    )

    // 6. บันทึกคำตอบของ AI ลงฐานข้อมูล
    const assistantMessage = await prisma.chatMessage.create({
      data: {
        sessionId,
        role: 'assistant',
        content: replyText
      }
    })

    // 7. อัปเดตชื่อ session ถ้ายังเป็นชื่อเริ่มต้น
    const currentSession = await prisma.chatSession.findUnique({ where: { id: sessionId } })
    if (currentSession?.title === 'บทสนทนาใหม่') {
      await prisma.chatSession.update({
        where: { id: sessionId },
        data: {
          title: content.slice(0, 30) + (content.length > 30 ? '...' : '')
        }
      })
    } else {
      await prisma.chatSession.update({
        where: { id: sessionId },
        data: { updatedAt: new Date() }
      })
    }

    return {
      sessionId,
      userMessage,
      assistantMessage
    }
  } catch (error: any) {
    if (error.name === 'ZodError') {
      throw createError({
        statusCode: 400,
        statusMessage: error.errors[0]?.message || 'ข้อมูลไม่ถูกต้อง'
      })
    }

    throw createError({
      statusCode: 500,
      statusMessage: error.statusMessage || error.message || 'ไม่สามารถส่งข้อความได้'
    })
  }
})
