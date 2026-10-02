import { defineStore } from 'pinia'
import dayjs from 'dayjs'
import isoWeek from 'dayjs/plugin/isoWeek'
import type { WeeklyTaskItem, CreateTaskInput, UpdateTaskInput } from '~/types/planner'

dayjs.extend(isoWeek)

export const usePlannerStore = defineStore('planner', () => {
  // วันที่เลือกดู (1 = จันทร์, 7 = อาทิตย์)
  const selectedDay = ref<number>(dayjs().isoWeekday())
  const schedules = ref<WeeklyTaskItem[]>([])
  const isLoading = ref(false)

  const todayDayOfWeek = computed(() => {
    return dayjs().isoWeekday()
  })

  const fetchSchedule = async () => {
    isLoading.value = true
    try {
      const data = await $fetch<WeeklyTaskItem[]>('/api/planner')
      schedules.value = data
    } catch (error) {
      console.error('Failed to fetch schedule:', error)
    } finally {
      isLoading.value = false
    }
  }

  const selectDay = (day: number) => {
    if (day >= 1 && day <= 7) {
      selectedDay.value = day
    }
  }

  const nextDay = () => {
    selectedDay.value = selectedDay.value === 7 ? 1 : selectedDay.value + 1
  }

  const prevDay = () => {
    selectedDay.value = selectedDay.value === 1 ? 7 : selectedDay.value - 1
  }

  const createScheduleItem = async (
    content: string,
    startTime: string = '',
    endTime: string = '',
    category: string = 'ROUTINE',
    dayOfWeek?: number
  ) => {
    const targetDay = dayOfWeek ?? selectedDay.value
    const newItem = await $fetch<WeeklyTaskItem>('/api/planner', {
      method: 'POST',
      body: {
        content,
        startTime,
        endTime,
        category,
        dayOfWeek: targetDay
      }
    })
    schedules.value.push(newItem)
    // จัดเรียงตามเวลา
    sortSchedules()
    return newItem
  }

  const updateScheduleItem = async (id: string, input: UpdateTaskInput) => {
    const updated = await $fetch<WeeklyTaskItem>(`/api/planner/${id}`, {
      method: 'PUT',
      body: input
    })
    const index = schedules.value.findIndex(s => s.id === id)
    if (index !== -1) {
      schedules.value[index] = updated
    }
    sortSchedules()
    return updated
  }

  const deleteScheduleItem = async (id: string) => {
    await $fetch(`/api/planner/${id}`, {
      method: 'DELETE'
    })
    schedules.value = schedules.value.filter(s => s.id !== id)
  }

  const sortSchedules = () => {
    schedules.value.sort((a, b) => {
      if (a.dayOfWeek !== b.dayOfWeek) return a.dayOfWeek - b.dayOfWeek
      const timeA = a.startTime || '99:99'
      const timeB = b.startTime || '99:99'
      return timeA.localeCompare(timeB)
    })
  }

  const scheduleByDay = computed(() => {
    const record: Record<number, WeeklyTaskItem[]> = {
      1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: []
    }
    schedules.value.forEach(item => {
      if (record[item.dayOfWeek]) {
        record[item.dayOfWeek].push(item)
      }
    })
    // เรียงตามเวลาของแต่ละวัน
    for (let d = 1; d <= 7; d++) {
      record[d].sort((a, b) => {
        const timeA = a.startTime || '99:99'
        const timeB = b.startTime || '99:99'
        return timeA.localeCompare(timeB)
      })
    }
    return record
  })

  const selectedDaySchedule = computed(() => {
    return scheduleByDay.value[selectedDay.value] || []
  })

  const totalScheduleCount = computed(() => {
    return schedules.value.length
  })

  return {
    selectedDay,
    todayDayOfWeek,
    schedules,
    isLoading,
    fetchSchedule,
    selectDay,
    nextDay,
    prevDay,
    createScheduleItem,
    updateScheduleItem,
    deleteScheduleItem,
    scheduleByDay,
    selectedDaySchedule,
    totalScheduleCount
  }
})
