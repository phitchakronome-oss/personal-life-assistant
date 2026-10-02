<template>
  <div class="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
    <!-- Day Detail Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-zinc-100 dark:border-zinc-800">
      <div class="flex items-center gap-3.5">
        <div class="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 shadow-sm">
          <UIcon name="i-heroicons-calendar-days" class="w-6 h-6" />
        </div>
        <div>
          <div class="flex items-center gap-2">
            <h2 class="text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white">
              ตารางชีวิต {{ currentDayName }}
            </h2>
            <span
              v-if="isToday"
              class="px-2.5 py-0.5 text-xs font-bold rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
            >
              วันนี้
            </span>
          </div>
          <p class="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-medium mt-0.5">
            วันที่ {{ plannerStore.selectedDay }} ของสัปดาห์ • รวม {{ plannerStore.selectedDaySchedule.length }} ช่วงกิจกรรม
          </p>
        </div>
      </div>

      <!-- Quick Day Switcher Arrows -->
      <div class="flex items-center gap-2 self-start sm:self-auto">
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
      </div>
    </div>

    <!-- Add Time Slot & Activity Form -->
    <div class="p-5 rounded-2xl bg-zinc-50/80 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/80 space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 flex items-center gap-1.5">
          <UIcon name="i-heroicons-plus-circle" class="w-4 h-4 text-indigo-500" />
          เพิ่มช่วงเวลาและกิจกรรมใน{{ currentDayName }}
        </h3>

        <!-- Preset Quick Fill Chips -->
        <div class="hidden lg:flex items-center gap-1.5 text-xs">
          <span class="text-zinc-400 text-[11px]">ใส่ค่าด่วน:</span>
          <button
            type="button"
            @click="fillPreset('08:30', '17:30', 'ทำงานประจำ', 'WORK')"
            class="px-2 py-0.5 rounded-lg bg-blue-100/70 hover:bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 text-[11px] font-medium transition-colors"
          >
            💼 ทำงาน 08:30-17:30
          </button>
          <button
            type="button"
            @click="fillPreset('12:00', '13:00', 'พักเที่ยง / ทานอาหารกลางวัน', 'ROUTINE')"
            class="px-2 py-0.5 rounded-lg bg-zinc-200/80 hover:bg-zinc-200 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300 text-[11px] font-medium transition-colors"
          >
            🍽️ พักเที่ยง
          </button>
          <button
            type="button"
            @click="fillPreset('18:30', '19:30', 'ออกกำลังกาย / วิ่ง', 'EXERCISE')"
            class="px-2 py-0.5 rounded-lg bg-amber-100/70 hover:bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 text-[11px] font-medium transition-colors"
          >
            🏃 ออกกำลังกาย
          </button>
        </div>
      </div>

      <form @submit.prevent="handleAddSchedule" class="space-y-3">
        <div class="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <!-- Start Time Input -->
          <div class="sm:col-span-3">
            <label class="block text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 mb-1">
              เวลาเริ่มต้น
            </label>
            <UInput
              v-model="newStartTime"
              placeholder="เช่น 08:30"
              icon="i-heroicons-clock"
              :ui="{ rounded: 'rounded-xl' }"
            />
          </div>

          <!-- End Time Input -->
          <div class="sm:col-span-3">
            <label class="block text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 mb-1">
              เวลาสิ้นสุด
            </label>
            <UInput
              v-model="newEndTime"
              placeholder="เช่น 17:30"
              icon="i-heroicons-arrow-right-circle"
              :ui="{ rounded: 'rounded-xl' }"
            />
          </div>

          <!-- Activity Input -->
          <div class="sm:col-span-6">
            <label class="block text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 mb-1">
              กิจกรรม / สิ่งที่จะทำ <span class="text-red-500">*</span>
            </label>
            <UInput
              v-model="newContent"
              placeholder="เช่น ทำงานประจำ, ทบทวนบทเรียน, เล่นเกมพักผ่อน"
              :ui="{ rounded: 'rounded-xl' }"
            />
          </div>
        </div>

        <!-- Category selector & Submit button -->
        <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div class="flex items-center gap-1.5 overflow-x-auto py-1">
            <span class="text-xs text-zinc-400 mr-1 font-medium">ประเภท:</span>
            <button
              v-for="cat in categories"
              :key="cat.key"
              type="button"
              @click="selectedCategory = cat.key"
              :class="[
                'px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all',
                selectedCategory === cat.key
                  ? cat.activeClass
                  : 'bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700'
              ]"
            >
              <span>{{ cat.icon }}</span>
              <span>{{ cat.label }}</span>
            </button>
          </div>

          <UButton
            type="submit"
            color="primary"
            icon="i-heroicons-plus"
            :loading="isSubmitting"
            :disabled="!newContent.trim()"
            class="rounded-xl px-5 font-semibold"
          >
            เพิ่มลงในตาราง
          </UButton>
        </div>
      </form>
    </div>

    <!-- Timeline / Schedule List (เรียงตามลำดับเวลา) -->
    <div class="space-y-3">
      <!-- Empty state -->
      <div
        v-if="plannerStore.selectedDaySchedule.length === 0"
        class="py-16 text-center rounded-2xl bg-zinc-50/50 dark:bg-zinc-800/30 border border-dashed border-zinc-200 dark:border-zinc-700/80 p-6"
      >
        <div class="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-800 text-zinc-400 mx-auto flex items-center justify-center mb-3">
          <UIcon name="i-heroicons-clock" class="w-6 h-6" />
        </div>
        <h4 class="text-sm font-bold text-zinc-800 dark:text-zinc-200">
          ยังไม่มีตารางเวลาสำหรับ{{ currentDayName }}
        </h4>
        <p class="text-xs text-zinc-500 dark:text-zinc-400 mt-1 max-w-sm mx-auto">
          ระบุช่วงเวลาและกิจกรรมในฟอร์มด้านบนเพื่อจัดตารางชีวิตประจำวัน
        </p>
      </div>

      <!-- Schedule Cards -->
      <div
        v-for="item in plannerStore.selectedDaySchedule"
        :key="item.id"
        class="group flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 rounded-2xl border border-zinc-200/90 dark:border-zinc-700/80 bg-white dark:bg-zinc-800/60 hover:border-indigo-300 dark:hover:border-indigo-600 hover:shadow-xs transition-all duration-200 gap-3"
      >
        <div class="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
          <!-- Time Badge (โดดเด่น ชัดเจน) -->
          <div class="shrink-0">
            <span
              v-if="item.startTime || item.endTime"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 font-extrabold text-xs tracking-wider shadow-2xs"
            >
              <UIcon name="i-heroicons-clock" class="w-3.5 h-3.5 text-indigo-500" />
              <span>{{ formatTimeRange(item.startTime, item.endTime) }}</span>
            </span>
            <span
              v-else
              class="inline-flex items-center px-2.5 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-700 text-zinc-400 text-xs font-medium"
            >
              ทั้งวัน
            </span>
          </div>

          <!-- Category Badge -->
          <span
            :class="[
              'text-[11px] font-bold px-2.5 py-0.5 rounded-lg shrink-0',
              getCategoryBadgeClass(item.category)
            ]"
          >
            {{ getCategoryLabel(item.category) }}
          </span>

          <!-- Content or Inline Edit -->
          <div class="min-w-0 flex-1">
            <div v-if="editingItemId === item.id" class="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
              <input
                v-model="editStartTime"
                placeholder="เริ่ม เช่น 08:30"
                class="w-24 text-xs font-semibold px-2 py-1 bg-zinc-100 dark:bg-zinc-700 border border-indigo-400 rounded-lg text-zinc-900 dark:text-white focus:outline-none"
              />
              <input
                v-model="editEndTime"
                placeholder="สิ้นสุด เช่น 17:30"
                class="w-24 text-xs font-semibold px-2 py-1 bg-zinc-100 dark:bg-zinc-700 border border-indigo-400 rounded-lg text-zinc-900 dark:text-white focus:outline-none"
              />
              <input
                v-model="editContent"
                placeholder="กิจกรรม..."
                class="flex-1 text-xs font-semibold px-2.5 py-1 bg-zinc-100 dark:bg-zinc-700 border border-indigo-400 rounded-lg text-zinc-900 dark:text-white focus:outline-none"
              />
              <div class="flex items-center gap-1">
                <UButton
                  size="xs"
                  color="primary"
                  icon="i-heroicons-check"
                  class="rounded-lg"
                  @click="saveEdit(item.id)"
                >
                  บันทึก
                </UButton>
                <UButton
                  size="xs"
                  color="gray"
                  variant="ghost"
                  icon="i-heroicons-x-mark"
                  class="rounded-lg"
                  @click="cancelEdit"
                />
              </div>
            </div>

            <p v-else class="text-sm font-semibold text-zinc-900 dark:text-zinc-100 break-words leading-relaxed">
              {{ item.content }}
            </p>
          </div>
        </div>

        <!-- Actions -->
        <div v-if="editingItemId !== item.id" class="flex items-center justify-end gap-1 shrink-0 opacity-80 group-hover:opacity-100 transition-opacity">
          <UButton
            icon="i-heroicons-pencil-square"
            size="xs"
            color="gray"
            variant="ghost"
            class="rounded-lg hover:text-indigo-600 dark:hover:text-indigo-400"
            aria-label="แก้ไขช่วงเวลา"
            @click="startEdit(item)"
          />
          <UButton
            icon="i-heroicons-trash"
            size="xs"
            color="gray"
            variant="ghost"
            class="rounded-lg hover:text-red-600 dark:hover:text-red-400"
            aria-label="ลบช่วงเวลา"
            @click="$emit('delete-schedule', item.id)"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { usePlannerStore } from '~/stores/plannerStore'
import type { WeeklyTaskItem } from '~/types/planner'

defineEmits<{
  (e: 'delete-schedule', id: string): void
}>()

const plannerStore = usePlannerStore()
const toast = useToast()

const newContent = ref('')
const newStartTime = ref('')
const newEndTime = ref('')
const selectedCategory = ref('ROUTINE')
const isSubmitting = ref(false)

const editingItemId = ref<string | null>(null)
const editContent = ref('')
const editStartTime = ref('')
const editEndTime = ref('')

const dayNames = ['', 'วันจันทร์', 'วันอังคาร', 'วันพุธ', 'วันพฤหัสบดี', 'วันศุกร์', 'วันเสาร์', 'วันอาทิตย์']
const currentDayName = computed(() => dayNames[plannerStore.selectedDay] || `วัน ${plannerStore.selectedDay}`)
const isToday = computed(() => plannerStore.selectedDay === plannerStore.todayDayOfWeek)

const categories = [
  { key: 'WORK', label: 'ทำงาน', icon: '💼', activeClass: 'bg-blue-600 text-white border-blue-600' },
  { key: 'STUDY', label: 'เรียนรู้ / สกิล', icon: '📚', activeClass: 'bg-purple-600 text-white border-purple-600' },
  { key: 'EXERCISE', label: 'ออกกำลังกาย', icon: '🏃', activeClass: 'bg-amber-600 text-white border-amber-600' },
  { key: 'PERSONAL', label: 'ส่วนตัว / พักผ่อน', icon: '☕', activeClass: 'bg-emerald-600 text-white border-emerald-600' },
  { key: 'ROUTINE', label: 'กิจวัตร', icon: '⏰', activeClass: 'bg-zinc-700 text-white border-zinc-700' }
]

const fillPreset = (start: string, end: string, content: string, category: string) => {
  newStartTime.value = start
  newEndTime.value = end
  newContent.value = content
  selectedCategory.value = category
}

const formatTimeRange = (start?: string | null, end?: string | null) => {
  if (start && end) return `${start} - ${end}`
  if (start) return `ตั้งแต่ ${start}`
  if (end) return `ถึง ${end}`
  return ''
}

const getCategoryLabel = (category?: string | null) => {
  switch (category) {
    case 'WORK': return 'ทำงาน'
    case 'STUDY': return 'การเรียนรู้'
    case 'EXERCISE': return 'ออกกำลังกาย'
    case 'PERSONAL': return 'เวลาส่วนตัว'
    default: return 'กิจวัตร'
  }
}

const getCategoryBadgeClass = (category?: string | null) => {
  switch (category) {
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

const handleAddSchedule = async () => {
  if (!newContent.value.trim() || isSubmitting.value) return

  isSubmitting.value = true
  try {
    await plannerStore.createScheduleItem(
      newContent.value.trim(),
      newStartTime.value.trim(),
      newEndTime.value.trim(),
      selectedCategory.value
    )
    toast.add({
      title: 'บันทึกสำเร็จ',
      description: `เพิ่มกิจกรรมใน ${currentDayName.value} เรียบร้อยแล้ว`,
      color: 'green'
    })
    newContent.value = ''
    newStartTime.value = ''
    newEndTime.value = ''
  } catch (error: any) {
    toast.add({
      title: 'เกิดข้อผิดพลาด',
      description: error.data?.statusMessage || 'ไม่สามารถบันทึกได้',
      color: 'red'
    })
  } finally {
    isSubmitting.value = false
  }
}

const startEdit = (item: WeeklyTaskItem) => {
  editingItemId.value = item.id
  editContent.value = item.content
  editStartTime.value = item.startTime || ''
  editEndTime.value = item.endTime || ''
}

const saveEdit = async (id: string) => {
  if (editContent.value.trim()) {
    await plannerStore.updateScheduleItem(id, {
      content: editContent.value.trim(),
      startTime: editStartTime.value.trim(),
      endTime: editEndTime.value.trim()
    })
  }
  editingItemId.value = null
}

const cancelEdit = () => {
  editingItemId.value = null
}
</script>
