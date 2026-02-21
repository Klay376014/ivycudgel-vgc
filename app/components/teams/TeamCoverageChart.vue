<script setup lang="ts">
import type { TeamSlotData } from '~/stores/teamBuilder'
import { POKEMON_TYPES } from '~/types/pokemon'

const props = defineProps<{
  slots: TeamSlotData[]
}>()

// Type effectiveness chart: defender type → attacker type → multiplier
const typeChart: Record<string, Record<string, number>> = {
  normal: { fighting: 2, ghost: 0 },
  fire: { water: 2, ground: 2, rock: 2, fire: 0.5, grass: 0.5, ice: 0.5, bug: 0.5, steel: 0.5, fairy: 0.5 },
  water: { electric: 2, grass: 2, fire: 0.5, water: 0.5, ice: 0.5, steel: 0.5 },
  electric: { ground: 2, electric: 0.5, flying: 0.5, steel: 0.5 },
  grass: { fire: 2, ice: 2, poison: 2, flying: 2, bug: 2, water: 0.5, electric: 0.5, grass: 0.5, ground: 0.5 },
  ice: { fire: 2, fighting: 2, rock: 2, steel: 2, ice: 0.5 },
  fighting: { flying: 2, psychic: 2, fairy: 2, bug: 0.5, rock: 0.5, dark: 0.5 },
  poison: { ground: 2, psychic: 2, fighting: 0.5, poison: 0.5, bug: 0.5, grass: 0.5, fairy: 0.5 },
  ground: { water: 2, grass: 2, ice: 2, electric: 0, poison: 0.5, rock: 0.5 },
  flying: { electric: 2, ice: 2, rock: 2, ground: 0, fighting: 0.5, bug: 0.5, grass: 0.5 },
  psychic: { bug: 2, ghost: 2, dark: 2, fighting: 0.5, psychic: 0.5 },
  bug: { fire: 2, flying: 2, rock: 2, fighting: 0.5, ground: 0.5, grass: 0.5 },
  rock: { water: 2, grass: 2, fighting: 2, ground: 2, steel: 2, normal: 0.5, fire: 0.5, poison: 0.5, flying: 0.5 },
  ghost: { ghost: 2, dark: 2, normal: 0, fighting: 0, poison: 0.5, bug: 0.5 },
  dragon: { ice: 2, dragon: 2, fairy: 2, fire: 0.5, water: 0.5, electric: 0.5, grass: 0.5 },
  dark: { fighting: 2, bug: 2, fairy: 2, psychic: 0, ghost: 0.5, dark: 0.5 },
  steel: { fire: 2, fighting: 2, ground: 2, normal: 0.5, grass: 0.5, ice: 0.5, flying: 0.5, psychic: 0.5, bug: 0.5, rock: 0.5, dragon: 0.5, steel: 0.5, fairy: 0.5, poison: 0 },
  fairy: { poison: 2, steel: 2, fighting: 0.5, bug: 0.5, dark: 0.5, dragon: 0 },
}

function getDefenseMultiplier(attackType: string, defType1: string, defType2: string): number {
  let mult = 1
  const chart1 = typeChart[defType1.toLowerCase()]
  if (chart1?.[attackType]) mult *= chart1[attackType]
  else if (chart1?.[attackType] === 0) mult = 0
  if (defType2) {
    const chart2 = typeChart[defType2.toLowerCase()]
    if (chart2?.[attackType] === 0) mult = 0
    else if (chart2?.[attackType]) mult *= chart2[attackType]
  }
  return mult
}

const activeSlots = computed(() => props.slots.filter(s => s.name && s.primaryType))
console.log(props.slots)
const coverage = computed(() => {
  return POKEMON_TYPES.map((atkType) => {
    let weak = 0
    let resist = 0
    let immune = 0
    for (const slot of activeSlots.value) {
      const mult = getDefenseMultiplier(atkType.toLowerCase(), slot.primaryType, slot.secondaryType)
      if (mult === 0) immune++
      else if (mult >= 2) weak++
      else if (mult <= 0.5) resist++
    }
    return { type: atkType, weak, resist, immune }
  })
})
</script>

<template>
  <div v-if="activeSlots.length >= 2">
    <div class="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="row in coverage"
        :key="row.type"
        class="flex items-center gap-2"
      >
        <PokemonTypeBadge :type="row.type" class="w-20 justify-center" />
        <div class="flex flex-1 gap-1">
          <span
            v-for="_ in row.weak"
            :key="`w${_}`"
            class="size-4 rounded-sm bg-red-500"
            :title="`Weak ×${row.weak}`"
          />
          <span
            v-for="_ in row.resist"
            :key="`r${_}`"
            class="size-4 rounded-sm bg-green-500"
            :title="`Resist ×${row.resist}`"
          />
          <span
            v-for="_ in row.immune"
            :key="`i${_}`"
            class="size-4 rounded-sm bg-gray-400"
            :title="`Immune ×${row.immune}`"
          />
        </div>
        <span class="w-8 text-right text-xs tabular-nums text-muted-foreground">
          {{ row.weak > 0 ? `-${row.weak}` : '' }}
        </span>
      </div>
    </div>
    <div class="flex items-center gap-3 pt-4 text-xs text-muted-foreground">
      <span class="flex items-center gap-1"><span class="inline-block size-3 rounded-sm bg-red-500" /> Weak</span>
      <span class="flex items-center gap-1"><span class="inline-block size-3 rounded-sm bg-green-500" /> Resist</span>
      <span class="flex items-center gap-1"><span class="inline-block size-3 rounded-sm bg-gray-400" /> Immune</span>
    </div>
  </div>
  <p v-else class="py-4 text-center text-sm text-muted-foreground">
    Add at least 2 Pokémon with types to see coverage analysis
  </p>
</template>
