<template>
  <div class="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col font-sans transition-colors duration-200">
    <!-- Top Navigation Bar -->
    <header class="sticky top-0 z-40 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-b border-zinc-200/80 dark:border-zinc-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-2xl bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
            <UIcon name="i-heroicons-sparkles" class="w-6 h-6" />
          </div>
          <div>
            <h1 class="font-bold text-lg leading-tight tracking-tight">Life Assistant</h1>
            <p class="text-xs text-zinc-500 dark:text-zinc-400">Personal Workspace</p>
          </div>
        </div>

        <!-- Navigation Links -->
        <nav class="hidden md:flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800/60 p-1 rounded-2xl">
          <UButton
            to="/planner"
            variant="ghost"
            color="gray"
            active-class="bg-white dark:bg-zinc-700 shadow-sm text-indigo-600 dark:text-indigo-400"
            icon="i-heroicons-calendar-days"
            class="rounded-xl px-4 font-medium"
          >
            Life Schedule
          </UButton>
          <UButton
            to="/notes"
            variant="ghost"
            color="gray"
            active-class="bg-white dark:bg-zinc-700 shadow-sm text-indigo-600 dark:text-indigo-400"
            icon="i-heroicons-book-open"
            class="rounded-xl px-4 font-medium"
          >
            Notes & Vocab
          </UButton>
          <UButton
            to="/chat"
            variant="ghost"
            color="gray"
            active-class="bg-white dark:bg-zinc-700 shadow-sm text-indigo-600 dark:text-indigo-400"
            icon="i-heroicons-chat-bubble-left-right"
            class="rounded-xl px-4 font-medium"
          >
            AI Assistant
          </UButton>
        </nav>

        <!-- Right actions (Color mode toggle) -->
        <div class="flex items-center gap-2">
          <ClientOnly>
            <UButton
              :icon="colorMode.value === 'dark' ? 'i-heroicons-moon-20-solid' : 'i-heroicons-sun-20-solid'"
              color="gray"
              variant="ghost"
              aria-label="Theme"
              class="rounded-xl"
              @click="toggleColorMode"
            />
            <template #fallback>
              <div class="w-8 h-8" />
            </template>
          </ClientOnly>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <NuxtPage />
    </main>

    <!-- Mobile Bottom Navigation Bar -->
    <div class="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border-t border-zinc-200 dark:border-zinc-800 px-4 py-2 flex justify-around">
      <UButton
        to="/planner"
        variant="ghost"
        color="gray"
        active-class="text-indigo-600 dark:text-indigo-400 font-semibold"
        icon="i-heroicons-calendar-days"
        class="flex-col text-xs rounded-xl"
      >
        Schedule
      </UButton>
      <UButton
        to="/notes"
        variant="ghost"
        color="gray"
        active-class="text-indigo-600 dark:text-indigo-400 font-semibold"
        icon="i-heroicons-book-open"
        class="flex-col text-xs rounded-xl"
      >
        Notes
      </UButton>
      <UButton
        to="/chat"
        variant="ghost"
        color="gray"
        active-class="text-indigo-600 dark:text-indigo-400 font-semibold"
        icon="i-heroicons-chat-bubble-left-right"
        class="flex-col text-xs rounded-xl"
      >
        AI Chat
      </UButton>
    </div>

    <!-- Nuxt Notifications / Toast -->
    <UNotifications />
  </div>
</template>

<script setup lang="ts">
const colorMode = useColorMode()

const toggleColorMode = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>
