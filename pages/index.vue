<template>
  <div class="space-y-8 max-w-7xl mx-auto pb-16">
    <!-- Hero Welcome Banner -->
    <div class="relative overflow-hidden p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 text-white shadow-lg">
      <div class="relative z-10 max-w-2xl">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/15 backdrop-blur-md text-indigo-100 mb-4 border border-white/10">
          <UIcon name="i-heroicons-sparkles" class="w-3.5 h-3.5" />
          Personal Life Assistant
        </span>
        <h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
          สวัสดีครับ! พร้อมเริ่มต้นวันที่ยอดเยี่ยมหรือยัง? ✨
        </h1>
        <p class="mt-3 text-sm sm:text-base text-indigo-100/90 leading-relaxed">
          ติดตามสิ่งที่ต้องทำในสัปดาห์นี้ จดจำคำศัพท์และเทคโนโลยีใหม่ พร้อมปรึกษา AI ผู้ช่วยส่วนตัวที่เข้าใจทุกความคืบหน้าของคุณ
        </p>

        <div class="mt-6 flex flex-wrap gap-3">
          <UButton
            to="/chat"
            icon="i-heroicons-chat-bubble-left-right"
            size="md"
            class="rounded-xl px-4 py-2.5 font-bold bg-white text-indigo-700 hover:bg-indigo-50 shadow-md"
          >
            คุยกับ AI Assistant
          </UButton>
          <UButton
            to="/planner"
            icon="i-heroicons-calendar-days"
            size="md"
            variant="ghost"
            class="rounded-xl px-4 py-2.5 font-semibold text-white hover:bg-white/15"
          >
            เปิด Weekly Planner
          </UButton>
        </div>
      </div>

      <!-- Decorative abstract circles -->
      <div class="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-white/5 blur-2xl pointer-events-none" />
      <div class="absolute right-20 -bottom-20 w-64 h-64 rounded-full bg-purple-500/20 blur-xl pointer-events-none" />
    </div>

    <!-- Quick Overview Metric Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <!-- Planner Card -->
      <NuxtLink
        to="/planner"
        class="group p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-xs hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-200 flex flex-col justify-between"
      >
        <div>
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <UIcon name="i-heroicons-calendar-days" class="w-6 h-6" />
            </div>
            <UIcon name="i-heroicons-arrow-up-right" class="w-5 h-5 text-zinc-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </div>
          <h2 class="text-lg font-bold text-zinc-900 dark:text-white">Life Schedule</h2>
          <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            ตารางชีวิตประจำสัปดาห์ (วันจันทร์ - อาทิตย์)
          </p>

          <div class="mt-4 p-3 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50 space-y-1">
            <div class="flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300">
              <UIcon name="i-heroicons-briefcase" class="w-4 h-4" />
              <span>ทำงาน: จันทร์ - ศุกร์ 08:30 - 17:30</span>
            </div>
            <p class="text-[11px] text-zinc-500 dark:text-zinc-400">
              บันทึกไว้แล้ว {{ plannerStore.totalScheduleCount }} ช่วงกิจกรรมในสัปดาห์
            </p>
          </div>
        </div>

        <div class="mt-6 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500">
          <span>7 วันในสัปดาห์</span>
          <span class="font-semibold text-indigo-600 dark:text-indigo-400 group-hover:underline">เปิดดูตารางชีวิต &rarr;</span>
        </div>
      </NuxtLink>

      <!-- Notes Card -->
      <NuxtLink
        to="/notes"
        class="group p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-xs hover:shadow-md hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-200 flex flex-col justify-between"
      >
        <div>
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <UIcon name="i-heroicons-book-open" class="w-6 h-6" />
            </div>
            <UIcon name="i-heroicons-arrow-up-right" class="w-5 h-5 text-zinc-400 group-hover:text-purple-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </div>
          <h2 class="text-lg font-bold text-zinc-900 dark:text-white">Notes & Vocab</h2>
          <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            คลังคำศัพท์และเฟรมเวิร์คที่กำลังเรียนรู้
          </p>

          <div class="mt-4 grid grid-cols-2 gap-2">
            <div class="p-2.5 rounded-xl bg-purple-50/70 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900/50">
              <p class="text-[11px] text-purple-600 dark:text-purple-300 font-semibold">Vocabulary</p>
              <p class="text-lg font-extrabold text-purple-900 dark:text-purple-100">{{ notesStore.vocabularyCount }}</p>
            </div>
            <div class="p-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/50">
              <p class="text-[11px] text-emerald-600 dark:text-emerald-300 font-semibold">Framework</p>
              <p class="text-lg font-extrabold text-emerald-900 dark:text-emerald-100">{{ notesStore.frameworkCount }}</p>
            </div>
          </div>
        </div>

        <div class="mt-6 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500">
          <span>รวม {{ notesStore.notes.length }} บันทึก</span>
          <span class="font-semibold text-purple-600 dark:text-purple-400 group-hover:underline">เปิดดูโน้ต &rarr;</span>
        </div>
      </NuxtLink>

      <!-- AI Assistant Card -->
      <NuxtLink
        to="/chat"
        class="group p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-xs hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-200 flex flex-col justify-between sm:col-span-2 lg:col-span-1"
      >
        <div>
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 text-white flex items-center justify-center shadow-sm">
              <UIcon name="i-heroicons-sparkles" class="w-6 h-6" />
            </div>
            <UIcon name="i-heroicons-arrow-up-right" class="w-5 h-5 text-zinc-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </div>
          <h2 class="text-lg font-bold text-zinc-900 dark:text-white">AI Assistant</h2>
          <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            ผู้ช่วยที่รู้ทุกความเคลื่อนไหวใน Planner และ Notes ของคุณ
          </p>

          <div class="mt-4 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/60 dark:border-zinc-700/60 text-xs text-zinc-600 dark:text-zinc-300 flex items-center gap-2">
            <UIcon name="i-heroicons-check-circle" class="w-4 h-4 text-emerald-500 shrink-0" />
            <span class="truncate">บริบทพร้อมใช้งาน: Gemini 1.5 Flash</span>
          </div>
        </div>

        <div class="mt-6 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500">
          <span>พร้อมให้คำปรึกษาตลอด 24 ชม.</span>
          <span class="font-semibold text-indigo-600 dark:text-indigo-400 group-hover:underline">เปิดห้องแชท &rarr;</span>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import dayjs from 'dayjs'
import isoWeek from 'dayjs/plugin/isoWeek'
import 'dayjs/locale/th'
import { usePlannerStore } from '~/stores/plannerStore'
import { useNotesStore } from '~/stores/notesStore'

dayjs.extend(isoWeek)
dayjs.locale('th')

const plannerStore = usePlannerStore()
const notesStore = useNotesStore()

onMounted(async () => {
  await Promise.all([
    plannerStore.fetchSchedule(),
    notesStore.fetchNotes()
  ])
})
</script>
