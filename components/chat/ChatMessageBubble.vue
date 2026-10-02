<template>
  <div
    :class="[
      'flex gap-3 max-w-3xl',
      message.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
    ]"
  >
    <!-- Avatar Icon -->
    <div
      :class="[
        'w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-xs mt-0.5',
        message.role === 'user'
          ? 'bg-zinc-800 text-white dark:bg-zinc-700'
          : 'bg-indigo-600 dark:bg-indigo-500 text-white'
      ]"
    >
      <UIcon
        :name="message.role === 'user' ? 'i-heroicons-user' : 'i-heroicons-sparkles'"
        class="w-4 h-4"
      />
    </div>

    <!-- Bubble Content -->
    <div
      :class="[
        'rounded-2xl px-4 py-3 text-sm transition-all',
        message.role === 'user'
          ? 'bg-indigo-600 text-white rounded-tr-sm shadow-sm'
          : 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 rounded-tl-sm border border-zinc-200/80 dark:border-zinc-800 shadow-xs'
      ]"
    >
      <!-- User message text -->
      <div v-if="message.role === 'user'" class="whitespace-pre-wrap leading-relaxed">
        {{ message.content }}
      </div>

      <!-- Assistant message with Markdown formatting -->
      <div
        v-else
        class="prose prose-sm dark:prose-invert max-w-none leading-relaxed break-words"
        v-html="renderedMarkdown"
      />

      <!-- Timestamp -->
      <div
        :class="[
          'text-[10px] mt-1.5 font-medium',
          message.role === 'user' ? 'text-indigo-200 text-right' : 'text-zinc-400 dark:text-zinc-500'
        ]"
      >
        {{ formattedTime }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { marked } from 'marked'
import dayjs from 'dayjs'
import type { ChatMessageItem } from '~/types/chat'

const props = defineProps<{
  message: ChatMessageItem
}>()

const renderedMarkdown = computed(() => {
  if (props.message.role !== 'assistant') return ''
  try {
    return marked.parse(props.message.content)
  } catch {
    return props.message.content
  }
})

const formattedTime = computed(() => {
  return dayjs(props.message.createdAt).format('HH:mm')
})
</script>
