import { GoogleGenerativeAI } from '@google/generative-ai'
import type { ChatMessageItem } from '~/types/chat'

/**
 * เรียกใช้งาน Google Gemini API พร้อมแนบประวัติการสนทนาและ System Context
 */
export async function generateGeminiReply(
  systemInstruction: string,
  history: ChatMessageItem[],
  newPrompt: string
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY

  if (!apiKey || apiKey.trim() === '' || apiKey === 'your-gemini-api-key-here') {
    return '⚠️ ยังไม่ได้ระบุ `GEMINI_API_KEY` ในไฟล์ `.env` กรุณาใส่ API Key ของคุณใน `.env` เพื่อเปิดใช้งาน AI Assistant ครับ'
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey)
    const modelName = process.env.GEMINI_MODEL || 'gemini-2.5-flash'
    const model = genAI.getGenerativeModel({
      model: modelName,
      systemInstruction: {
        role: 'system',
        parts: [{ text: systemInstruction }]
      }
    })

    // แปลงประวัติการสนทนาให้ตรงกับ Format ของ Gemini SDK
    // Gemini ใช้ role: 'user' และ role: 'model'
    const formattedHistory = history.map((msg) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }))

    const chat = model.startChat({
      history: formattedHistory
    })

    const result = await chat.sendMessage(newPrompt)
    const response = await result.response
    return response.text()
  } catch (error: any) {
    console.error('Gemini API Error:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'เกิดข้อผิดพลาดในการเชื่อมต่อกับ Gemini API'
    })
  }
}
