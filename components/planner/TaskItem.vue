<template>
  <div
    :class="[
      'group flex items-start gap-2.5 p-2.5 rounded-xl border transition-all duration-200',
      task.isCompleted
        ? 'bg-zinc-50/70 dark:bg-zinc-900/40 border-zinc-200/50 dark:border-zinc-800/40 opacity-70'
        : 'bg-white dark:bg-zinc-800/70 border-zinc-200/80 dark:border-zinc-700/80 hover:border-indigo-300 dark:hover:border-indigo-600 shadow-xs'
    ]"
  >
    <!-- Checkbox button -->
    <button
      type="button"
      @click="handleToggle"
      :class="[
        'mt-0.5 w-5 h-5 rounded-lg border flex items-center justify-center transition-colors shrink-0',
        task.isCompleted
          ? 'bg-emerald-500 border-emerald-500 text-white'
          : 'border-zinc-300 dark:border-zinc-600 hover:border-indigo-500 bg-white dark:bg-zinc-800'
      ]"
      :aria-label="task.isCompleted ? 'Mark as incomplete' : 'Mark as complete'"
    >
      <UIcon v-if="task.isCompleted" name="i-heroicons-check" class="w-3.5 h-3.5 stroke-[3]" />
    </button>

    <!-- Task Content or Inline Edit -->
    <div class="flex-1 min-w-0">
      <div v-if="isEditing" class="flex items-center gap-1.5">
        <input
          ref="editInputRef"
          v-model="editedContent"
          @keydown.enter="saveEdit"
          @keydown.esc="cancelEdit"
          class="w-full text-xs font-medium px-2 py-1 bg-zinc-100 dark:bg-zinc-700 border border-indigo-400 rounded-lg focus:outline-none text-zinc-900 dark:text-white"
        />
        <button
          type="button"
          @click="saveEdit"
          class="p-1 rounded-md text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950"
          title="บันทึก"
        >
          <UIcon name="i-heroicons-check" class="w-4 h-4" />
        </button>
        <button
          type="button"
          @click="cancelEdit"
          class="p-1 rounded-md text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-700"
          title="ยกเลิก"
        >
          <UIcon name="i-heroicons-x-mark" class="w-4 h-4" />
        </button>
      </div>

      <p
        v-else
        :class="[
          'text-xs font-medium break-words leading-relaxed select-none cursor-pointer',
          task.isCompleted
            ? 'line-through text-zinc-400 dark:text-zinc-500'
            : 'text-zinc-800 dark:text-zinc-200'
        ]"
        @click="handleToggle"
      >
        {{ task.content }}
      </p>
    </div>

    <!-- Actions (Edit / Delete) -->
    <div v-if="!isEditing" class="opacity-0 group-hover:opacity-100 flex items-center gap-0.5 transition-opacity shrink-0">
      <button
        type="button"
        @click="startEdit"
        class="p-1 text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-md transition-colors"
        title="แก้ไขข้อความ"
      >
        <UIcon name="i-heroicons-pencil" class="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        @click="$emit('delete', task.id)"
        class="p-1 text-zinc-400 hover:text-red-600 dark:hover:text-red-400 rounded-md transition-colors"
        title="ลบงาน"
      >
        <UIcon name="i-heroicons-trash" class="w-3.5 h-3.5" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { WeeklyTaskItem } from '~/types/planner'
import { usePlannerStore } from '~/stores/plannerStore'

const props = defineProps<{
  task: WeeklyTaskItem
}>()

const emit = defineEmits<{
  (e: 'delete', id: string): void
}>()

const plannerStore = usePlannerStore()

const isEditing = ref(false)
const editedContent = ref('')
const editInputRef = ref<HTMLInputElement | null>(null)

const handleToggle = () => {
  plannerStore.toggleTask(props.task)
}

const startEdit = () => {
  editedContent.value = props.task.content
  isEditing.value = true
  nextTick(() => {
    editInputRef.value?.focus()
  })
}

const saveEdit = async () => {
  if (editedContent.value.trim() && editedContent.value.trim() !== props.task.content) {
    await plannerStore.updateTaskContent(props.task.id, editedContent.value.trim())
  }
  isEditing.value = false
}

const cancelEdit = () => {
  isEditing.value = false
}
</script>
