<script setup lang="ts">
</script>

<template>
  <SidebarProvider>
    <LayoutSidebar />
    <SidebarInset>
      <LayoutTopBar />
      <main class="flex-1 overflow-auto p-6">
        <slot />
      </main>
    </SidebarInset>
  </SidebarProvider>
</template>
