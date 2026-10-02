<template>
  <div class="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
    <!-- Header of Timetable -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-100 dark:border-zinc-800">
      <div class="flex items-center gap-2.5">
        <div class="w-9 h-9 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
          <UIcon name="i-heroicons-table-cells" class="w-5 h-5" />
        </div>
        <div>
          <h3 class="text-base font-bold text-zinc-900 dark:text-white">
            ตารางเรียน & ตารางชีวิตประจำสัปดาห์ (Weekly Timetable)
          </h3>
          <p class="text-xs text-zinc-500 dark:text-zinc-400">
            แสดงคาบเวลาและกิจกรรมแบบไทม์ไลน์แนวนอนตั้งแต่ 08:00 ถึง 22:00
          </p>
        </div>
      </div>
    </div>

    <!-- The Authentic Horizontal Timetable Grid -->
    <div class="overflow-x-auto pb-2">
      <div class="min-w-[920px]">
        <!-- Top Time Axis Header -->
        <div class="flex items-center text-xs font-bold text-zinc-500 dark:text-zinc-400 pb-2 border-b border-zinc-200 dark:border-zinc-800 select-none">
          <!-- Day Label Column -->
          <div class="w-32 shrink-0 text-center font-extrabold text-zinc-600 dark:text-zinc-300">
            วัน / เวลา
          </div>

          <!-- Hourly Time Markers (08:00 to 22:00) -->
          <div class="flex-1 grid grid-cols-[repeat(14,minmax(0,1fr))] text-center font-mono text-[11px]">
            <span v-for="hour in hoursList" :key="hour" class="border-l border-zinc-200/60 dark:border-zinc-800/60 first:border-l-0">
              {{ hour }}
            </span>
          </div>
        </div>

        <!-- Day Rows (วันจันทร์ - อาทิตย์) -->
        <div class="divide-y divide-zinc-100 dark:divide-zinc-800/80">
          <div
            v-for="day in allDays"
            :key="day.id"
            :class="[
              'flex items-center py-2.5 transition-colors group/row',
              day.id === plannerStore.todayDayOfWeek
                ? 'bg-indigo-50/20 dark:bg-indigo-950/20'
                : 'hover:bg-zinc-50/60 dark:hover:bg-zinc-800/30'
            ]"
          >
            <!-- Day Header Label (Left column) -->
            <div class="w-32 shrink-0 pr-3 flex items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full shrink-0" :class="day.accentBg" />
                <div>
                  <span class="font-extrabold text-xs sm:text-sm text-zinc-800 dark:text-zinc-200">
                    {{ day.name }}
                  </span>
                  <span
                    v-if="day.id === plannerStore.todayDayOfWeek"
                    class="ml-1 text-[9px] font-extrabold text-indigo-600 dark:text-indigo-400"
                  >
                    (วันนี้)
                  </span>
                </div>
              </div>

              <!-- Quick add button for this day -->
              <button
                type="button"
                @click="$emit('book-slot-for-day', day.id)"
                class="opacity-0 group-hover/row:opacity-100 p-1 text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg transition-opacity"
                title="จองเวลาในวันนี้"
              >
                <UIcon name="i-heroicons-plus" class="w-3.5 h-3.5" />
              </button>
            </div>

            <!-- Time Lane with Grid Background -->
            <div class="time-lane flex-1 relative h-14 bg-zinc-50/70 dark:bg-zinc-800/40 rounded-2xl border border-zinc-200/70 dark:border-zinc-700/60">
              <!-- Vertical Hour Grid Lines (clipped by inner rounded container) -->
              <div class="absolute inset-0 grid grid-cols-[repeat(14,minmax(0,1fr))] pointer-events-none rounded-2xl overflow-hidden">
                <div
                  v-for="n in 14"
                  :key="n"
                  class="border-r border-zinc-200/50 dark:border-zinc-700/30 h-full"
                />
              </div>

              <!-- Scheduled Blocks for this Day -->
              <div
                v-for="item in getDayItems(day.id)"
                :key="item.id"
                :style="getBlockStyle(item.startTime, item.endTime, item.id)"
                :class="[
                  'absolute top-1.5 bottom-1.5 rounded-xl px-2.5 py-1 border flex items-center justify-between text-xs font-bold transition-all shadow-xs group/block select-none',
                  dragState.active && dragState.itemId === item.id
                    ? 'z-40 ring-2 ring-indigo-500 shadow-xl opacity-95 scale-[1.01] cursor-grabbing'
                    : 'hover:shadow-md cursor-grab z-10',
                  getBlockClass(item.category)
                ]"
                @pointerdown="startDrag($event, item, 'move')"
                :title="`${item.startTime || ''} - ${item.endTime || ''}: ${item.content} (คลิกลากเพื่อเลื่อนปรับเวลา)`"
              >
                <!-- Dragging Floating Time Tooltip Badge -->
                <div
                  v-if="dragState.active && dragState.itemId === item.id"
                  class="absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-zinc-900 text-white text-[11px] font-mono font-bold shadow-xl z-50 whitespace-nowrap flex items-center gap-1.5 border border-zinc-700 pointer-events-none"
                >
                  <UIcon name="i-heroicons-clock" class="w-3.5 h-3.5 text-indigo-400" />
                  <span>{{ formatMinutesToTime(dragState.currentStartMin) }} - {{ formatMinutesToTime(dragState.currentEndMin) }}</span>
                  <span class="text-zinc-400 text-[10px]">
                    ({{ getDurationLabel(dragState.currentStartMin, dragState.currentEndMin) }})
                  </span>
                </div>

                <!-- Left Resize Handle (เลื่อนปรับเวลาเริ่ม) -->
                <div
                  @pointerdown.stop="startDrag($event, item, 'resize-start')"
                  class="absolute left-0 top-0 bottom-0 w-3 cursor-ew-resize hover:bg-black/20 dark:hover:bg-white/20 rounded-l-xl flex items-center justify-center group/leftHandle z-20 transition-colors"
                  title="คลิกลากเพื่อยืด/หดเวลาเริ่มต้น"
                >
                  <span class="w-0.5 h-4 bg-zinc-400/70 group-hover/leftHandle:bg-zinc-800 dark:group-hover/leftHandle:bg-white rounded-full" />
                </div>

                <!-- Block Content & Time -->
                <div class="flex items-center gap-1.5 min-w-0 pr-1 pl-1 pointer-events-none">
                  <span class="text-sm shrink-0">{{ getCategoryIcon(item.category) }}</span>
                  <span class="truncate font-extrabold leading-tight">
                    {{ item.content }}
                  </span>
                  <span class="text-[10px] opacity-75 shrink-0 font-mono hidden sm:inline">
                    ({{ item.startTime }} - {{ item.endTime }})
                  </span>
                </div>

                <!-- Hover actions (Edit / Delete) -->
                <div
                  v-if="!dragState.active"
                  class="opacity-0 group-hover/block:opacity-100 flex items-center gap-1 shrink-0 bg-white/90 dark:bg-black/80 rounded-md px-1 py-0.5 backdrop-blur-xs transition-opacity z-20"
                >
                  <button
                    type="button"
                    @pointerdown.stop
                    @click.stop="$emit('edit-slot', item)"
                    class="p-0.5 hover:text-indigo-600"
                    title="แก้ไข"
                  >
                    <UIcon name="i-heroicons-pencil" class="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    @pointerdown.stop
                    @click.stop="$emit('delete-slot', item.id)"
                    class="p-0.5 hover:text-red-600"
                    title="ลบ"
                  >
                    <UIcon name="i-heroicons-trash" class="w-3 h-3" />
                  </button>
                </div>

                <!-- Right Resize Handle (เลื่อนปรับเวลาสิ้นสุด) -->
                <div
                  @pointerdown.stop="startDrag($event, item, 'resize-end')"
                  class="absolute right-0 top-0 bottom-0 w-3 cursor-ew-resize hover:bg-black/20 dark:hover:bg-white/20 rounded-r-xl flex items-center justify-center group/rightHandle z-20 transition-colors"
                  title="คลิกลากเพื่อยืด/หดเวลาสิ้นสุด"
                >
                  <span class="w-0.5 h-4 bg-zinc-400/70 group-hover/rightHandle:bg-zinc-800 dark:group-hover/rightHandle:bg-white rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Category Legend Bar at Bottom -->
    <div class="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs">
      <div class="flex flex-wrap items-center gap-3">
        <span class="text-zinc-400 font-medium">หมวดหมู่คาบเวลา:</span>
        <div class="flex items-center gap-1.5">
          <span class="w-2.5 h-2.5 rounded-full bg-blue-500" />
          <span class="text-zinc-700 dark:text-zinc-300">ทำงาน (Work)</span>
        </div>
        <div class="flex items-center gap-1.5">
          <span class="w-2.5 h-2.5 rounded-full bg-purple-500" />
          <span class="text-zinc-700 dark:text-zinc-300">การเรียนรู้ / สกิล</span>
        </div>
        <div class="flex items-center gap-1.5">
          <span class="w-2.5 h-2.5 rounded-full bg-amber-500" />
          <span class="text-zinc-700 dark:text-zinc-300">ออกกำลังกาย</span>
        </div>
        <div class="flex items-center gap-1.5">
          <span class="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <span class="text-zinc-700 dark:text-zinc-300">เวลาส่วนตัว / พักผ่อน</span>
        </div>
      </div>

      <span class="text-indigo-600 dark:text-indigo-400 font-medium text-[11px] flex items-center gap-1.5">
        <UIcon name="i-heroicons-arrows-right-left" class="w-3.5 h-3.5" />
        ลากบล็อกเพื่อเลื่อนเวลา หรือลากขอบซ้าย/ขวาเพื่อยืดหดเวลา (ล็อกทุก 15 นาที)
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { usePlannerStore } from '~/stores/plannerStore'
import type { WeeklyTaskItem } from '~/types/planner'

const emit = defineEmits<{
  (e: 'book-slot-for-day', dayId: number): void
  (e: 'edit-slot', item: WeeklyTaskItem): void
  (e: 'delete-slot', id: string): void
}>()

const plannerStore = usePlannerStore()
const toast = useToast()

const BASE_START_MIN = 8 * 60 // 08:00 = 480
const BASE_END_MIN = 22 * 60  // 22:00 = 1320
const TOTAL_MINUTES = BASE_END_MIN - BASE_START_MIN // 840 mins
const STEP_MINUTES = 15 // Snap ทุก 15 นาที

const hoursList = [
  '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00',
  '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'
]

const allDays = [
  { id: 1, name: 'วันจันทร์', accentBg: 'bg-amber-400' },
  { id: 2, name: 'วันอังคาร', accentBg: 'bg-pink-400' },
  { id: 3, name: 'วันพุธ', accentBg: 'bg-emerald-400' },
  { id: 4, name: 'วันพฤหัสฯ', accentBg: 'bg-orange-400' },
  { id: 5, name: 'วันศุกร์', accentBg: 'bg-blue-400' },
  { id: 6, name: 'วันเสาร์', accentBg: 'bg-purple-400' },
  { id: 7, name: 'วันอาทิตย์', accentBg: 'bg-red-400' }
]

interface DragState {
  active: boolean
  itemId: string | null
  mode: 'move' | 'resize-start' | 'resize-end'
  item: WeeklyTaskItem | null
  startX: number
  startMin: number
  endMin: number
  duration: number
  trackWidth: number
  currentStartMin: number
  currentEndMin: number
  hasMoved: boolean
}

const dragState = ref<DragState>({
  active: false,
  itemId: null,
  mode: 'move',
  item: null,
  startX: 0,
  startMin: 0,
  endMin: 0,
  duration: 0,
  trackWidth: 0,
  currentStartMin: 0,
  currentEndMin: 0,
  hasMoved: false
})

const getDayItems = (dayId: number) => {
  return plannerStore.scheduleByDay[dayId] || []
}

// คำนวณตำแหน่งและขนาดของบล็อกตามเวลา 08:00 - 22:00 (14 ชม. = 840 นาที)
const parseTimeToMinutes = (t?: string | null) => {
  if (!t) return 0
  const [h, m] = t.split(':').map(Number)
  return (h || 0) * 60 + (m || 0)
}

const formatMinutesToTime = (mins: number) => {
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`
}

const getDurationLabel = (startMin: number, endMin: number) => {
  const diff = Math.max(0, endMin - startMin)
  const h = Math.floor(diff / 60)
  const m = diff % 60
  if (h > 0 && m > 0) return `${h} ชม. ${m} น.`
  if (h > 0) return `${h} ชม.`
  return `${m} นาที`
}

const getBlockStyle = (start?: string | null, end?: string | null, itemId?: string) => {
  let startMin = parseTimeToMinutes(start)
  let endMin = parseTimeToMinutes(end)

  // หากกำลังลากบล็อกนี้อยู่ ให้ใช้พิกัดเวลาแบบ Real-time
  if (dragState.value.active && dragState.value.itemId === itemId) {
    startMin = dragState.value.currentStartMin
    endMin = dragState.value.currentEndMin
  } else {
    if (!startMin) startMin = BASE_START_MIN
    if (!endMin || endMin <= startMin) endMin = startMin + 60
  }

  // ขอบเขตให้อยู่ใน 08:00 - 22:00
  const clampedStart = Math.max(BASE_START_MIN, Math.min(BASE_END_MIN, startMin))
  const clampedEnd = Math.max(BASE_START_MIN, Math.min(BASE_END_MIN, endMin))

  const leftPercent = ((clampedStart - BASE_START_MIN) / TOTAL_MINUTES) * 100
  const widthPercent = Math.max(3.5, ((clampedEnd - clampedStart) / TOTAL_MINUTES) * 100)

  return {
    left: `${leftPercent}%`,
    width: `${widthPercent}%`
  }
}

const startDrag = (
  e: PointerEvent,
  item: WeeklyTaskItem,
  mode: 'move' | 'resize-start' | 'resize-end'
) => {
  if (e.button !== 0) return

  const targetEl = e.currentTarget as HTMLElement
  const laneEl = targetEl.closest('.time-lane') as HTMLElement
  if (!laneEl) return

  const trackWidth = laneEl.clientWidth
  const sMin = parseTimeToMinutes(item.startTime) || (8 * 60 + 30)
  let eMin = parseTimeToMinutes(item.endTime)
  if (!eMin || eMin <= sMin) eMin = sMin + 60
  const duration = eMin - sMin

  dragState.value = {
    active: true,
    itemId: item.id,
    mode,
    item,
    startX: e.clientX,
    startMin: sMin,
    endMin: eMin,
    duration,
    trackWidth,
    currentStartMin: sMin,
    currentEndMin: eMin,
    hasMoved: false
  }

  window.addEventListener('pointermove', onGlobalPointerMove)
  window.addEventListener('pointerup', onGlobalPointerUp)
}

const onGlobalPointerMove = (e: PointerEvent) => {
  if (!dragState.value.active) return

  const deltaX = e.clientX - dragState.value.startX
  if (Math.abs(deltaX) > 4) {
    dragState.value.hasMoved = true
  }

  const deltaMinutes = (deltaX / dragState.value.trackWidth) * TOTAL_MINUTES
  const snappedDelta = Math.round(deltaMinutes / STEP_MINUTES) * STEP_MINUTES

  if (dragState.value.mode === 'move') {
    let newStart = dragState.value.startMin + snappedDelta
    newStart = Math.max(BASE_START_MIN, Math.min(BASE_END_MIN - dragState.value.duration, newStart))
    const newEnd = newStart + dragState.value.duration
    dragState.value.currentStartMin = newStart
    dragState.value.currentEndMin = newEnd
  } else if (dragState.value.mode === 'resize-start') {
    let newStart = dragState.value.startMin + snappedDelta
    newStart = Math.max(BASE_START_MIN, Math.min(dragState.value.endMin - STEP_MINUTES, newStart))
    dragState.value.currentStartMin = newStart
  } else if (dragState.value.mode === 'resize-end') {
    let newEnd = dragState.value.endMin + snappedDelta
    newEnd = Math.max(dragState.value.startMin + STEP_MINUTES, Math.min(BASE_END_MIN, newEnd))
    dragState.value.currentEndMin = newEnd
  }
}

const onGlobalPointerUp = async () => {
  window.removeEventListener('pointermove', onGlobalPointerMove)
  window.removeEventListener('pointerup', onGlobalPointerUp)

  if (!dragState.value.active) return

  const item = dragState.value.item
  const hasMoved = dragState.value.hasMoved
  const newStartTime = formatMinutesToTime(dragState.value.currentStartMin)
  const newEndTime = formatMinutesToTime(dragState.value.currentEndMin)
  const hasChanged = item && (item.startTime !== newStartTime || item.endTime !== newEndTime)

  dragState.value.active = false

  if (hasMoved && hasChanged && item) {
    try {
      await plannerStore.updateScheduleItem(item.id, {
        startTime: newStartTime,
        endTime: newEndTime
      })
      toast.add({
        title: 'ปรับช่วงเวลาสำเร็จ',
        description: `${item.content} (${newStartTime} - ${newEndTime})`,
        color: 'green'
      })
    } catch (error: any) {
      toast.add({
        title: 'ไม่สามารถปรับเวลาได้',
        description: error.data?.statusMessage || 'เกิดข้อผิดพลาด',
        color: 'red'
      })
    }
  } else if (!hasMoved && item) {
    emit('edit-slot', item)
  }

  dragState.value.itemId = null
}

onUnmounted(() => {
  window.removeEventListener('pointermove', onGlobalPointerMove)
  window.removeEventListener('pointerup', onGlobalPointerUp)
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

const getBlockClass = (cat?: string | null) => {
  switch (cat) {
    case 'WORK':
      return 'bg-blue-500/15 border-blue-500/50 text-blue-900 dark:text-blue-100 hover:bg-blue-500/25'
    case 'STUDY':
      return 'bg-purple-500/15 border-purple-500/50 text-purple-900 dark:text-purple-100 hover:bg-purple-500/25'
    case 'EXERCISE':
      return 'bg-amber-500/15 border-amber-500/50 text-amber-900 dark:text-amber-100 hover:bg-amber-500/25'
    case 'PERSONAL':
      return 'bg-emerald-500/15 border-emerald-500/50 text-emerald-900 dark:text-emerald-100 hover:bg-emerald-500/25'
    default:
      return 'bg-zinc-500/15 border-zinc-500/40 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-500/25'
  }
}
</script>
