<script setup lang="ts">
defineProps<{
  label: string
  percentage: number
}>()
</script>

<template>
  <div class="flex items-center gap-3">
    <span class="w-28 shrink-0 truncate text-sm">{{ label }}</span>
    <div class="relative h-5 flex-1 overflow-hidden rounded-full bg-muted">
      <div
        class="h-full rounded-full bg-primary transition-all"
        :style="{ width: `${Math.min(percentage, 100)}%` }"
      />
    </div>
    <span class="w-14 shrink-0 text-right text-sm tabular-nums text-muted-foreground">
      {{ percentage }}%
    </span>
  </div>
</template>
