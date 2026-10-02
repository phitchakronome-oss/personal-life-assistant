<template>
  <div class="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group">
    <div>
      <!-- Header: Category badge & Actions -->
      <div class="flex items-center justify-between mb-3">
        <span
          :class="[
            'inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold tracking-wide',
            getCategoryBadgeClass(note.category)
          ]"
        >
          <UIcon
            :name="getCategoryIcon(note.category)"
            class="w-3.5 h-3.5"
          />
          {{ getCategoryLabel(note.category) }}
        </span>

        <div class="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
          <UButton
            icon="i-heroicons-pencil-square"
            size="xs"
            color="gray"
            variant="ghost"
            class="rounded-lg hover:text-indigo-600 dark:hover:text-indigo-400"
            aria-label="แก้ไขโน้ต"
            @click="$emit('edit', note)"
          />
          <UButton
            icon="i-heroicons-trash"
            size="xs"
            color="gray"
            variant="ghost"
            class="rounded-lg hover:text-red-600 dark:hover:text-red-400"
            aria-label="ลบโน้ต"
            @click="$emit('delete', note.id)"
          />
        </div>
      </div>

      <!-- Title -->
      <h3
        class="text-lg font-bold text-zinc-900 dark:text-white cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        @click="$emit('edit', note)"
      >
        {{ note.title }}
      </h3>

      <!-- Content Preview -->
      <div class="mt-2 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3">
        <div v-if="plainSnippet" class="prose prose-sm dark:prose-invert">
          {{ plainSnippet }}
        </div>
        <p v-else class="italic text-zinc-400 dark:text-zinc-500 text-xs">
          ยังไม่มีเนื้อหารายละเอียด (กดเพื่อเพิ่มเนื้อหา)
        </p>
      </div>
    </div>

    <div class="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-end text-xs text-zinc-400 dark:text-zinc-500">
      <!-- Updated Date -->
      <div class="flex items-center gap-1">
        <UIcon name="i-heroicons-clock" class="w-3.5 h-3.5" />
        <span>{{ formattedDate }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import 'dayjs/locale/th'
import type { NoteItem } from '~/types/note'

dayjs.extend(relativeTime)
dayjs.locale('th')

const props = defineProps<{
  note: NoteItem
}>()

defineEmits<{
  (e: 'edit', note: NoteItem): void
  (e: 'delete', id: string): void
}>()

// Strip HTML tags for clean card preview
const plainSnippet = computed(() => {
  if (!props.note.content) return ''
  return props.note.content
    .replace(/<[^>]*>?/gm, ' ')
    .replace(/\s+/g, ' ')
    .trim()
})

const formattedDate = computed(() => {
  return dayjs(props.note.updatedAt).fromNow()
})

const getCategoryBadgeClass = (cat: string) => {
  switch (cat) {
    case 'VOCABULARY':
      return 'bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300'
    case 'FRAMEWORK':
      return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
    case 'LIBRARY':
      return 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
    default:
      return 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
  }
}

const getCategoryIcon = (cat: string) => {
  switch (cat) {
    case 'VOCABULARY':
      return 'i-heroicons-language'
    case 'FRAMEWORK':
      return 'i-heroicons-cube-transparent'
    case 'LIBRARY':
      return 'i-heroicons-rectangle-stack'
    default:
      return 'i-heroicons-document-text'
  }
}

const getCategoryLabel = (cat: string) => {
  switch (cat) {
    case 'VOCABULARY':
      return 'Vocabulary'
    case 'FRAMEWORK':
      return 'Framework'
    case 'LIBRARY':
      return 'Library'
    default:
      return cat
  }
}
</script>
