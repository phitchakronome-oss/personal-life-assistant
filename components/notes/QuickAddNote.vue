<template>
  <div class="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-2xl p-4 shadow-sm transition-all duration-200">
    <div class="flex items-center gap-2 mb-3">
      <div class="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
        <UIcon name="i-heroicons-bolt" class="w-5 h-5" />
      </div>
      <div>
        <h3 class="text-sm font-bold text-zinc-900 dark:text-white">Quick Add</h3>
        <p class="text-xs text-zinc-500 dark:text-zinc-400">จดบันทึกด่วน บันทึกหัวข้อทันทีแล้วค่อยเติมรายละเอียดทีหลัง</p>
      </div>
    </div>

    <form @submit.prevent="handleQuickAdd" class="flex flex-col sm:flex-row gap-3">
      <!-- Category selector -->
      <div class="flex items-center gap-1.5 p-1 bg-zinc-100 dark:bg-zinc-800/80 rounded-xl self-start">
        <button
          type="button"
          @click="category = 'VOCABULARY'"
          :class="[
            'px-3 py-1.5 text-xs font-semibold rounded-lg transition-all',
            category === 'VOCABULARY'
              ? 'bg-white dark:bg-zinc-700 text-purple-600 dark:text-purple-300 shadow-sm'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
          ]"
        >
          <UIcon name="i-heroicons-language" class="w-3.5 h-3.5 inline mr-1" />
          Vocabulary
        </button>
        <button
          type="button"
          @click="category = 'FRAMEWORK'"
          :class="[
            'px-3 py-1.5 text-xs font-semibold rounded-lg transition-all',
            category === 'FRAMEWORK'
              ? 'bg-white dark:bg-zinc-700 text-emerald-600 dark:text-emerald-300 shadow-sm'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
          ]"
        >
          <UIcon name="i-heroicons-code-bracket" class="w-3.5 h-3.5 inline mr-1" />
          Framework / Lib
        </button>
      </div>

      <!-- Title Input -->
      <div class="flex-1 flex gap-2">
        <UInput
          v-model="title"
          :placeholder="category === 'VOCABULARY' ? 'พิมพ์คำศัพท์ใหม่... (เช่น Idempotent)' : 'พิมพ์ชื่อ Library/Framework... (เช่น Nuxt UI, Pinia)'"
          size="md"
          class="flex-1"
          :ui="{ rounded: 'rounded-xl' }"
          :disabled="isSubmitting"
        />

        <UButton
          type="submit"
          color="primary"
          icon="i-heroicons-plus"
          :loading="isSubmitting"
          :disabled="!title.trim()"
          class="rounded-xl px-4"
        >
          บันทึก
        </UButton>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import type { NoteCategory } from '~/types/note'
import { useNotesStore } from '~/stores/notesStore'

const notesStore = useNotesStore()
const toast = useToast()

const title = ref('')
const category = ref<NoteCategory>('VOCABULARY')
const isSubmitting = ref(false)

const handleQuickAdd = async () => {
  if (!title.value.trim() || isSubmitting.value) return

  isSubmitting.value = true
  try {
    await notesStore.createNote({
      title: title.value.trim(),
      category: category.value,
      content: '',
      tags: []
    })

    toast.add({
      title: 'บันทึกสำเร็จ!',
      description: `เพิ่ม "${title.value.trim()}" ลงใน ${category.value === 'VOCABULARY' ? 'Vocabulary' : 'Framework'} แล้ว`,
      color: 'green'
    })

    title.value = ''
  } catch (error: any) {
    toast.add({
      title: 'เกิดข้อผิดพลาด',
      description: error.data?.statusMessage || 'ไม่สามารถบันทึกโน้ตได้',
      color: 'red'
    })
  } finally {
    isSubmitting.value = false
  }
}
</script>
