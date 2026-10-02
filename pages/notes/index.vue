<template>
  <div class="space-y-6 max-w-7xl mx-auto pb-16">
    <!-- Header Section -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight flex items-center gap-2">
          <span>Notes & Learning Hub</span>
          <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
            {{ notesStore.notes.length }} รายการ
          </span>
        </h1>
        <p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          คลังความรู้ส่วนตัว: จดบันทึกคำศัพท์และเทคโนโลยีใหม่ พร้อมเชื่อมกับ AI Assistant
        </p>
      </div>

      <div class="flex items-center gap-2">
        <UButton
          color="primary"
          icon="i-heroicons-plus-circle"
          class="rounded-xl px-4 py-2 font-semibold shadow-sm"
          @click="openCreateModal"
        >
          เขียนโน้ตใหม่
        </UButton>
      </div>
    </div>

    <!-- Filters & Search Toolbar -->
    <div class="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
      <!-- Category Tabs -->
      <div class="flex items-center gap-1.5 p-1 bg-zinc-100 dark:bg-zinc-800/80 rounded-xl overflow-x-auto">
        <button
          type="button"
          @click="setCategory('ALL')"
          :class="[
            'px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap',
            notesStore.activeCategory === 'ALL'
              ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-sm'
              : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
          ]"
        >
          ทั้งหมด ({{ notesStore.notes.length }})
        </button>
        <button
          type="button"
          @click="setCategory('VOCABULARY')"
          :class="[
            'px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap flex items-center gap-1.5',
            notesStore.activeCategory === 'VOCABULARY'
              ? 'bg-white dark:bg-zinc-700 text-purple-600 dark:text-purple-300 shadow-sm'
              : 'text-zinc-500 dark:text-zinc-400 hover:text-purple-600 dark:hover:text-purple-300'
          ]"
        >
          <UIcon name="i-heroicons-language" class="w-3.5 h-3.5" />
          Vocabulary ({{ notesStore.vocabularyCount }})
        </button>
        <button
          type="button"
          @click="setCategory('FRAMEWORK')"
          :class="[
            'px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap flex items-center gap-1.5',
            notesStore.activeCategory === 'FRAMEWORK'
              ? 'bg-white dark:bg-zinc-700 text-emerald-600 dark:text-emerald-300 shadow-sm'
              : 'text-zinc-500 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-300'
          ]"
        >
          <UIcon name="i-heroicons-cube-transparent" class="w-3.5 h-3.5" />
          Framework ({{ notesStore.frameworkCount }})
        </button>
        <button
          type="button"
          @click="setCategory('LIBRARY')"
          :class="[
            'px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap flex items-center gap-1.5',
            notesStore.activeCategory === 'LIBRARY'
              ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-blue-300 shadow-sm'
              : 'text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-300'
          ]"
        >
          <UIcon name="i-heroicons-rectangle-stack" class="w-3.5 h-3.5" />
          Library ({{ notesStore.libraryCount }})
        </button>
      </div>

      <!-- Search Box -->
      <div class="w-full md:w-72">
        <UInput
          v-model="notesStore.searchQuery"
          icon="i-heroicons-magnifying-glass"
          placeholder="ค้นหาโน้ตหรือคำศัพท์..."
          :ui="{ rounded: 'rounded-xl' }"
          @update:model-value="debounceSearch"
        />
      </div>
    </div>

    <!-- Loading Skeleton -->
    <div v-if="notesStore.isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="i in 6"
        :key="i"
        class="h-44 rounded-2xl bg-zinc-100 dark:bg-zinc-800 animate-pulse"
      />
    </div>

    <!-- Empty State -->
    <div
      v-else-if="notesStore.notes.length === 0"
      class="text-center py-16 px-4 bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-3xl"
    >
      <div class="w-16 h-16 mx-auto rounded-3xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
        <UIcon name="i-heroicons-book-open" class="w-8 h-8" />
      </div>
      <h3 class="text-lg font-bold text-zinc-900 dark:text-white">ยังไม่มีโน้ตในหมวดนี้</h3>
      <p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto">
        คลิกปุ่ม "เขียนโน้ตใหม่" เพื่อเริ่มบันทึกคำศัพท์ เฟรมเวิร์ก หรือไลบรารี
      </p>
      <div class="mt-6">
        <UButton
          color="primary"
          icon="i-heroicons-plus"
          class="rounded-xl px-5"
          @click="openCreateModal"
        >
          สร้างโน้ตแรกของคุณ
        </UButton>
      </div>
    </div>

    <!-- Notes Grid -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <NoteCard
        v-for="note in notesStore.notes"
        :key="note.id"
        :note="note"
        @edit="openEditModal"
        @delete="confirmDelete"
      />
    </div>

    <!-- Editor Modal -->
    <NoteEditorModal
      v-model="isEditorModalOpen"
      :note="editingNote"
      @saved="notesStore.fetchNotes()"
    />

    <!-- Delete Confirmation Modal -->
    <UModal v-model="isDeleteModalOpen" :ui="{ rounded: 'rounded-2xl', width: 'sm:max-w-md' }">
      <div class="p-6 bg-white dark:bg-zinc-900 rounded-2xl space-y-4">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-950/50 text-red-600 dark:text-red-400 flex items-center justify-center">
            <UIcon name="i-heroicons-exclamation-triangle" class="w-6 h-6" />
          </div>
          <div>
            <h3 class="text-base font-bold text-zinc-900 dark:text-white">ยืนยันการลบโน้ต</h3>
            <p class="text-xs text-zinc-500 dark:text-zinc-400">การกระทำนี้ไม่สามารถย้อนกลับได้</p>
          </div>
        </div>

        <p class="text-sm text-zinc-600 dark:text-zinc-300">
          คุณต้องการลบโน้ตนี้ใช่หรือไม่? ข้อมูลทั้งหมดจะถูกลบออกจากฐานข้อมูล
        </p>

        <div class="flex justify-end gap-2 pt-2">
          <UButton
            color="gray"
            variant="ghost"
            class="rounded-xl"
            @click="isDeleteModalOpen = false"
          >
            ยกเลิก
          </UButton>
          <UButton
            color="red"
            class="rounded-xl px-4"
            :loading="isDeleting"
            @click="handleDelete"
          >
            ลบโน้ต
          </UButton>
        </div>
      </div>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import { useNotesStore } from '~/stores/notesStore'
import type { NoteItem, NoteCategory } from '~/types/note'
import NoteCard from '~/components/notes/NoteCard.vue'
import NoteEditorModal from '~/components/notes/NoteEditorModal.vue'

const notesStore = useNotesStore()
const toast = useToast()

const isEditorModalOpen = ref(false)
const editingNote = ref<NoteItem | null>(null)

const isDeleteModalOpen = ref(false)
const noteToDeleteId = ref<string | null>(null)
const isDeleting = ref(false)

// Initial fetch
onMounted(() => {
  notesStore.fetchNotes()
})

const setCategory = (cat: 'ALL' | NoteCategory) => {
  notesStore.activeCategory = cat
  notesStore.fetchNotes()
}

let searchTimer: NodeJS.Timeout
const debounceSearch = () => {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => {
    notesStore.fetchNotes()
  }, 350)
}

const openCreateModal = () => {
  editingNote.value = null
  isEditorModalOpen.value = true
}

const openEditModal = (note: NoteItem) => {
  editingNote.value = note
  isEditorModalOpen.value = true
}

const confirmDelete = (id: string) => {
  noteToDeleteId.value = id
  isDeleteModalOpen.value = true
}

const handleDelete = async () => {
  if (!noteToDeleteId.value) return
  isDeleting.value = true
  try {
    await notesStore.deleteNote(noteToDeleteId.value)
    toast.add({
      title: 'ลบโน้ตสำเร็จ',
      color: 'green'
    })
    isDeleteModalOpen.value = false
  } catch (error: any) {
    toast.add({
      title: 'เกิดข้อผิดพลาด',
      description: error.data?.statusMessage || 'ไม่สามารถลบโน้ตได้',
      color: 'red'
    })
  } finally {
    isDeleting.value = false
    noteToDeleteId.value = null
  }
}
</script>
