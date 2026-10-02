<template>
  <UModal
    :model-value="modelValue"
    @update:model-value="$emit('update:modelValue', $event)"
    :ui="{ width: 'sm:max-w-2xl', rounded: 'rounded-3xl' }"
  >
    <div class="p-6 space-y-5 bg-white dark:bg-zinc-900 rounded-3xl">
      <!-- Modal Header -->
      <div class="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <UIcon :name="isEdit ? 'i-heroicons-pencil-square' : 'i-heroicons-plus'" class="w-5 h-5" />
          </div>
          <h3 class="text-lg font-bold text-zinc-900 dark:text-white">
            {{ isEdit ? 'แก้ไขโน้ต' : 'เพิ่มโน้ตใหม่' }}
          </h3>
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
      <div class="space-y-4">
        <!-- Category Toggle -->
        <div>
          <label class="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5">
            หมวดหมู่ (Category)
          </label>
          <div class="grid grid-cols-3 gap-2">
            <button
              type="button"
              @click="category = 'VOCABULARY'"
              :class="[
                'py-2 px-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all',
                category === 'VOCABULARY'
                  ? 'bg-purple-50 dark:bg-purple-950/40 border-purple-300 dark:border-purple-800 text-purple-700 dark:text-purple-300 shadow-sm'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
              ]"
            >
              <UIcon name="i-heroicons-language" class="w-4 h-4 shrink-0" />
              <span>Vocabulary</span>
            </button>
            <button
              type="button"
              @click="category = 'FRAMEWORK'"
              :class="[
                'py-2 px-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all',
                category === 'FRAMEWORK'
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 shadow-sm'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
              ]"
            >
              <UIcon name="i-heroicons-cube-transparent" class="w-4 h-4 shrink-0" />
              <span>Framework</span>
            </button>
            <button
              type="button"
              @click="category = 'LIBRARY'"
              :class="[
                'py-2 px-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all',
                category === 'LIBRARY'
                  ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-300 dark:border-blue-800 text-blue-700 dark:text-blue-300 shadow-sm'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
              ]"
            >
              <UIcon name="i-heroicons-rectangle-stack" class="w-4 h-4 shrink-0" />
              <span>Library</span>
            </button>
          </div>
        </div>

        <!-- Title Input -->
        <div>
          <label class="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5">
            หัวข้อ / คำศัพท์ <span class="text-red-500">*</span>
          </label>
          <UInput
            v-model="title"
            :placeholder="
              category === 'VOCABULARY'
                ? 'ระบุคำศัพท์ เช่น Idempotent, Polymorphism'
                : category === 'FRAMEWORK'
                ? 'ระบุชื่อ Framework เช่น Nuxt 3, Next.js, Express'
                : 'ระบุชื่อ Library เช่น Pinia, Prisma, Tailwind CSS, Lodash'
            "
            size="md"
            :ui="{ rounded: 'rounded-xl' }"
          />
        </div>

        <!-- Tiptap Rich Text Editor -->
        <div>
          <label class="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5">
            เนื้อหารายละเอียด (Rich Text)
          </label>

          <!-- Tiptap Toolbar -->
          <div class="border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden bg-white dark:bg-zinc-950 focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500">
            <div class="flex flex-wrap items-center gap-1 p-1.5 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300">
              <button
                type="button"
                @click="editor?.chain().focus().toggleBold().run()"
                :class="[
                  'p-1.5 rounded-lg text-xs font-bold transition-colors',
                  editor?.isActive('bold') ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300' : 'hover:bg-zinc-200 dark:hover:bg-zinc-800'
                ]"
                title="Bold"
              >
                <UIcon name="i-heroicons-bold" class="w-4 h-4" />
              </button>
              <button
                type="button"
                @click="editor?.chain().focus().toggleItalic().run()"
                :class="[
                  'p-1.5 rounded-lg text-xs italic transition-colors',
                  editor?.isActive('italic') ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300' : 'hover:bg-zinc-200 dark:hover:bg-zinc-800'
                ]"
                title="Italic"
              >
                <UIcon name="i-heroicons-italic" class="w-4 h-4" />
              </button>
              <button
                type="button"
                @click="editor?.chain().focus().toggleHeading({ level: 2 }).run()"
                :class="[
                  'px-2 py-1 rounded-lg text-xs font-bold transition-colors',
                  editor?.isActive('heading', { level: 2 }) ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300' : 'hover:bg-zinc-200 dark:hover:bg-zinc-800'
                ]"
                title="Heading 2"
              >
                H2
              </button>
              <button
                type="button"
                @click="editor?.chain().focus().toggleHeading({ level: 3 }).run()"
                :class="[
                  'px-2 py-1 rounded-lg text-xs font-bold transition-colors',
                  editor?.isActive('heading', { level: 3 }) ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300' : 'hover:bg-zinc-200 dark:hover:bg-zinc-800'
                ]"
                title="Heading 3"
              >
                H3
              </button>
              <div class="w-[1px] h-4 bg-zinc-300 dark:bg-zinc-700 mx-1" />
              <button
                type="button"
                @click="editor?.chain().focus().toggleBulletList().run()"
                :class="[
                  'p-1.5 rounded-lg text-xs transition-colors',
                  editor?.isActive('bulletList') ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300' : 'hover:bg-zinc-200 dark:hover:bg-zinc-800'
                ]"
                title="Bullet List"
              >
                <UIcon name="i-heroicons-list-bullet" class="w-4 h-4" />
              </button>
              <button
                type="button"
                @click="editor?.chain().focus().toggleOrderedList().run()"
                :class="[
                  'p-1.5 rounded-lg text-xs transition-colors',
                  editor?.isActive('orderedList') ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300' : 'hover:bg-zinc-200 dark:hover:bg-zinc-800'
                ]"
                title="Numbered List"
              >
                <UIcon name="i-heroicons-numbered-list" class="w-4 h-4" />
              </button>
              <button
                type="button"
                @click="editor?.chain().focus().toggleCodeBlock().run()"
                :class="[
                  'p-1.5 rounded-lg text-xs transition-colors',
                  editor?.isActive('codeBlock') ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300' : 'hover:bg-zinc-200 dark:hover:bg-zinc-800'
                ]"
                title="Code Block"
              >
                <UIcon name="i-heroicons-code-bracket-square" class="w-4 h-4" />
              </button>
              <div class="w-[1px] h-4 bg-zinc-300 dark:bg-zinc-700 mx-1" />
              <button
                type="button"
                @click="editor?.chain().focus().undo().run()"
                :disabled="!editor?.can().undo()"
                class="p-1.5 rounded-lg text-xs disabled:opacity-30 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
                title="Undo"
              >
                <UIcon name="i-heroicons-arrow-uturn-left" class="w-4 h-4" />
              </button>
              <button
                type="button"
                @click="editor?.chain().focus().redo().run()"
                :disabled="!editor?.can().redo()"
                class="p-1.5 rounded-lg text-xs disabled:opacity-30 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
                title="Redo"
              >
                <UIcon name="i-heroicons-arrow-uturn-right" class="w-4 h-4" />
              </button>
            </div>

            <!-- Editor Content View -->
            <editor-content
              :editor="editor"
              class="prose prose-sm dark:prose-invert max-w-none min-h-[160px] max-h-[300px] overflow-y-auto p-3.5 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <!-- Footer Actions -->
      <div class="flex items-center justify-end gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
        <UButton
          color="gray"
          variant="ghost"
          class="rounded-xl px-4"
          @click="closeModal"
          :disabled="isSubmitting"
        >
          ยกเลิก
        </UButton>
        <UButton
          color="primary"
          class="rounded-xl px-5"
          :loading="isSubmitting"
          :disabled="!title.trim()"
          @click="handleSubmit"
        >
          {{ isEdit ? 'บันทึกการแก้ไข' : 'สร้างโน้ต' }}
        </UButton>
      </div>
    </div>
  </UModal>
</template>

<script setup lang="ts">
import { useEditor, EditorContent } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import type { NoteItem, NoteCategory } from '~/types/note'
import { useNotesStore } from '~/stores/notesStore'

const props = defineProps<{
  modelValue: boolean
  note?: NoteItem | null
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'saved'): void
}>()

const notesStore = useNotesStore()
const toast = useToast()

const title = ref('')
const category = ref<NoteCategory>('VOCABULARY')
const isSubmitting = ref(false)

const isEdit = computed(() => !!props.note?.id)

// Tiptap Editor instance
const editor = useEditor({
  extensions: [StarterKit],
  content: '',
  editorProps: {
    attributes: {
      class: 'focus:outline-none min-h-[140px]'
    }
  }
})

// Watch props.note or modal open to sync form data
watch(
  () => [props.modelValue, props.note],
  ([isOpen]) => {
    if (isOpen) {
      if (props.note) {
        title.value = props.note.title
        category.value = props.note.category
        editor.value?.commands.setContent(props.note.content || '')
      } else {
        title.value = ''
        category.value = notesStore.activeCategory !== 'ALL' ? notesStore.activeCategory : 'VOCABULARY'
        editor.value?.commands.setContent('')
      }
    }
  },
  { immediate: true }
)

onBeforeUnmount(() => {
  editor.value?.destroy()
})

const closeModal = () => {
  emit('update:modelValue', false)
}

const handleSubmit = async () => {
  if (!title.value.trim() || isSubmitting.value) return

  isSubmitting.value = true
  const htmlContent = editor.value?.getHTML() || ''

  try {
    if (isEdit.value && props.note) {
      await notesStore.updateNote(props.note.id, {
        title: title.value.trim(),
        category: category.value,
        content: htmlContent
      })
      toast.add({
        title: 'แก้ไขสำเร็จ',
        description: `อัปเดต "${title.value.trim()}" เรียบร้อยแล้ว`,
        color: 'green'
      })
    } else {
      await notesStore.createNote({
        title: title.value.trim(),
        category: category.value,
        content: htmlContent
      })
      toast.add({
        title: 'สร้างโน้ตสำเร็จ',
        description: `เพิ่ม "${title.value.trim()}" เรียบร้อยแล้ว`,
        color: 'green'
      })
    }

    emit('saved')
    closeModal()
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
