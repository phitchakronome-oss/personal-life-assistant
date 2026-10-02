<template>
  <div class="space-y-6 max-w-7xl mx-auto pb-16">
    <!-- Header Section -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight flex items-center gap-2.5">
          <span>Life Timetable & Schedule</span>
          <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
            {{ plannerStore.totalScheduleCount }} คาบเวลา
          </span>
        </h1>
        <p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          จองช่วงเวลาและจัดตารางชีวิตประจำสัปดาห์ คล้ายตารางเรียน (จันทร์-ศุกร์ 08:30-17:30 ทำงาน)
        </p>
      </div>

      <!-- Actions & View Switcher -->
      <div class="flex items-center gap-2.5">
        <!-- View Mode Switcher -->
        <div class="flex items-center p-1 bg-zinc-100 dark:bg-zinc-800/80 rounded-2xl text-xs font-bold">
          <button
            type="button"
            @click="activeView = 'GRID'"
            :class="[
              'px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all',
              activeView === 'GRID'
                ? 'bg-white dark:bg-zinc-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
            ]"
          >
            <UIcon name="i-heroicons-table-cells" class="w-4 h-4" />
            ตารางรวมสัปดาห์
          </button>
          <button
            type="button"
            @click="activeView = 'TIMELINE'"
            :class="[
              'px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all',
              activeView === 'TIMELINE'
                ? 'bg-white dark:bg-zinc-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
            ]"
          >
            <UIcon name="i-heroicons-clock" class="w-4 h-4" />
            ไทม์ไลน์รายวัน
          </button>
        </div>

        <!-- Book Slot Button -->
        <UButton
          color="primary"
          icon="i-heroicons-plus"
          size="md"
          class="rounded-xl px-4 font-bold shadow-sm"
          @click="openBookModal()"
        >
          + จองช่วงเวลา
        </UButton>
      </div>
    </div>


    <!-- Loading State -->
    <div v-if="plannerStore.isLoading" class="h-96 rounded-3xl bg-zinc-100 dark:bg-zinc-800/60 animate-pulse" />

    <!-- Main View Content -->
    <template v-else>
      <!-- 1. Weekly Timetable Grid View (คล้ายตารางเรียนรวมทั้งสัปดาห์) -->
      <TimetableGrid
        v-if="activeView === 'GRID'"
        @book-slot="openBookModal()"
        @book-slot-for-day="openBookModalForDay"
        @edit-slot="openEditModal"
        @delete-slot="confirmDeleteSchedule"
      />

      <!-- 2. Daily Timeline View (ตารางเวลาละเอียดของวันที่เลือก) -->
      <DailyTimeline
        v-else
        @book-slot-for-day="openBookModalForDay"
        @edit-slot="openEditModal"
        @delete-slot="confirmDeleteSchedule"
      />
    </template>

    <!-- Book / Edit Slot Modal -->
    <BookSlotModal
      v-model="isBookModalOpen"
      :schedule-item="editingScheduleItem"
      :default-day="modalDefaultDay"
      @saved="plannerStore.fetchSchedule()"
    />

    <!-- Delete Confirmation Modal -->
    <UModal v-model="isDeleteModalOpen" :ui="{ rounded: 'rounded-2xl', width: 'sm:max-w-sm' }">
      <div class="p-5 bg-white dark:bg-zinc-900 rounded-2xl space-y-4">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-950/50 text-red-600 dark:text-red-400 flex items-center justify-center">
            <UIcon name="i-heroicons-trash" class="w-5 h-5" />
          </div>
          <div>
            <h3 class="text-sm font-bold text-zinc-900 dark:text-white">ยืนยันการลบช่วงเวลา</h3>
            <p class="text-xs text-zinc-500 dark:text-zinc-400">ต้องการยกเลิกการจองเวลานี้ในตารางหรือไม่?</p>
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
            :loading="isDeleting"
            @click="handleDeleteSchedule"
          >
            ลบ
          </UButton>
        </div>
      </div>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import { usePlannerStore } from '~/stores/plannerStore'
import type { WeeklyTaskItem } from '~/types/planner'
import TimetableGrid from '~/components/planner/TimetableGrid.vue'
import DailyTimeline from '~/components/planner/DailyTimeline.vue'
import BookSlotModal from '~/components/planner/BookSlotModal.vue'

const plannerStore = usePlannerStore()
const toast = useToast()

const activeView = ref<'GRID' | 'TIMELINE'>('GRID')

const isBookModalOpen = ref(false)
const editingScheduleItem = ref<WeeklyTaskItem | null>(null)
const modalDefaultDay = ref(1)

const isDeleteModalOpen = ref(false)
const scheduleToDeleteId = ref<string | null>(null)
const isDeleting = ref(false)

onMounted(() => {
  plannerStore.fetchSchedule()
})

const openBookModal = () => {
  editingScheduleItem.value = null
  modalDefaultDay.value = plannerStore.selectedDay || 1
  isBookModalOpen.value = true
}

const openBookModalForDay = (dayId: number) => {
  editingScheduleItem.value = null
  modalDefaultDay.value = dayId
  plannerStore.selectedDay = dayId
  isBookModalOpen.value = true
}

const openEditModal = (item: WeeklyTaskItem) => {
  editingScheduleItem.value = item
  modalDefaultDay.value = item.dayOfWeek
  isBookModalOpen.value = true
}

const confirmDeleteSchedule = (id: string) => {
  scheduleToDeleteId.value = id
  isDeleteModalOpen.value = true
}

const handleDeleteSchedule = async () => {
  if (!scheduleToDeleteId.value) return

  isDeleting.value = true
  try {
    await plannerStore.deleteScheduleItem(scheduleToDeleteId.value)
    toast.add({
      title: 'ลบช่วงเวลาสำเร็จ',
      color: 'green'
    })
    isDeleteModalOpen.value = false
  } catch (error: any) {
    toast.add({
      title: 'เกิดข้อผิดพลาด',
      description: error.data?.statusMessage || 'ไม่สามารถลบได้',
      color: 'red'
    })
  } finally {
    isDeleting.value = false
    scheduleToDeleteId.value = null
  }
}
</script>
