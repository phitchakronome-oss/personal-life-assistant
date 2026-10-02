<template>
  <div class="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-3xl p-5 shadow-sm space-y-4">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <!-- Week Title & Dates -->
      <div class="flex items-center gap-3">
        <div class="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shadow-sm">
          <UIcon name="i-heroicons-calendar" class="w-6 h-6" />
        </div>
        <div>
          <div class="flex items-center gap-2">
            <h2 class="text-xl font-bold text-zinc-900 dark:text-white">
              สัปดาห์ที่ {{ weekNumber }}
            </h2>
            <span
              v-if="plannerStore.isCurrentWeek"
              class="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
            >
              สัปดาห์ปัจจุบัน
            </span>
          </div>
          <p class="text-sm text-zinc-500 dark:text-zinc-400 font-medium">
            {{ formattedWeekRange }}
          </p>
        </div>
      </div>

      <!-- Navigation buttons -->
      <div class="flex items-center gap-2 self-start sm:self-auto">
        <UButton
          icon="i-heroicons-chevron-left"
          color="gray"
          variant="soft"
          class="rounded-xl"
          aria-label="สัปดาห์ก่อนหน้า"
          @click="plannerStore.prevWeek()"
        />
        <UButton
          v-if="!plannerStore.isCurrentWeek"
          color="gray"
          variant="ghost"
          size="sm"
          class="rounded-xl px-3 font-semibold"
          @click="plannerStore.goToThisWeek()"
        >
          กลับมาสัปดาห์นี้
        </UButton>
        <UButton
          icon="i-heroicons-chevron-right"
          color="gray"
          variant="soft"
          class="rounded-xl"
          aria-label="สัปดาห์ถัดไป"
          @click="plannerStore.nextWeek()"
        />
      </div>
    </div>

    <!-- Progress Overview Bar -->
    <div class="pt-2 border-t border-zinc-100 dark:border-zinc-800">
      <div class="flex items-center justify-between text-xs font-semibold mb-1.5">
        <span class="text-zinc-600 dark:text-zinc-300 flex items-center gap-1.5">
          <UIcon name="i-heroicons-check-badge" class="w-4 h-4 text-indigo-500" />
          ความคืบหน้ารายสัปดาห์
        </span>
        <span class="text-indigo-600 dark:text-indigo-400">
          {{ plannerStore.completedCount }} / {{ plannerStore.totalCount }} งานสำเร็จ ({{ plannerStore.progressPercent }}%)
        </span>
      </div>

      <!-- Progress Track -->
      <div class="w-full h-3 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden p-0.5">
        <div
          class="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full transition-all duration-500 ease-out"
          :style="{ width: `${plannerStore.progressPercent}%` }"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import dayjs from 'dayjs'
import isoWeek from 'dayjs/plugin/isoWeek'
import 'dayjs/locale/th'
import { usePlannerStore } from '~/stores/plannerStore'

dayjs.extend(isoWeek)
dayjs.locale('th')

const plannerStore = usePlannerStore()

const weekNumber = computed(() => {
  return plannerStore.weekNumber
})

const formattedWeekRange = computed(() => {
  const start = dayjs(plannerStore.weekStartDate)
  const end = dayjs(plannerStore.weekEndDate)
  return `${start.format('D MMM')} - ${end.format('D MMM YYYY')}`
})
</script>
