<template>
  <div class="h-[calc(100vh-8.5rem)] flex flex-col md:flex-row bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm">
    <!-- Desktop Left Sidebar: Chat Sessions -->
    <aside class="hidden md:block w-72 lg:w-80 border-r border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40">
      <ChatSessionList />
    </aside>

    <!-- Mobile Drawer for Chat Sessions -->
    <USlideover v-model="isMobileSidebarOpen" side="left" :ui="{ width: 'max-w-xs' }">
      <div class="h-full bg-white dark:bg-zinc-900 p-2">
        <div class="flex items-center justify-between p-2 mb-2">
          <h3 class="font-bold text-sm text-zinc-900 dark:text-white">ประวัติการสนทนา</h3>
          <UButton
            icon="i-heroicons-x-mark"
            color="gray"
            variant="ghost"
            size="xs"
            class="rounded-lg"
            @click="isMobileSidebarOpen = false"
          />
        </div>
        <ChatSessionList @click="isMobileSidebarOpen = false" />
      </div>
    </USlideover>

    <!-- Right Panel: Main Chat Area -->
    <section class="flex-1 flex flex-col h-full overflow-hidden bg-white dark:bg-zinc-900">
      <!-- Chat Header -->
      <div class="p-3.5 px-4 sm:px-6 border-b border-zinc-200/80 dark:border-zinc-800 flex items-center justify-between bg-white dark:bg-zinc-900">
        <div class="flex items-center gap-2.5">
          <UButton
            icon="i-heroicons-bars-3-bottom-left"
            color="gray"
            variant="ghost"
            class="md:hidden rounded-xl"
            aria-label="เมนูประวัติการสนทนา"
            @click="isMobileSidebarOpen = true"
          />
          <div class="w-8 h-8 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <UIcon name="i-heroicons-sparkles" class="w-4 h-4" />
          </div>
          <div>
            <h2 class="text-sm font-bold text-zinc-900 dark:text-white leading-tight truncate max-w-[200px] sm:max-w-md">
              {{ currentTitle }}
            </h2>
            <div class="flex items-center gap-1.5 text-[11px] text-zinc-400">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Context Injected (Weekly Plan + Notes)</span>
            </div>
          </div>
        </div>

        <UButton
          color="gray"
          variant="ghost"
          icon="i-heroicons-plus"
          size="sm"
          class="rounded-xl hidden sm:flex text-xs font-semibold"
          @click="chatStore.createNewSession()"
        >
          New Chat
        </UButton>
      </div>

      <!-- Messages Viewport -->
      <div
        ref="messagesContainerRef"
        class="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-zinc-50/40 dark:bg-zinc-950/30"
      >
        <!-- Empty State / Suggestions when starting fresh -->
        <div
          v-if="chatStore.messages.length === 0"
          class="h-full flex flex-col items-center justify-center text-center max-w-lg mx-auto py-8"
        >
          <div class="w-14 h-14 rounded-3xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4 shadow-sm">
            <UIcon name="i-heroicons-sparkles" class="w-7 h-7" />
          </div>
          <h3 class="text-lg font-bold text-zinc-900 dark:text-white">
            สวัสดีครับ! มีอะไรให้ผมช่วยดูแลวันนี้ไหมครับ?
          </h3>
          <p class="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            ผมรับรู้ข้อมูลแผนงานในสัปดาห์นี้ และบันทึกคำศัพท์/ไลบรารีล่าสุดของคุณอยู่เสมอ สามารถถามและปรึกษาได้ทันที
          </p>

          <!-- Prompt Suggestions -->
          <div class="mt-6 w-full grid grid-cols-1 sm:grid-cols-2 gap-2 text-left">
            <button
              v-for="(suggestion, idx) in promptSuggestions"
              :key="idx"
              type="button"
              @click="sendSuggestion(suggestion.text)"
              class="p-3 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-indigo-400 dark:hover:border-indigo-600 hover:shadow-xs text-xs font-medium text-zinc-700 dark:text-zinc-300 transition-all flex items-start gap-2 group"
            >
              <UIcon :name="suggestion.icon" class="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
              <span class="group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {{ suggestion.text }}
              </span>
            </button>
          </div>
        </div>

        <!-- Chat Messages -->
        <template v-else>
          <ChatMessageBubble
            v-for="msg in chatStore.messages"
            :key="msg.id"
            :message="msg"
          />

          <!-- Loading Indicator when AI is typing -->
          <div v-if="chatStore.isSending" class="flex items-center gap-2 text-xs text-zinc-400 dark:text-zinc-500 mr-auto p-2">
            <div class="w-7 h-7 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
              <UIcon name="i-heroicons-sparkles" class="w-4 h-4 animate-spin" />
            </div>
            <span class="animate-pulse">กำลังประมวลผลบริบทและคิดคำตอบ...</span>
          </div>
        </template>
      </div>

      <!-- Input Bar -->
      <div class="p-3 sm:p-4 bg-white dark:bg-zinc-900 border-t border-zinc-200/80 dark:border-zinc-800">
        <form @submit.prevent="handleSend" class="flex items-end gap-2 max-w-4xl mx-auto">
          <div class="flex-1 relative">
            <textarea
              ref="textareaRef"
              v-model="inputContent"
              @keydown.enter.exact.prevent="handleSend"
              placeholder="พิมพ์ข้อความ... (กด Enter เพื่อส่ง, Shift + Enter เพื่อขึ้นบรรทัดใหม่)"
              rows="1"
              :disabled="chatStore.isSending"
              class="w-full resize-none max-h-32 min-h-[44px] py-2.5 px-3.5 text-xs sm:text-sm bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 rounded-2xl focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-400 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 transition-all leading-normal"
              @input="adjustTextareaHeight"
            />
          </div>

          <UButton
            type="submit"
            color="primary"
            icon="i-heroicons-paper-airplane"
            :loading="chatStore.isSending"
            :disabled="!inputContent.trim() || chatStore.isSending"
            class="rounded-2xl p-3 shrink-0 shadow-sm"
            aria-label="ส่งข้อความ"
          />
        </form>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useChatStore } from '~/stores/chatStore'
import ChatSessionList from '~/components/chat/ChatSessionList.vue'
import ChatMessageBubble from '~/components/chat/ChatMessageBubble.vue'

const chatStore = useChatStore()

const inputContent = ref('')
const textareaRef = ref<HTMLTextAreaElement | null>(null)
const messagesContainerRef = ref<HTMLDivElement | null>(null)
const isMobileSidebarOpen = ref(false)

const promptSuggestions = [
  {
    icon: 'i-heroicons-calendar-days',
    text: 'สัปดาห์นี้ฉันมีงานอะไรที่ยังไม่ได้ทำบ้าง?'
  },
  {
    icon: 'i-heroicons-language',
    text: 'ช่วยทบทวนคำศัพท์ภาษาอังกฤษที่ฉันเพิ่งบันทึกไปหน่อย'
  },
  {
    icon: 'i-heroicons-code-bracket',
    text: 'สรุปจุดเด่นของ Framework / Lib ที่ฉันเพิ่งจดไว้'
  },
  {
    icon: 'i-heroicons-light-bulb',
    text: 'ช่วยแนะนำสิ่งที่ควรโฟกัสเป็นอันดับแรกสำหรับวันนี้'
  }
]

const currentTitle = computed(() => {
  if (!chatStore.currentSessionId) return 'บทสนทนาใหม่'
  const found = chatStore.sessions.find(s => s.id === chatStore.currentSessionId)
  return found?.title || 'บทสนทนา'
})

onMounted(async () => {
  await chatStore.fetchSessions()
  scrollToBottom()
})

const scrollToBottom = () => {
  nextTick(() => {
    if (messagesContainerRef.value) {
      messagesContainerRef.value.scrollTop = messagesContainerRef.value.scrollHeight
    }
  })
}

// Watch messages changes to scroll smoothly
watch(
  () => chatStore.messages.length,
  () => {
    scrollToBottom()
  }
)

const adjustTextareaHeight = () => {
  if (textareaRef.value) {
    textareaRef.value.style.height = 'auto'
    textareaRef.value.style.height = `${Math.min(textareaRef.value.scrollHeight, 128)}px`
  }
}

const handleSend = async () => {
  const content = inputContent.value.trim()
  if (!content || chatStore.isSending) return

  inputContent.value = ''
  if (textareaRef.value) {
    textareaRef.value.style.height = 'auto'
  }

  await chatStore.sendMessage(content)
  scrollToBottom()
}

const sendSuggestion = async (text: string) => {
  inputContent.value = text
  await handleSend()
}
</script>
