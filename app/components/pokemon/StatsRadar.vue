<script setup lang="ts">
const props = defineProps<{
  hp: number
  attack: number
  defense: number
  spAttack: number
  spDefense: number
  speed: number
}>()

const MAX_STAT = 255
const SIZE = 200
const CENTER = SIZE / 2
const RADIUS = 80

const labels = ['HP', 'Atk', 'Def', 'SpA', 'SpD', 'Spe']

function polarToXY(angle: number, radius: number): { x: number, y: number } {
  const rad = (angle - 90) * (Math.PI / 180)
  return {
    x: CENTER + radius * Math.cos(rad),
    y: CENTER + radius * Math.sin(rad),
  }
}

const stats = computed(() => [
  props.hp, props.attack, props.defense,
  props.spAttack, props.spDefense, props.speed,
])

const axes = computed(() =>
  labels.map((_, i) => {
    const angle = (360 / 6) * i
    const outer = polarToXY(angle, RADIUS)
    return { x1: CENTER, y1: CENTER, x2: outer.x, y2: outer.y }
  }),
)

const gridLevels = [0.25, 0.5, 0.75, 1]

function hexagonPoints(radius: number): string {
  return Array.from({ length: 6 }, (_, i) => {
    const { x, y } = polarToXY((360 / 6) * i, radius)
    return `${x},${y}`
  }).join(' ')
}

const statPoints = computed(() =>
  stats.value.map((stat, i) => {
    const ratio = Math.min(stat / MAX_STAT, 1)
    const angle = (360 / 6) * i
    return polarToXY(angle, RADIUS * ratio)
  }).map(p => `${p.x},${p.y}`).join(' '),
)

const labelPositions = computed(() =>
  labels.map((label, i) => {
    const angle = (360 / 6) * i
    const pos = polarToXY(angle, RADIUS + 16)
    return { label, x: pos.x, y: pos.y }
  }),
)
</script>

<template>
  <svg :viewBox="`0 0 ${SIZE} ${SIZE}`" class="w-full max-w-[250px]">
    <!-- Grid -->
    <polygon
      v-for="level in gridLevels"
      :key="level"
      :points="hexagonPoints(RADIUS * level)"
      fill="none"
      stroke="currentColor"
      class="text-border"
      stroke-width="0.5"
    />
    <!-- Axes -->
    <line
      v-for="(axis, i) in axes"
      :key="i"
      :x1="axis.x1" :y1="axis.y1"
      :x2="axis.x2" :y2="axis.y2"
      stroke="currentColor"
      class="text-border"
      stroke-width="0.5"
    />
    <!-- Stat polygon -->
    <polygon
      :points="statPoints"
      class="fill-primary/20 stroke-primary"
      stroke-width="2"
    />
    <!-- Stat dots -->
    <circle
      v-for="(stat, i) in stats"
      :key="i"
      :cx="polarToXY((360 / 6) * i, RADIUS * Math.min(stat / MAX_STAT, 1)).x"
      :cy="polarToXY((360 / 6) * i, RADIUS * Math.min(stat / MAX_STAT, 1)).y"
      r="3"
      class="fill-primary"
    />
    <!-- Labels -->
    <text
      v-for="lp in labelPositions"
      :key="lp.label"
      :x="lp.x" :y="lp.y"
      text-anchor="middle"
      dominant-baseline="central"
      class="fill-muted-foreground text-[10px]"
    >
      {{ lp.label }}
    </text>
  </svg>
</template>
