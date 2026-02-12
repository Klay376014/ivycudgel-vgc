<script setup lang="ts">
</script>

<template>
  <header class="flex h-14 items-center gap-3 border-b px-4">
    <SidebarTrigger aria-label="Toggle sidebar" />
    <Separator orientation="vertical" class="h-6" />
    <CommonSearchInput class="max-w-sm" />
    <div class="ml-auto flex items-center gap-2">
      <CommonSeasonSelector />
      <CommonLocaleSwitcher />
      <CommonThemeToggle />
    </div>
  </header>
</template>
