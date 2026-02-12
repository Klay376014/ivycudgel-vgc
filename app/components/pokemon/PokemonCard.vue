<script setup lang="ts">
const props = defineProps<{
  rank: number
  name: string
  usageRate: number
  speciesId: number
}>()
</script>

<template>
  <NuxtLink
    :to="`/pokemon/${props.speciesId}`"
    class="group flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
  >
    <span class="text-lg font-bold text-muted-foreground tabular-nums">
      #{{ props.rank }}
    </span>
    <div class="min-w-0 flex-1">
      <p class="truncate font-medium group-hover:text-accent-foreground">
        {{ props.name }}
      </p>
      <p class="text-sm text-muted-foreground tabular-nums">
        {{ props.usageRate }}%
      </p>
    </div>
  </NuxtLink>
</template>
