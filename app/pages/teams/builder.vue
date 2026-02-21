<script setup lang="ts">
import type { TeamSlotData } from '~/stores/teamBuilder'
import { NATURES, POKEMON_TYPES } from '~/types/pokemon'
import { RotateCcw, Save, Trash2 } from 'lucide-vue-next'

definePageMeta({ layout: 'dashboard' })

const { t } = useI18n()
const store = useTeamBuilderStore()

const STAT_LABELS: { key: keyof TeamSlotData['evs'], label: string }[] = [
  { key: 'hp', label: 'HP' },
  { key: 'attack', label: 'Atk' },
  { key: 'defense', label: 'Def' },
  { key: 'specialAttack', label: 'SpA' },
  { key: 'specialDefense', label: 'SpD' },
  { key: 'speed', label: 'Spe' },
]

// Editing state
const editingSlot = ref<number | null>(null)
const searchQuery = ref('')
const selectingSlot = ref<number | null>(null)
const saveDialogOpen = ref(false)
const saveName = ref('')

// Mock pokemon list for search
const pokemonList = [
  { species_id: 445, name: 'Garchomp', primaryType: 'dragon', secondaryType: 'ground' },
  { species_id: 658, name: 'Greninja', primaryType: 'water', secondaryType: 'dark' },
  { species_id: 373, name: 'Salamence', primaryType: 'dragon', secondaryType: 'flying' },
  { species_id: 248, name: 'Tyranitar', primaryType: 'rock', secondaryType: 'dark' },
  { species_id: 887, name: 'Dragapult', primaryType: 'dragon', secondaryType: 'ghost' },
  { species_id: 131, name: 'Lapras', primaryType: 'water', secondaryType: 'ice' },
  { species_id: 778, name: 'Mimikyu', primaryType: 'ghost', secondaryType: 'fairy' },
  { species_id: 812, name: 'Rillaboom', primaryType: 'grass', secondaryType: '' },
  { species_id: 894, name: 'Regieleki', primaryType: 'electric', secondaryType: '' },
  { species_id: 639, name: 'Terrakion', primaryType: 'rock', secondaryType: 'fighting' },
  { species_id: 591, name: 'Amoonguss', primaryType: 'grass', secondaryType: 'poison' },
  { species_id: 143, name: 'Snorlax', primaryType: 'normal', secondaryType: '' },
]

const filteredPokemon = computed(() => {
  if (!searchQuery.value) return pokemonList
  const q = searchQuery.value.toLowerCase()
  return pokemonList.filter(p => p.name.toLowerCase().includes(q))
})

function selectPokemon(p: typeof pokemonList[0]) {
  if (selectingSlot.value === null) return
  store.setSlot(selectingSlot.value, {
    species_id: p.species_id,
    name: p.name,
    primaryType: p.primaryType,
    secondaryType: p.secondaryType,
  })
  selectingSlot.value = null
  searchQuery.value = ''
  editingSlot.value = null
}

function handleSave() {
  if (saveName.value.trim()) {
    store.saveTeam(saveName.value.trim())
    saveName.value = ''
    saveDialogOpen.value = false
  }
}

function handleImport(text: string) {
  store.importShowdown(text)
}

const showExport = ref(false)

const activeSlot = computed(() => {
  if (editingSlot.value === null) return null
  return store.slots[editingSlot.value] ?? null
})
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold">
        {{ t('nav.builder') }}
      </h1>
      <div class="flex gap-2">
        <Button variant="outline" size="sm" @click="store.clearAll(); editingSlot = null">
          <RotateCcw class="mr-1 size-4" />
          Clear All
        </Button>
        <Button variant="outline" size="sm" @click="showExport = !showExport">
          {{ t('teams.export') }} / {{ t('teams.import') }}
        </Button>
        <Button variant="outline" size="sm" @click="saveDialogOpen = !saveDialogOpen">
          <Save class="mr-1 size-4" />
          {{ t('teams.save') }}
        </Button>
      </div>
    </div>

    <!-- Save dialog -->
    <Card v-if="saveDialogOpen">
      <CardContent class="flex items-center gap-3 pt-6">
        <Input v-model="saveName" placeholder="Team name..." class="flex-1" />
        <Button size="sm" :disabled="!saveName.trim()" @click="handleSave">
          {{ t('teams.save') }}
        </Button>
      </CardContent>
    </Card>

    <!-- Export/Import -->
    <Card v-if="showExport">
      <CardContent class="pt-6">
        <TeamsTeamExportDialog
          :export-text="store.toShowdownText()"
          @import="handleImport"
        />
      </CardContent>
    </Card>

    <!-- 6 Slots -->
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      <TeamsTeamSlot
        v-for="(slot, i) in store.slots"
        :key="i"
        :slot="slot"
        :index="i"
        @select="selectingSlot = $event; editingSlot = null"
        @clear="store.clearSlot($event)"
        @edit="editingSlot = editingSlot === $event ? null : $event"
      />
    </div>

    <!-- Pokemon search (when selecting) -->
    <Card v-if="selectingSlot !== null">
      <CardHeader>
        <CardTitle>Select Pokémon for Slot {{ selectingSlot + 1 }}</CardTitle>
      </CardHeader>
      <CardContent class="space-y-3">
        <Input v-model="searchQuery" :placeholder="t('common.search')" />
        <div class="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          <button
            v-for="p in filteredPokemon"
            :key="p.species_id"
            class="flex items-center gap-3 rounded-lg border p-3 text-left transition-colors hover:bg-accent"
            @click="selectPokemon(p)"
          >
            <span class="font-medium">{{ p.name }}</span>
            <div class="ml-auto flex gap-1">
              <PokemonTypeBadge :type="p.primaryType" />
              <PokemonTypeBadge v-if="p.secondaryType" :type="p.secondaryType" />
            </div>
          </button>
        </div>
        <Button variant="ghost" size="sm" @click="selectingSlot = null; searchQuery = ''">
          Cancel
        </Button>
      </CardContent>
    </Card>

    <!-- Pokemon config panel (when editing) -->
    <Card v-if="activeSlot?.name">
      <CardHeader>
        <CardTitle>Configure {{ activeSlot.name }}</CardTitle>
      </CardHeader>
      <CardContent class="space-y-6">
        <!-- Ability / Item / Nature / Tera Type -->
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div class="space-y-1.5">
            <label class="text-sm font-medium">{{ t('pokemon.ability') }}</label>
            <Input v-model="activeSlot.ability" placeholder="Ability" />
          </div>
          <div class="space-y-1.5">
            <label class="text-sm font-medium">{{ t('pokemon.item') }}</label>
            <Input v-model="activeSlot.item" placeholder="Item" />
          </div>
          <div class="space-y-1.5">
            <label class="text-sm font-medium">Nature</label>
            <Select v-model="activeSlot.nature">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem v-for="nature in NATURES" :key="nature" :value="nature">
                  {{ nature }}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div class="space-y-1.5">
            <label class="text-sm font-medium">Tera Type</label>
            <Select v-model="activeSlot.teraType">
              <SelectTrigger>
                <SelectValue placeholder="Tera Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem v-for="type in POKEMON_TYPES" :key="type" :value="type">
                  <span class="capitalize">{{ type }}</span>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <!-- Moves -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium">{{ t('pokemon.moves') }}</label>
          <div class="grid gap-2 sm:grid-cols-2">
            <Input
              v-for="(_, mi) in 4"
              :key="mi"
              v-model="activeSlot.moves[mi]"
              :placeholder="`Move ${mi + 1}`"
            />
          </div>
        </div>

        <!-- EVs -->
        <div class="space-y-1.5">
          <div class="flex items-center justify-between">
            <label class="text-sm font-medium">EVs</label>
            <span class="text-xs tabular-nums" :class="store.evTotal(editingSlot!) > 510 ? 'text-red-500' : 'text-muted-foreground'">
              {{ store.evTotal(editingSlot!) }} / 510
            </span>
          </div>
          <div class="grid grid-cols-3 gap-2 sm:grid-cols-6">
            <div v-for="stat in STAT_LABELS" :key="stat.key" class="space-y-1">
              <label class="text-xs text-muted-foreground">{{ stat.label }}</label>
              <Input
                type="number"
                :model-value="activeSlot.evs[stat.key]"
                min="0"
                max="252"
                class="tabular-nums"
                @update:model-value="store.setEv(editingSlot!, stat.key, Number($event))"
              />
            </div>
          </div>
        </div>

        <!-- IVs -->
        <div class="space-y-1.5">
          <label class="text-sm font-medium">IVs</label>
          <div class="grid grid-cols-3 gap-2 sm:grid-cols-6">
            <div v-for="stat in STAT_LABELS" :key="stat.key" class="space-y-1">
              <label class="text-xs text-muted-foreground">{{ stat.label }}</label>
              <Input
                v-model.number="activeSlot.ivs[stat.key]"
                type="number"
                min="0"
                max="31"
                class="tabular-nums"
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Type Coverage -->
    <Card>
      <CardHeader>
        <CardTitle>{{ t('teams.coverage') }}</CardTitle>
      </CardHeader>
      <CardContent>
        <TeamsTeamCoverageChart :slots="store.slots" />
      </CardContent>
    </Card>

    <!-- Saved Teams -->
    <Card v-if="store.savedTeams.length > 0">
      <CardHeader>
        <CardTitle>{{ t('teams.load') }}</CardTitle>
      </CardHeader>
      <CardContent class="space-y-2">
        <div
          v-for="team in store.savedTeams"
          :key="team.id"
          class="flex items-center justify-between rounded-lg border p-3"
        >
          <div>
            <p class="font-medium">{{ team.name }}</p>
            <p class="text-xs text-muted-foreground">
              {{ new Date(team.updatedAt).toLocaleDateString() }}
            </p>
          </div>
          <div class="flex gap-2">
            <Button variant="outline" size="sm" @click="store.loadTeam(team.id)">
              {{ t('teams.load') }}
            </Button>
            <Button variant="ghost" size="icon" class="size-8" @click="store.deleteTeam(team.id)">
              <Trash2 class="size-3.5" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
