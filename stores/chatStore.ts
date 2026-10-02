import { defineStore } from 'pinia'
import type { ChatSessionItem, ChatMessageItem } from '~/types/chat'

export const useChatStore = defineStore('chat', () => {
  const sessions = ref<ChatSessionItem[]>([])
  const currentSessionId = ref<string | null>(null)
  const messages = ref<ChatMessageItem[]>([])
  const isLoadingSessions = ref(false)
  const isLoadingMessages = ref(false)
  const isSending = ref(false)

  const fetchSessions = async () => {
    isLoadingSessions.value = true
    try {
      const data = await $fetch<ChatSessionItem[]>('/api/chat/sessions')
      sessions.value = data
      // ถ้ามี session และยังไม่ได้เลือก session ใด ให้เลือก session ล่าสุด
      if (!currentSessionId.value && data.length > 0) {
        await selectSession(data[0].id)
      }
    } catch (error) {
      console.error('Failed to fetch chat sessions:', error)
    } finally {
      isLoadingSessions.value = false
    }
  }

  const selectSession = async (id: string) => {
    currentSessionId.value = id
    isLoadingMessages.value = true
    try {
      const session = await $fetch<ChatSessionItem>(`/api/chat/sessions/${id}`)
      messages.value = session.messages || []
    } catch (error) {
      console.error('Failed to fetch session messages:', error)
      messages.value = []
    } finally {
      isLoadingMessages.value = false
    }
  }

  const createNewSession = async () => {
    currentSessionId.value = null
    messages.value = []
  }

  const deleteSession = async (id: string) => {
    await $fetch(`/api/chat/sessions/${id}`, {
      method: 'DELETE'
    })
    sessions.value = sessions.value.filter(s => s.id !== id)
    if (currentSessionId.value === id) {
      if (sessions.value.length > 0) {
        await selectSession(sessions.value[0].id)
      } else {
        createNewSession()
      }
    }
  }

  const sendMessage = async (content: string) => {
    if (!content.trim() || isSending.value) return

    // ข้อความชั่วคราว optimistic
    const tempUserMsg: ChatMessageItem = {
      id: 'temp-' + Date.now(),
      sessionId: currentSessionId.value || '',
      role: 'user',
      content: content.trim(),
      createdAt: new Date().toISOString()
    }
    messages.value.push(tempUserMsg)

    isSending.value = true
    try {
      const res = await $fetch<{
        sessionId: string
        userMessage: ChatMessageItem
        assistantMessage: ChatMessageItem
      }>('/api/chat/message', {
        method: 'POST',
        body: {
          sessionId: currentSessionId.value || undefined,
          content: content.trim()
        }
      })

      // แทนที่ temp msg และเพิ่ม assistant msg
      const tempIndex = messages.value.findIndex(m => m.id === tempUserMsg.id)
      if (tempIndex !== -1) {
        messages.value[tempIndex] = res.userMessage
      }
      messages.value.push(res.assistantMessage)

      currentSessionId.value = res.sessionId

      // Refresh session list เพื่ออัปเดตหัวข้อหรือลำดับ
      await fetchSessions()
    } catch (error: any) {
      console.error('Send message error:', error)
      messages.value.push({
        id: 'error-' + Date.now(),
        sessionId: currentSessionId.value || '',
        role: 'assistant',
        content: `⚠️ ขออภัย เกิดข้อผิดพลาด: ${error.data?.statusMessage || error.message || 'ไม่สามารถส่งข้อความได้'}`,
        createdAt: new Date().toISOString()
      })
    } finally {
      isSending.value = false
    }
  }

  return {
    sessions,
    currentSessionId,
    messages,
    isLoadingSessions,
    isLoadingMessages,
    isSending,
    fetchSessions,
    selectSession,
    createNewSession,
    deleteSession,
    sendMessage
  }
})
