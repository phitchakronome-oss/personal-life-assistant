<template>
  <div class="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-3xl p-5 sm:p-7 shadow-sm space-y-6">
    <!-- Day Selector Pills (จันทร์ - อาทิตย์) -->
    <div class="flex items-center gap-1.5 p-1.5 bg-zinc-100 dark:bg-zinc-800/80 rounded-2xl overflow-x-auto">
      <button
        v-for="day in daysConfig"
        :key="day.id"
        type="button"
        @click="plannerStore.selectDay(day.id)"
        :class="[
          'flex-1 min-w-[90px] py-2.5 px-3 rounded-xl text-xs font-bold text-center transition-all flex items-center justify-center gap-1.5 whitespace-nowrap',
          plannerStore.selectedDay === day.id
            ? 'bg-white dark:bg-zinc-700 text-indigo-600 dark:text-indigo-300 shadow-sm'
            : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
        ]"
      >
        <span class="w-2 h-2 rounded-full shrink-0" :class="day.accentBg" />
        <span>{{ day.name }}</span>
        <span
          v-if="day.id === plannerStore.todayDayOfWeek"
          class="text-[9px] px-1 py-0.2 rounded-md bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 font-extrabold"
        >
          วันนี้
        </span>
      </button>
    </div>

    <!-- Day Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-100 dark:border-zinc-800">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-sm">
          <UIcon name="i-heroicons-calendar" class="w-5 h-5" />
        </div>
        <div>
          <h3 class="text-lg sm:text-xl font-extrabold text-zinc-900 dark:text-white flex items-center gap-2">
            <span>ตารางเวลา {{ currentDayName }}</span>
            <span
              v-if="plannerStore.selectedDay === plannerStore.todayDayOfWeek"
              class="px-2.5 py-0.5 text-xs font-bold rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
            >
              วันนี้
            </span>
          </h3>
          <p class="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
            มีทั้งหมด {{ plannerStore.selectedDaySchedule.length }} ช่วงเวลาที่บันทึกไว้
          </p>
        </div>
      </div>

      <div class="flex items-center gap-2">
        <UButton
          icon="i-heroicons-arrow-left"
          color="gray"
          variant="soft"
          size="sm"
          class="rounded-xl px-3 text-xs font-semibold"
          @click="plannerStore.prevDay()"
        >
          วันก่อนหน้า
        </UButton>
        <UButton
          trailing-icon="i-heroicons-arrow-right"
          color="gray"
          variant="soft"
          size="sm"
          class="rounded-xl px-3 text-xs font-semibold"
          @click="plannerStore.nextDay()"
        >
          วันถัดไป
        </UButton>
        <UButton
          color="primary"
          icon="i-heroicons-plus"
          size="sm"
          class="rounded-xl px-3.5 font-bold shadow-xs"
          @click="$emit('book-slot-for-day', plannerStore.selectedDay)"
        >
          + จองเวลาเพิ่ม
        </UButton>
      </div>
    </div>

    <!-- Empty State -->
    <div
      v-if="plannerStore.selectedDaySchedule.length === 0"
      class="py-16 text-center rounded-2xl bg-zinc-50/50 dark:bg-zinc-800/30 border border-dashed border-zinc-200 dark:border-zinc-700/80 p-6"
    >
      <div class="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-800 text-zinc-400 mx-auto flex items-center justify-center mb-3">
        <UIcon name="i-heroicons-clock" class="w-6 h-6" />
      </div>
      <h4 class="text-sm font-bold text-zinc-800 dark:text-zinc-200">
        ยังไม่มีการจองช่วงเวลาสำหรับ{{ currentDayName }}
      </h4>
      <p class="text-xs text-zinc-500 dark:text-zinc-400 mt-1 max-w-sm mx-auto">
        คลิกปุ่มด้านล่างเพื่อเริ่มกำหนดเวลาเรียน ทำงาน หรือกิจกรรมสำหรับวันนี้
      </p>
      <div class="mt-4">
        <UButton
          color="primary"
          icon="i-heroicons-plus"
          class="rounded-xl px-4 text-xs font-bold"
          @click="$emit('book-slot-for-day', plannerStore.selectedDay)"
        >
          จองช่วงเวลานี้
        </UButton>
      </div>
    </div>

    <!-- Structured Schedule Table (ตารางย่อยรายวันแบบสะอาดตา) -->
    <div v-else class="overflow-x-auto rounded-2xl border border-zinc-200/80 dark:border-zinc-800">
      <table class="w-full text-left border-collapse text-sm">
        <thead>
          <tr class="bg-zinc-50 dark:bg-zinc-800/80 border-b border-zinc-200/80 dark:border-zinc-800 text-xs font-bold text-zinc-500 dark:text-zinc-400">
            <th class="py-3 px-4 w-40">ช่วงเวลา</th>
            <th class="py-3 px-4">กิจกรรม / คาบเวลา</th>
            <th class="py-3 px-4 w-32">หมวดหมู่</th>
            <th class="py-3 px-4 w-28 text-right">จัดการ</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-zinc-100 dark:divide-zinc-800/80">
          <tr
            v-for="item in plannerStore.selectedDaySchedule"
            :key="item.id"
            class="hover:bg-zinc-50/70 dark:hover:bg-zinc-800/40 transition-colors group"
          >
            <!-- Time Column -->
            <td class="py-3.5 px-4 font-mono font-extrabold text-xs text-zinc-900 dark:text-zinc-100">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800">
                <UIcon name="i-heroicons-clock" class="w-3.5 h-3.5 text-indigo-500" />
                {{ item.startTime || '—' }} - {{ item.endTime || '—' }}
              </span>
            </td>

            <!-- Activity Content Column -->
            <td class="py-3.5 px-4 font-bold text-zinc-800 dark:text-zinc-200">
              <div class="flex items-center gap-2">
                <span>{{ getCategoryIcon(item.category) }}</span>
                <span>{{ item.content }}</span>
              </div>
            </td>

            <!-- Category Badge Column -->
            <td class="py-3.5 px-4">
              <span
                :class="[
                  'text-[11px] font-bold px-2.5 py-1 rounded-lg inline-block',
                  getCategoryBadgeClass(item.category)
                ]"
              >
                {{ getCategoryLabel(item.category) }}
              </span>
            </td>

            <!-- Actions Column -->
            <td class="py-3.5 px-4 text-right">
              <div class="flex items-center justify-end gap-1">
                <UButton
                  icon="i-heroicons-pencil-square"
                  size="xs"
                  color="gray"
                  variant="ghost"
                  class="rounded-lg hover:text-indigo-600"
                  aria-label="แก้ไข"
                  @click="$emit('edit-slot', item)"
                />
                <UButton
                  icon="i-heroicons-trash"
                  size="xs"
                  color="gray"
                  variant="ghost"
                  class="rounded-lg hover:text-red-600"
                  aria-label="ลบ"
                  @click="$emit('delete-slot', item.id)"
                />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { usePlannerStore } from '~/stores/plannerStore'
import type { WeeklyTaskItem } from '~/types/planner'

defineEmits<{
  (e: 'book-slot-for-day', dayId: number): void
  (e: 'edit-slot', item: WeeklyTaskItem): void
  (e: 'delete-slot', id: string): void
}>()

const plannerStore = usePlannerStore()

const daysConfig = [
  { id: 1, name: 'วันจันทร์', accentBg: 'bg-amber-400' },
  { id: 2, name: 'วันอังคาร', accentBg: 'bg-pink-400' },
  { id: 3, name: 'วันพุธ', accentBg: 'bg-emerald-400' },
  { id: 4, name: 'วันพฤหัสบดี', accentBg: 'bg-orange-400' },
  { id: 5, name: 'วันศุกร์', accentBg: 'bg-blue-400' },
  { id: 6, name: 'วันเสาร์', accentBg: 'bg-purple-400' },
  { id: 7, name: 'วันอาทิตย์', accentBg: 'bg-red-400' }
]

const currentDayName = computed(() => {
  const found = daysConfig.find(d => d.id === plannerStore.selectedDay)
  return found?.name || `วัน ${plannerStore.selectedDay}`
})

const getCategoryIcon = (cat?: string | null) => {
  switch (cat) {
    case 'WORK': return '💼'
    case 'STUDY': return '📚'
    case 'EXERCISE': return '🏃'
    case 'PERSONAL': return '☕'
    default: return '⏰'
  }
}

const getCategoryLabel = (cat?: string | null) => {
  switch (cat) {
    case 'WORK': return 'ทำงาน'
    case 'STUDY': return 'การเรียนรู้'
    case 'EXERCISE': return 'ออกกำลังกาย'
    case 'PERSONAL': return 'เวลาส่วนตัว'
    default: return 'กิจวัตร'
  }
}

const getCategoryBadgeClass = (cat?: string | null) => {
  switch (cat) {
    case 'WORK':
      return 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
    case 'STUDY':
      return 'bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300'
    case 'EXERCISE':
      return 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
    case 'PERSONAL':
      return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
    default:
      return 'bg-zinc-100 text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300'
  }
}
</script>
