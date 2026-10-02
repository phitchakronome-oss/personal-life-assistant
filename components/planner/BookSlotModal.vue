<template>
  <UModal
    :model-value="modelValue"
    @update:model-value="$emit('update:modelValue', $event)"
    :ui="{ width: 'sm:max-w-lg', rounded: 'rounded-3xl' }"
  >
    <div class="p-6 sm:p-7 bg-white dark:bg-zinc-900 rounded-3xl space-y-5">
      <!-- Modal Header -->
      <div class="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800">
        <div class="flex items-center gap-2.5">
          <div class="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <UIcon :name="isEdit ? 'i-heroicons-pencil-square' : 'i-heroicons-calendar'" class="w-5 h-5" />
          </div>
          <div>
            <h3 class="text-lg font-bold text-zinc-900 dark:text-white">
              {{ isEdit ? 'แก้ไขช่วงเวลาในตาราง' : 'จองช่วงเวลาในตารางชีวิต' }}
            </h3>
            <p class="text-xs text-zinc-500 dark:text-zinc-400">
              กำหนดช่วงเวลาเหมือนการลงทะเบียนคาบเรียนในตาราง
            </p>
          </div>
        </div>
        <UButton
          icon="i-heroicons-x-mark"
          color="gray"
          variant="ghost"
          size="sm"
          class="rounded-xl"
          @click="closeModal"
        />
      </div>

      <!-- Form Inputs -->
      <form @submit.prevent="handleSubmit" class="space-y-4">
        <!-- Day Selector (วันจันทร์ - อาทิตย์) -->
        <div>
          <label class="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
            เลือกวันในสัปดาห์
          </label>
          <div class="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
            <button
              v-for="day in daysConfig"
              :key="day.id"
              type="button"
              @click="selectedDay = day.id"
              :class="[
                'py-2 px-1 rounded-xl text-xs font-bold text-center border transition-all',
                selectedDay === day.id
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                  : 'bg-zinc-50 dark:bg-zinc-800/80 border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100'
              ]"
            >
              <div>{{ day.short }}</div>
            </button>
          </div>
        </div>

        <!-- Time Range Inputs -->
        <div class="grid grid-cols-2 gap-3">
          <div>
            <div class="flex items-center justify-between mb-1">
              <label class="block text-xs font-bold text-zinc-700 dark:text-zinc-300">
                เวลาเริ่มต้น <span class="text-red-500">*</span>
              </label>
              <div class="flex items-center gap-1">
                <button
                  type="button"
                  @click="adjustTime('start', -15)"
                  class="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 transition-colors"
                  title="ลด 15 นาที"
                >
                  -15น.
                </button>
                <button
                  type="button"
                  @click="adjustTime('start', +15)"
                  class="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 transition-colors"
                  title="เพิ่ม 15 นาที"
                >
                  +15น.
                </button>
              </div>
            </div>
            <UInput
              v-model="startTime"
              placeholder="08:30"
              icon="i-heroicons-clock"
              :ui="{ rounded: 'rounded-xl' }"
            />
          </div>
          <div>
            <div class="flex items-center justify-between mb-1">
              <label class="block text-xs font-bold text-zinc-700 dark:text-zinc-300">
                เวลาสิ้นสุด
              </label>
              <div class="flex items-center gap-1">
                <button
                  type="button"
                  @click="adjustTime('end', -15)"
                  class="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 transition-colors"
                  title="ลด 15 นาที"
                >
                  -15น.
                </button>
                <button
                  type="button"
                  @click="adjustTime('end', +15)"
                  class="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 transition-colors"
                  title="เพิ่ม 15 นาที"
                >
                  +15น.
                </button>
              </div>
            </div>
            <UInput
              v-model="endTime"
              placeholder="17:30"
              icon="i-heroicons-arrow-right-circle"
              :ui="{ rounded: 'rounded-xl' }"
            />
          </div>
        </div>

        <!-- Activity Content -->
        <div>
          <label class="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
            ชื่อกิจกรรม / คาบเวลา <span class="text-red-500">*</span>
          </label>
          <UInput
            v-model="content"
            placeholder="เช่น ทำงานประจำ, ทบทวนคำศัพท์, เข้ายิม"
            size="md"
            :ui="{ rounded: 'rounded-xl' }"
          />
        </div>

        <!-- Category Selector -->
        <div>
          <label class="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
            หมวดหมู่ (สีในตาราง)
          </label>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
            <button
              v-for="cat in categories"
              :key="cat.key"
              type="button"
              @click="selectedCategory = cat.key"
              :class="[
                'p-2 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all text-left',
                selectedCategory === cat.key
                  ? cat.activeClass
                  : 'bg-zinc-50 dark:bg-zinc-800/80 border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300'
              ]"
            >
              <span>{{ cat.icon }}</span>
              <span class="truncate">{{ cat.label }}</span>
            </button>
          </div>
        </div>

        <!-- Footer Actions -->
        <div class="flex items-center justify-end gap-2 pt-3 border-t border-zinc-100 dark:border-zinc-800">
          <UButton
            color="gray"
            variant="ghost"
            class="rounded-xl px-4 font-semibold"
            @click="closeModal"
            :disabled="isSubmitting"
          >
            ยกเลิก
          </UButton>
          <UButton
            type="submit"
            color="primary"
            class="rounded-xl px-5 font-bold shadow-sm"
            :loading="isSubmitting"
            :disabled="!content.trim() || isSubmitting"
          >
            {{ isEdit ? 'บันทึกการแก้ไข' : 'จองช่วงเวลานี้' }}
          </UButton>
        </div>
      </form>
    </div>
  </UModal>
</template>

<script setup lang="ts">
import { usePlannerStore } from '~/stores/plannerStore'
import type { WeeklyTaskItem } from '~/types/planner'

const props = defineProps<{
  modelValue: boolean
  scheduleItem?: WeeklyTaskItem | null
  defaultDay?: number
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'saved'): void
}>()

const plannerStore = usePlannerStore()
const toast = useToast()

const selectedDay = ref(1)
const startTime = ref('')
const endTime = ref('')
const content = ref('')
const selectedCategory = ref('WORK')
const isSubmitting = ref(false)

const isEdit = computed(() => !!props.scheduleItem?.id)

const daysConfig = [
  { id: 1, short: 'จันทร์' },
  { id: 2, short: 'อังคาร' },
  { id: 3, short: 'พุธ' },
  { id: 4, short: 'พฤหัส' },
  { id: 5, short: 'ศุกร์' },
  { id: 6, short: 'เสาร์' },
  { id: 7, short: 'อาทิตย์' }
]

const categories = [
  { key: 'WORK', label: 'ทำงาน', icon: '💼', activeClass: 'bg-blue-600 text-white border-blue-600 shadow-xs' },
  { key: 'STUDY', label: 'การเรียนรู้ / สกิล', icon: '📚', activeClass: 'bg-purple-600 text-white border-purple-600 shadow-xs' },
  { key: 'EXERCISE', label: 'ออกกำลังกาย', icon: '🏃', activeClass: 'bg-amber-600 text-white border-amber-600 shadow-xs' },
  { key: 'PERSONAL', label: 'เวลาส่วนตัว', icon: '☕', activeClass: 'bg-emerald-600 text-white border-emerald-600 shadow-xs' },
  { key: 'ROUTINE', label: 'กิจวัตรทั่วไป', icon: '⏰', activeClass: 'bg-zinc-700 text-white border-zinc-700 shadow-xs' }
]

watch(
  () => [props.modelValue, props.scheduleItem, props.defaultDay],
  ([isOpen]) => {
    if (isOpen) {
      if (props.scheduleItem) {
        selectedDay.value = props.scheduleItem.dayOfWeek
        startTime.value = props.scheduleItem.startTime || ''
        endTime.value = props.scheduleItem.endTime || ''
        content.value = props.scheduleItem.content
        selectedCategory.value = props.scheduleItem.category || 'ROUTINE'
      } else {
        selectedDay.value = props.defaultDay || plannerStore.selectedDay || 1
        startTime.value = '08:30'
        endTime.value = '17:30'
        content.value = ''
        selectedCategory.value = 'WORK'
      }
    }
  },
  { immediate: true }
)

const adjustTime = (type: 'start' | 'end', deltaMinutes: number) => {
  const target = type === 'start' ? startTime : endTime
  if (!target.value) {
    target.value = type === 'start' ? '08:30' : '17:30'
    return
  }
  const [h, m] = target.value.split(':').map(Number)
  let totalMin = (h || 0) * 60 + (m || 0) + deltaMinutes
  if (totalMin < 0) totalMin = 0
  if (totalMin > 23 * 60 + 59) totalMin = 23 * 60 + 59
  const newH = Math.floor(totalMin / 60).toString().padStart(2, '0')
  const newM = (totalMin % 60).toString().padStart(2, '0')
  target.value = `${newH}:${newM}`
}

const closeModal = () => {
  emit('update:modelValue', false)
}

const handleSubmit = async () => {
  if (!content.value.trim() || isSubmitting.value) return

  isSubmitting.value = true
  try {
    if (isEdit.value && props.scheduleItem) {
      await plannerStore.updateScheduleItem(props.scheduleItem.id, {
        content: content.value.trim(),
        startTime: startTime.value.trim(),
        endTime: endTime.value.trim(),
        category: selectedCategory.value,
        dayOfWeek: selectedDay.value
      })
      toast.add({
        title: 'แก้ไขสำเร็จ',
        description: `อัปเดต "${content.value.trim()}" เรียบร้อยแล้ว`,
        color: 'green'
      })
    } else {
      await plannerStore.createScheduleItem(
        content.value.trim(),
        startTime.value.trim(),
        endTime.value.trim(),
        selectedCategory.value,
        selectedDay.value
      )
      toast.add({
        title: 'จองช่วงเวลาสำเร็จ',
        description: `เพิ่ม "${content.value.trim()}" ในตารางเรียบร้อยแล้ว`,
        color: 'green'
      })
    }
    emit('saved')
    closeModal()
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
</script>
