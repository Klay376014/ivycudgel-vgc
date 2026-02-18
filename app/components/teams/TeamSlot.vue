<script setup lang="ts">
import type { TeamSlotData } from '~/stores/teamBuilder'
import { Plus, X } from 'lucide-vue-next'

const props = defineProps<{
  slot: TeamSlotData
  index: number
}>()

const emit = defineEmits<{
  select: [index: number]
  clear: [index: number]
  edit: [index: number]
}>()
</script>

<template>
  <Card
    class="relative cursor-pointer transition-colors hover:bg-accent"
    @click="props.slot.name ? emit('edit', props.index) : emit('select', props.index)"
  >
    <CardContent class="flex flex-col items-center gap-2 p-4">
      <template v-if="props.slot.name">
        <Button
          variant="ghost"
          size="icon"
          class="absolute right-1 top-1 size-6"
          @click.stop="emit('clear', props.index)"
        >
          <X class="size-3" />
        </Button>
        <div class="flex size-16 items-center justify-center rounded-full bg-muted text-lg font-bold text-muted-foreground">
          {{ props.slot.name.slice(0, 2) }}
        </div>
        <p class="text-center text-sm font-medium">
          {{ props.slot.name }}
        </p>
        <div v-if="props.slot.item" class="text-xs text-muted-foreground">
          {{ props.slot.item }}
        </div>
      </template>
      <template v-else>
        <div class="flex size-16 items-center justify-center rounded-full border-2 border-dashed border-muted-foreground/30">
          <Plus class="size-6 text-muted-foreground/50" />
        </div>
        <p class="text-sm text-muted-foreground">
          Slot {{ props.index + 1 }}
        </p>
      </template>
    </CardContent>
  </Card>
</template>
