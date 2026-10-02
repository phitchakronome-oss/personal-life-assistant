<template>
  <div
    :class="[
      'flex flex-col bg-white dark:bg-zinc-900 border rounded-2xl p-4 shadow-sm min-h-[380px] transition-all',
      isToday
        ? 'border-indigo-500/80 dark:border-indigo-400 ring-2 ring-indigo-500/10'
        : 'border-zinc-200/80 dark:border-zinc-800'
    ]"
  >
    <!-- Day Header -->
    <div class="flex items-center justify-between pb-3 mb-3 border-b border-zinc-100 dark:border-zinc-800">
      <div>
        <div class="flex items-center gap-1.5">
          <h3 class="font-bold text-sm text-zinc-900 dark:text-white">
            {{ dayName }}
          </h3>
          <span
            v-if="isToday"
            class="px-1.5 py-0.5 text-[10px] font-bold rounded-md bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
          >
            วันนี้
          </span>
        </div>
        <p class="text-xs text-zinc-400 dark:text-zinc-500 font-medium">
          {{ formattedDate }}
        </p>
      </div>

      <!-- Count Badge -->
      <span
        v-if="tasks.length > 0"
        :class="[
          'text-xs font-semibold px-2 py-0.5 rounded-full',
          completedCount === tasks.length
            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
            : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
        ]"
      >
        {{ completedCount }}/{{ tasks.length }}
      </span>
    </div>

    <!-- Task List -->
    <div class="flex-1 space-y-2 overflow-y-auto max-h-[420px] pr-0.5">
      <div v-if="tasks.length === 0" class="h-28 flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-600 text-xs italic">
        <UIcon name="i-heroicons-clipboard-document-check" class="w-6 h-6 mb-1 opacity-40" />
        ไม่มีงานที่กำหนดไว้
      </div>

      <TaskItem
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @delete="$emit('delete-task', $event)"
      />
    </div>

    <!-- Quick Add Task for this Day -->
    <div class="mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800">
      <form @submit.prevent="handleAddTask" class="relative flex items-center">
        <input
          v-model="newTaskContent"
          placeholder="+ เพิ่มงานในวันนี้..."
          class="w-full text-xs py-2 pl-2.5 pr-8 bg-zinc-50 dark:bg-zinc-800/70 border border-zinc-200/80 dark:border-zinc-700/80 rounded-xl focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-400 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
          :disabled="isSubmitting"
        />
        <button
          v-if="newTaskContent.trim()"
          type="submit"
          :disabled="isSubmitting"
          class="absolute right-1.5 p-1 rounded-lg text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950"
        >
          <UIcon name="i-heroicons-paper-airplane" class="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import dayjs from 'dayjs'
import isoWeek from 'dayjs/plugin/isoWeek'
import type { WeeklyTaskItem } from '~/types/planner'
import { usePlannerStore } from '~/stores/plannerStore'
import TaskItem from '~/components/planner/TaskItem.vue'

dayjs.extend(isoWeek)

const props = defineProps<{
  dayOfWeek: number // 1 (Mon) to 7 (Sun)
  tasks: WeeklyTaskItem[]
}>()

defineEmits<{
  (e: 'delete-task', id: string): void
}>()

const plannerStore = usePlannerStore()
const toast = useToast()

const newTaskContent = ref('')
const isSubmitting = ref(false)

const dayNames = ['', 'วันจันทร์', 'วันอังคาร', 'วันพุธ', 'วันพฤหัสบดี', 'วันศุกร์', 'วันเสาร์', 'วันอาทิตย์']
const dayName = computed(() => dayNames[props.dayOfWeek] || `วัน ${props.dayOfWeek}`)

const targetDate = computed(() => {
  // props.dayOfWeek is 1 for Mon, 7 for Sun
  return dayjs(plannerStore.weekStartDate).isoWeekday(props.dayOfWeek)
})

const formattedDate = computed(() => {
  return targetDate.value.format('D MMM')
})

const isToday = computed(() => {
  return targetDate.value.isSame(dayjs(), 'day')
})

const completedCount = computed(() => {
  return props.tasks.filter(t => t.isCompleted).length
})

const handleAddTask = async () => {
  if (!newTaskContent.value.trim() || isSubmitting.value) return

  isSubmitting.value = true
  try {
    await plannerStore.createTask(newTaskContent.value.trim(), props.dayOfWeek)
    newTaskContent.value = ''
  } catch (error: any) {
    toast.add({
      title: 'เกิดข้อผิดพลาด',
      description: error.data?.statusMessage || 'ไม่สามารถเพิ่มงานได้',
      color: 'red'
    })
  } finally {
    isSubmitting.value = false
  }
}
</script>
