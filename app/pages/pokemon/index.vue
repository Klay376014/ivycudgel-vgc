<script setup lang="ts">
import type { LocalizedName } from '~/types/pokemon'
import { POKEMON_TYPES } from '~/types/pokemon'
import { Search } from 'lucide-vue-next'

definePageMeta({ layout: 'dashboard' })

const { t, locale } = useI18n()

interface UsageRankItem {
  species_id: number
  name: LocalizedName
  primary_type: string
  secondary_type: string
  usage_rate: number
  sprite_url: string
  top_item: LocalizedName
  top_ability: LocalizedName
}

const { data: ranking } = useApi<UsageRankItem[]>('/api/usage')

const searchQuery = ref('')
const selectedType = ref('all')
const sortBy = ref<'usage' | 'name'>('usage')

function getLocalName(name: LocalizedName): string {
  return name[locale.value as keyof LocalizedName] ?? name.en ?? ''
}

const filteredRanking = computed(() => {
  if (!ranking.value) return []

  let result = [...ranking.value]

  // Type filter
  if (selectedType.value && selectedType.value !== 'all') {
    result = result.filter(
      p => p.primary_type === selectedType.value || p.secondary_type === selectedType.value,
    )
  }

  // Name search
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(p => getLocalName(p.name).toLowerCase().includes(query))
  }

  // Sort
  if (sortBy.value === 'name') {
    result.sort((a, b) => getLocalName(a.name).localeCompare(getLocalName(b.name), locale.value))
  }
  else {
    result.sort((a, b) => b.usage_rate - a.usage_rate)
  }

  return result
})
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-bold">
      {{ t('nav.usage') }}
    </h1>

    <!-- Filters -->
    <div class="flex flex-wrap items-center gap-3">
      <div class="relative w-full sm:w-64">
        <Search class="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
        <Input
          v-model="searchQuery"
          :placeholder="t('common.search')"
          class="pl-9"
        />
      </div>

      <Select v-model="selectedType">
        <SelectTrigger class="w-full sm:w-40">
          <SelectValue :placeholder="t('pokemon.type')" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">
            {{ t('pokemon.type') }}（All）
          </SelectItem>
          <SelectItem v-for="type in POKEMON_TYPES" :key="type" :value="type">
            <span class="capitalize">{{ type }}</span>
          </SelectItem>
        </SelectContent>
      </Select>

      <Select v-model="sortBy">
        <SelectTrigger class="w-full sm:w-40">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="usage">
            {{ t('pokemon.usageRate') }}
          </SelectItem>
          <SelectItem value="name">
            {{ t('pokemon.name') }}
          </SelectItem>
        </SelectContent>
      </Select>
    </div>

    <!-- Table -->
    <Card>
      <CardContent class="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead class="w-16">
                {{ t('pokemon.rank') }}
              </TableHead>
              <TableHead>{{ t('pokemon.name') }}</TableHead>
              <TableHead>{{ t('pokemon.type') }}</TableHead>
              <TableHead class="text-right">
                {{ t('pokemon.usageRate') }}
              </TableHead>
              <TableHead class="hidden md:table-cell">
                {{ t('pokemon.item') }}
              </TableHead>
              <TableHead class="hidden md:table-cell">
                {{ t('pokemon.ability') }}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow
              v-for="(pokemon, index) in filteredRanking"
              :key="pokemon.species_id"
              class="cursor-pointer"
              @click="navigateTo(`/pokemon/${pokemon.species_id}`)"
            >
              <TableCell class="font-bold tabular-nums text-muted-foreground">
                {{ index + 1 }}
              </TableCell>
              <TableCell class="font-medium">
                {{ getLocalName(pokemon.name) }}
              </TableCell>
              <TableCell>
                <div class="flex gap-1">
                  <PokemonTypeBadge :type="pokemon.primary_type" />
                  <PokemonTypeBadge v-if="pokemon.secondary_type" :type="pokemon.secondary_type" />
                </div>
              </TableCell>
              <TableCell class="text-right tabular-nums">
                {{ pokemon.usage_rate }}%
              </TableCell>
              <TableCell class="hidden md:table-cell text-muted-foreground">
                {{ getLocalName(pokemon.top_item) }}
              </TableCell>
              <TableCell class="hidden md:table-cell text-muted-foreground">
                {{ getLocalName(pokemon.top_ability) }}
              </TableCell>
            </TableRow>
            <TableRow v-if="filteredRanking.length === 0">
              <TableCell :colspan="6" class="text-center py-8 text-muted-foreground">
                No results found
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </div>
</template>
