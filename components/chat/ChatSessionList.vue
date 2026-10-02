<template>
  <div class="flex flex-col h-full">
    <!-- New Chat Button -->
    <div class="p-3 border-b border-zinc-200/80 dark:border-zinc-800">
      <UButton
        block
        color="primary"
        icon="i-heroicons-plus"
        class="rounded-xl font-semibold shadow-xs"
        @click="handleNewChat"
      >
        เริ่มบทสนทนาใหม่
      </UButton>
    </div>

    <!-- Sessions List -->
    <div class="flex-1 overflow-y-auto p-2 space-y-1">
      <div v-if="chatStore.isLoadingSessions" class="space-y-2 p-2">
        <div v-for="i in 4" :key="i" class="h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 animate-pulse" />
      </div>

      <div
        v-else-if="chatStore.sessions.length === 0"
        class="p-6 text-center text-xs text-zinc-400 dark:text-zinc-500"
      >
        <UIcon name="i-heroicons-chat-bubble-left-ellipsis" class="w-8 h-8 mx-auto mb-2 opacity-40" />
        ยังไม่มีประวัติการสนทนา
      </div>

      <div
        v-for="session in chatStore.sessions"
        :key="session.id"
        :class="[
          'group flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-colors text-xs font-medium',
          chatStore.currentSessionId === session.id
            ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 font-semibold'
            : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
        ]"
        @click="chatStore.selectSession(session.id)"
      >
        <div class="flex items-center gap-2 min-w-0 flex-1 pr-2">
          <UIcon name="i-heroicons-chat-bubble-bottom-center-text" class="w-4 h-4 shrink-0 text-zinc-400" />
          <span class="truncate">{{ session.title }}</span>
        </div>

        <button
          type="button"
          @click.stop="confirmDelete(session.id)"
          class="opacity-0 group-hover:opacity-100 p-1 text-zinc-400 hover:text-red-500 rounded-md transition-opacity"
          title="ลบบทสนทนา"
        >
          <UIcon name="i-heroicons-trash" class="w-3.5 h-3.5" />
        </button>
      </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <UModal v-model="isDeleteModalOpen" :ui="{ rounded: 'rounded-2xl', width: 'sm:max-w-sm' }">
      <div class="p-5 bg-white dark:bg-zinc-900 rounded-2xl space-y-4">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-950/50 text-red-600 dark:text-red-400 flex items-center justify-center">
            <UIcon name="i-heroicons-trash" class="w-5 h-5" />
          </div>
          <div>
            <h3 class="text-sm font-bold text-zinc-900 dark:text-white">ลบบทสนทนา</h3>
            <p class="text-xs text-zinc-500 dark:text-zinc-400">ต้องการลบประวัติการสนทนานี้หรือไม่?</p>
          </div>
        </div>

        <div class="flex justify-end gap-2 pt-2">
          <UButton
            color="gray"
            variant="ghost"
            size="sm"
            class="rounded-xl"
            @click="isDeleteModalOpen = false"
          >
            ยกเลิก
          </UButton>
          <UButton
            color="red"
            size="sm"
            class="rounded-xl px-4"
            @click="handleDelete"
          >
            ลบ
          </UButton>
        </div>
      </div>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import { useChatStore } from '~/stores/chatStore'

const chatStore = useChatStore()

const isDeleteModalOpen = ref(false)
const sessionToDeleteId = ref<string | null>(null)

const handleNewChat = () => {
  chatStore.createNewSession()
}

const confirmDelete = (id: string) => {
  sessionToDeleteId.value = id
  isDeleteModalOpen.value = true
}

const handleDelete = async () => {
  if (!sessionToDeleteId.value) return
  await chatStore.deleteSession(sessionToDeleteId.value)
  isDeleteModalOpen.value = false
  sessionToDeleteId.value = null
}
</script>
