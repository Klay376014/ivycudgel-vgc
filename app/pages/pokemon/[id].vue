<script setup lang="ts">
import type { LocalizedName } from '~/types/pokemon'
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-vue-next'

definePageMeta({ layout: 'dashboard' })

const route = useRoute()
const { t, locale } = useI18n()
const season = useState('season', () => 'reg-h')

const pokemonId = computed(() => Number(route.params.id))

const { data: forms } = usePokemonDetail(pokemonId)
const { data: usage } = usePokemonUsage(pokemonId, season)

const selectedFormIndex = ref(0)

const currentForm = computed(() => {
  if (!forms.value?.length) return null
  return forms.value[selectedFormIndex.value]
})

watch(forms, (newForms) => {
  if (!newForms?.length) return
  const defaultIndex = newForms.findIndex(f => f.is_default)
  selectedFormIndex.value = defaultIndex >= 0 ? defaultIndex : 0
}, { immediate: true })

const formTabValue = computed(() => String(selectedFormIndex.value))

function onFormTabChange(value: string | number) {
  selectedFormIndex.value = Number(value)
}

function getLocalName(name: LocalizedName): string {
  return name[locale.value as keyof LocalizedName] ?? name.en ?? ''
}

const abilities = computed(() => {
  if (!currentForm.value) return []
  const list: { name: string, hidden: boolean }[] = []
  if (currentForm.value.ability1) list.push({ name: currentForm.value.ability1, hidden: false })
  if (currentForm.value.ability2) list.push({ name: currentForm.value.ability2, hidden: false })
  if (currentForm.value.ability_hidden) list.push({ name: currentForm.value.ability_hidden, hidden: true })
  return list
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
    <!-- Navigation -->
    <div class="flex items-center gap-2">
      <Button variant="ghost" size="sm" @click="navigateTo('/pokemon')">
        <ArrowLeft class="mr-1 size-4" />
        {{ t('nav.usage') }}
      </Button>
      <div class="ml-auto flex items-center gap-1">
        <Button variant="outline" size="icon" :disabled="pokemonId <= 1" @click="navigateTo(`/pokemon/${pokemonId - 1}`)">
          <ChevronLeft class="size-4" />
        </Button>
        <Button variant="outline" size="icon" :disabled="pokemonId >= 1025" @click="navigateTo(`/pokemon/${pokemonId + 1}`)">
          <ChevronRight class="size-4" />
        </Button>
      </div>
    </div>

    <!-- Loading state -->
    <div v-if="!currentForm" class="py-12 text-center text-muted-foreground">
      Loading...
    </div>

    <template v-else>
      <!-- Top section: artwork + info + radar -->
      <div class="flex flex-col flex-wrap items-center gap-6 sm:flex-row sm:items-start">
        <!-- Artwork -->
        <div class="shrink-0">
          <img
            v-if="currentForm.artwork_url"
            :src="currentForm.artwork_url"
            :alt="currentForm.form_name"
            class="size-48 object-contain"
          >
          <div v-else class="flex size-48 items-center justify-center rounded-lg bg-muted">
            <span class="text-4xl text-muted-foreground">#{{ currentForm.species_id }}</span>
          </div>
        </div>

        <!-- Info -->
        <div class="flex-1 space-y-3 text-center sm:text-left">
          <div>
            <p class="text-sm text-muted-foreground tabular-nums">
              #{{ currentForm.species_id }}
            </p>
            <h1 class="text-3xl font-bold">
              {{ getLocalName(currentForm.names) }}
            </h1>
          </div>
          <div class="flex justify-center gap-2 sm:justify-start">
            <PokemonTypeBadge :type="currentForm.primary_type" />
            <PokemonTypeBadge v-if="currentForm.secondary_type" :type="currentForm.secondary_type" />
          </div>
          <p v-if="usage" class="text-sm text-muted-foreground">
            {{ t('pokemon.usageRate') }}: <span class="font-medium tabular-nums">{{ usage.usage_rate }}%</span>
          </p>
          <div v-if="abilities.length" class="flex flex-wrap gap-1.5">
            <Badge
              v-for="ability in abilities"
              :key="ability.name"
              :variant="ability.hidden ? 'default' : 'secondary'"
            >
              {{ ability.name }}
              <span v-if="ability.hidden" class="ml-1 text-[10px] opacity-60">(HA)</span>
            </Badge>
          </div>
        </div>

        <!-- Radar chart -->
        <div class="shrink-0">
          <PokemonStatsRadar
            :hp="currentForm.hp"
            :attack="currentForm.attack"
            :defense="currentForm.defense"
            :sp-attack="currentForm.sp_attack"
            :sp-defense="currentForm.sp_defense"
            :speed="currentForm.speed"
          />
        </div>
      </div>

      <!-- Form tabs (only show when multiple forms) -->
      <Tabs
        v-if="forms && forms.length > 1"
        :model-value="formTabValue"
        @update:model-value="onFormTabChange"
      >
        <TabsList>
          <TabsTrigger
            v-for="(form, index) in forms"
            :key="index"
            :value="String(index)"
          >
            {{ getLocalName(form.names) }}
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <!-- Tabs -->
      <Tabs default-value="vgc">
        <TabsList>
          <TabsTrigger value="vgc">
            VGC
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
