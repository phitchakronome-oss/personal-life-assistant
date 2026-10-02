<template>
  <div class="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-3xl p-5 shadow-sm space-y-3">
    <!-- Header info (No task progress bar) -->
    <div class="flex items-center justify-between pb-1">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
          <UIcon name="i-heroicons-clock" class="w-4 h-4" />
        </div>
        <div>
          <h2 class="text-sm font-bold text-zinc-900 dark:text-white">
            ตารางชีวิตประจำสัปดาห์ (วันจันทร์ - วันอาทิตย์)
          </h2>
          <p class="text-xs text-zinc-500 dark:text-zinc-400">
            เลือกวันเพื่อดูหรือปรับเปลี่ยนช่วงเวลาและกิจกรรมในชีวิตประจำวัน
          </p>
        </div>
      </div>

      <div class="hidden sm:flex items-center gap-1 text-xs text-zinc-400">
        <UIcon name="i-heroicons-calendar" class="w-4 h-4" />
        <span>7 วันในสัปดาห์</span>
      </div>
    </div>

    <!-- 7-Day Selector Buttons (วัน 1 - 7 ทั้งอาทิตย์) -->
    <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 pt-1">
      <button
        v-for="day in daysConfig"
        :key="day.id"
        type="button"
        @click="plannerStore.selectDay(day.id)"
        :class="[
          'flex flex-col p-3 rounded-2xl border text-left transition-all duration-200 relative group select-none',
          plannerStore.selectedDay === day.id
            ? 'bg-indigo-600 text-white border-indigo-600 shadow-md ring-2 ring-indigo-500/20'
            : 'bg-zinc-50 dark:bg-zinc-800/60 border-zinc-200/80 dark:border-zinc-700/80 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200'
        ]"
      >
        <!-- Header of day button: Day number & 'Today' badge -->
        <div class="flex items-center justify-between w-full mb-1">
          <span
            :class="[
              'text-[10px] font-bold px-1.5 py-0.2 rounded-md',
              plannerStore.selectedDay === day.id
                ? 'bg-white/20 text-white'
                : 'bg-zinc-200/70 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300'
            ]"
          >
            วัน {{ day.id }}
          </span>

          <span
            v-if="day.id === plannerStore.todayDayOfWeek"
            :class="[
              'text-[10px] font-extrabold px-1.5 py-0.5 rounded-full',
              plannerStore.selectedDay === day.id
                ? 'bg-white text-indigo-600 shadow-xs'
                : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
            ]"
          >
            วันนี้
          </span>
        </div>

        <!-- Day Name -->
        <div class="font-bold text-sm leading-tight mt-0.5 truncate">
          {{ day.name }}
        </div>

        <!-- Activity Count Pill -->
        <div class="mt-2 flex items-center gap-1">
          <span
            :class="[
              'text-[11px] font-medium px-2 py-0.5 rounded-lg flex items-center gap-1',
              plannerStore.selectedDay === day.id
                ? 'bg-white/20 text-white'
                : 'bg-zinc-200/60 dark:bg-zinc-700/60 text-zinc-600 dark:text-zinc-300'
            ]"
          >
            <UIcon name="i-heroicons-queue-list" class="w-3 h-3" />
            <span>{{ getDayActivityCount(day.id) }}</span>
          </span>
        </div>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { usePlannerStore } from '~/stores/plannerStore'

const plannerStore = usePlannerStore()

const daysConfig = [
  { id: 1, name: 'วันจันทร์' },
  { id: 2, name: 'วันอังคาร' },
  { id: 3, name: 'วันพุธ' },
  { id: 4, name: 'วันพฤหัสบดี' },
  { id: 5, name: 'วันศุกร์' },
  { id: 6, name: 'วันเสาร์' },
  { id: 7, name: 'วันอาทิตย์' }
]

const getDayActivityCount = (dayId: number) => {
  const items = plannerStore.scheduleByDay[dayId] || []
  if (items.length === 0) return 'ยังไม่มีกำหนด'
  return `${items.length} กิจกรรม`
}
</script>
