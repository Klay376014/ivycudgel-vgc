<script setup lang="ts">
import type { LocalizedName } from '~/types/pokemon'
import { ArrowLeft } from 'lucide-vue-next'

definePageMeta({ layout: 'dashboard' })

const route = useRoute()
const { t, locale } = useI18n()
const season = useState('season', () => 'reg-h')

const pokemonId = computed(() => Number(route.params.id))

const { data: pokemon } = usePokemonDetail(pokemonId)
const { data: usage } = usePokemonUsage(pokemonId, season)

function getLocalName(name: LocalizedName): string {
  return name[locale.value as keyof LocalizedName] ?? name.en ?? ''
}

const statEntries = computed(() => {
  if (!pokemon.value) return []
  return [
    { key: 'hp', label: t('pokemon.hp'), value: pokemon.value.hp },
    { key: 'attack', label: t('pokemon.attack'), value: pokemon.value.attack },
    { key: 'defense', label: t('pokemon.defense'), value: pokemon.value.defense },
    { key: 'spAttack', label: t('pokemon.spAttack'), value: pokemon.value.sp_attack },
    { key: 'spDefense', label: t('pokemon.spDefense'), value: pokemon.value.sp_defense },
    { key: 'speed', label: t('pokemon.speed'), value: pokemon.value.speed },
  ]
})

const statTotal = computed(() => statEntries.value.reduce((sum, s) => sum + s.value, 0))

const abilities = computed(() => {
  if (!pokemon.value) return []
  return [
    pokemon.value.ability1,
    pokemon.value.ability2,
    pokemon.value.ability_hidden,
  ].filter(Boolean)
})

// Mock teams data for the teams tab
const mockTeams = computed(() => {
  if (!usage.value?.teammates.length) return []
  return [
    {
      usage_rate: 8.2,
      members: [
        pokemonId.value,
        ...usage.value.teammates.slice(0, 5).map(t => t.id),
      ],
    },
  ]
})
</script>

<template>
  <div class="space-y-6">
    <!-- Back button -->
    <Button variant="ghost" size="sm" @click="navigateTo('/pokemon')">
      <ArrowLeft class="mr-1 size-4" />
      {{ t('nav.usage') }}
    </Button>

    <!-- Loading state -->
    <div v-if="!pokemon" class="py-12 text-center text-muted-foreground">
      Loading...
    </div>

    <template v-else>
      <!-- Top section: artwork + info + radar -->
      <div class="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <!-- Artwork -->
        <div class="shrink-0">
          <img
            v-if="pokemon.artwork_url"
            :src="pokemon.artwork_url"
            :alt="pokemon.form_name"
            class="size-48 object-contain"
          >
          <div v-else class="flex size-48 items-center justify-center rounded-lg bg-muted">
            <span class="text-4xl text-muted-foreground">#{{ pokemon.species_id }}</span>
          </div>
        </div>

        <!-- Info -->
        <div class="flex-1 space-y-3 text-center sm:text-left">
          <div>
            <p class="text-sm text-muted-foreground tabular-nums">
              #{{ pokemon.species_id }}
            </p>
            <h1 class="text-3xl font-bold">
              {{ pokemon.form_name }}
            </h1>
          </div>
          <div class="flex justify-center gap-2 sm:justify-start">
            <PokemonTypeBadge :type="pokemon.primary_type" />
            <PokemonTypeBadge v-if="pokemon.secondary_type" :type="pokemon.secondary_type" />
          </div>
          <p v-if="usage" class="text-sm text-muted-foreground">
            {{ t('pokemon.usageRate') }}: <span class="font-medium tabular-nums">{{ usage.usage_rate }}%</span>
          </p>
        </div>

        <!-- Radar chart -->
        <div class="shrink-0">
          <PokemonStatsRadar
            :hp="pokemon.hp"
            :attack="pokemon.attack"
            :defense="pokemon.defense"
            :sp-attack="pokemon.sp_attack"
            :sp-defense="pokemon.sp_defense"
            :speed="pokemon.speed"
          />
        </div>
      </div>

      <!-- Tabs -->
      <Tabs default-value="vgc">
        <TabsList>
          <TabsTrigger value="vgc">
            VGC
          </TabsTrigger>
          <TabsTrigger value="base">
            {{ t('pokemon.baseStats') }}
          </TabsTrigger>
          <TabsTrigger value="teams">
            {{ t('teams.popular') }}
          </TabsTrigger>
        </TabsList>

        <!-- VGC Data Tab -->
        <TabsContent value="vgc" class="space-y-6">
          <template v-if="usage && usage.usage_rate > 0">
            <Card>
              <CardHeader>
                <CardTitle>{{ t('pokemon.moves') }}</CardTitle>
              </CardHeader>
              <CardContent class="space-y-2">
                <PokemonUsageBar
                  v-for="move in usage.moves"
                  :key="move.id"
                  :label="getLocalName(move.name)"
                  :percentage="move.usage_rate"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{{ t('pokemon.item') }}</CardTitle>
              </CardHeader>
              <CardContent class="space-y-2">
                <PokemonUsageBar
                  v-for="item in usage.items"
                  :key="item.id"
                  :label="getLocalName(item.name)"
                  :percentage="item.usage_rate"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{{ t('pokemon.ability') }}</CardTitle>
              </CardHeader>
              <CardContent class="space-y-2">
                <PokemonUsageBar
                  v-for="ability in usage.abilities"
                  :key="ability.id"
                  :label="getLocalName(ability.name)"
                  :percentage="ability.usage_rate"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{{ t('pokemon.teammates') }}</CardTitle>
              </CardHeader>
              <CardContent class="space-y-2">
                <PokemonUsageBar
                  v-for="mate in usage.teammates"
                  :key="mate.id"
                  :label="getLocalName(mate.name)"
                  :percentage="mate.usage_rate"
                />
              </CardContent>
            </Card>
          </template>

          <div v-else class="py-8 text-center text-muted-foreground">
            No VGC data available
          </div>
        </TabsContent>

        <!-- Base Stats Tab -->
        <TabsContent value="base" class="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{{ t('pokemon.baseStats') }}</CardTitle>
            </CardHeader>
            <CardContent>
              <div class="space-y-3">
                <div v-for="stat in statEntries" :key="stat.key" class="flex items-center gap-3">
                  <span class="w-16 shrink-0 text-sm text-muted-foreground">{{ stat.label }}</span>
                  <span class="w-10 shrink-0 text-right text-sm font-medium tabular-nums">{{ stat.value }}</span>
                  <div class="relative h-4 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      class="h-full rounded-full transition-all"
                      :class="stat.value >= 100 ? 'bg-green-500' : stat.value >= 60 ? 'bg-primary' : 'bg-orange-400'"
                      :style="{ width: `${(stat.value / 255) * 100}%` }"
                    />
                  </div>
                </div>
                <Separator />
                <div class="flex items-center gap-3">
                  <span class="w-16 shrink-0 text-sm font-medium">Total</span>
                  <span class="w-10 shrink-0 text-right text-sm font-bold tabular-nums">{{ statTotal }}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{{ t('pokemon.ability') }}</CardTitle>
            </CardHeader>
            <CardContent>
              <div class="flex flex-wrap gap-2">
                <Badge v-for="ability in abilities" :key="ability" variant="secondary">
                  {{ ability }}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <!-- Teams Tab -->
        <TabsContent value="teams">
          <Card v-if="mockTeams.length > 0">
            <CardHeader>
              <CardTitle>{{ t('teams.popular') }}</CardTitle>
            </CardHeader>
            <CardContent class="space-y-4">
              <div
                v-for="(team, index) in mockTeams"
                :key="index"
                class="flex items-center gap-4 rounded-lg border p-3"
              >
                <div class="flex gap-2">
                  <div
                    v-for="memberId in team.members"
                    :key="memberId"
                    class="flex size-10 items-center justify-center rounded-full bg-muted text-xs text-muted-foreground"
                  >
                    #{{ memberId }}
                  </div>
                </div>
                <span class="ml-auto text-sm tabular-nums text-muted-foreground">
                  {{ team.usage_rate }}%
                </span>
              </div>
            </CardContent>
          </Card>
          <div v-else class="py-8 text-center text-muted-foreground">
            No team data available
          </div>
        </TabsContent>
      </Tabs>
    </template>
  </div>
</template>
