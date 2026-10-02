import { defineStore } from 'pinia'
import type { NoteItem, CreateNoteInput, UpdateNoteInput, NoteCategory } from '~/types/note'

export const useNotesStore = defineStore('notes', () => {
  const notes = ref<NoteItem[]>([])
  const isLoading = ref(false)
  const activeCategory = ref<'ALL' | NoteCategory>('ALL')
  const searchQuery = ref('')
  const selectedTag = ref<string | null>(null)

  const fetchNotes = async () => {
    isLoading.value = true
    try {
      const queryParams: Record<string, string> = {}
      if (activeCategory.value !== 'ALL') {
        queryParams.category = activeCategory.value
      }
      if (searchQuery.value.trim()) {
        queryParams.search = searchQuery.value.trim()
      }
      if (selectedTag.value) {
        queryParams.tag = selectedTag.value
      }

      const data = await $fetch<NoteItem[]>('/api/notes', {
        query: queryParams
      })
      notes.value = data
    } catch (error) {
      console.error('Failed to fetch notes:', error)
    } finally {
      isLoading.value = false
    }
  }

  const createNote = async (input: CreateNoteInput) => {
    const newNote = await $fetch<NoteItem>('/api/notes', {
      method: 'POST',
      body: input
    })
    notes.value.unshift(newNote)
    return newNote
  }

  const updateNote = async (id: string, input: UpdateNoteInput) => {
    const updated = await $fetch<NoteItem>(`/api/notes/${id}`, {
      method: 'PUT',
      body: input
    })
    const index = notes.value.findIndex(n => n.id === id)
    if (index !== -1) {
      notes.value[index] = updated
    }
    return updated
  }

  const deleteNote = async (id: string) => {
    await $fetch(`/api/notes/${id}`, {
      method: 'DELETE'
    })
    notes.value = notes.value.filter(n => n.id !== id)
  }

  const vocabularyCount = computed(() =>
    notes.value.filter(n => n.category === 'VOCABULARY').length
  )

  const frameworkCount = computed(() =>
    notes.value.filter(n => n.category === 'FRAMEWORK').length
  )

  const libraryCount = computed(() =>
    notes.value.filter(n => n.category === 'LIBRARY').length
  )

  const allTags = computed(() => {
    const set = new Set<string>()
    notes.value.forEach(note => {
      note.tags?.forEach(tag => set.add(tag))
    })
    return Array.from(set)
  })

  return {
    notes,
    isLoading,
    activeCategory,
    searchQuery,
    selectedTag,
    fetchNotes,
    createNote,
    updateNote,
    deleteNote,
    vocabularyCount,
    frameworkCount,
    libraryCount,
    allTags
  }
})
