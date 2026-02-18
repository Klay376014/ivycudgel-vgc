<script setup lang="ts">
import type { LocalizedName } from '~/types/pokemon'
import { ChevronDown } from 'lucide-vue-next'

definePageMeta({ layout: 'dashboard' })

const { t, locale } = useI18n()

interface TeamMember {
  species_id: number
  name: LocalizedName
}

interface TeamCombo {
  id: number
  usage_rate: number
  members: TeamMember[]
  examples: { members: TeamMember[], usage_rate: number }[]
}

interface DualCore {
  pokemon1: TeamMember
  pokemon2: TeamMember
  usage_rate: number
}

const { data } = useApi<{ teams: TeamCombo[], dualCores: DualCore[] }>('/api/teams')

const expandedTeam = ref<number | null>(null)

function toggleTeam(id: number) {
  expandedTeam.value = expandedTeam.value === id ? null : id
}

function getLocalName(name: LocalizedName): string {
  return name[locale.value as keyof LocalizedName] ?? name.en ?? ''
}
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-bold">
      {{ t('nav.teams') }}
    </h1>

    <!-- Core 6 Teams -->
    <Card>
      <CardHeader>
        <CardTitle>{{ t('teams.popular') }}</CardTitle>
      </CardHeader>
      <CardContent class="space-y-3">
        <div
          v-for="team in data?.teams"
          :key="team.id"
          class="rounded-lg border"
        >
          <!-- Team header -->
          <button
            class="flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-accent"
            @click="toggleTeam(team.id)"
          >
            <div class="flex flex-1 flex-wrap gap-2">
              <div
                v-for="member in team.members"
                :key="member.species_id"
                class="flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-sm"
              >
                {{ getLocalName(member.name) }}
              </div>
            </div>
            <span class="shrink-0 text-sm font-medium tabular-nums text-muted-foreground">
              {{ team.usage_rate }}%
            </span>
            <ChevronDown
              class="size-4 shrink-0 text-muted-foreground transition-transform"
              :class="{ 'rotate-180': expandedTeam === team.id }"
            />
          </button>

          <!-- Expanded examples -->
          <div v-if="expandedTeam === team.id" class="border-t px-4 py-3">
            <p class="mb-2 text-sm font-medium text-muted-foreground">
              Team Examples
            </p>
            <div
              v-for="(example, i) in team.examples"
              :key="i"
              class="flex items-center gap-3 rounded-md p-2"
            >
              <div class="flex flex-wrap gap-1.5">
                <NuxtLink
                  v-for="member in example.members"
                  :key="member.species_id"
                  :to="`/pokemon/${member.species_id}`"
                  class="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary hover:bg-primary/20"
                >
                  {{ getLocalName(member.name) }}
                </NuxtLink>
              </div>
              <span class="ml-auto text-xs tabular-nums text-muted-foreground">
                {{ example.usage_rate }}%
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Dual Core Pairs -->
    <Card>
      <CardHeader>
        <CardTitle>{{ t('teams.dualCore') }}</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead class="w-12">
                #
              </TableHead>
              <TableHead>Pokémon 1</TableHead>
              <TableHead>Pokémon 2</TableHead>
              <TableHead class="text-right">
                {{ t('pokemon.usageRate') }}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="(pair, index) in data?.dualCores" :key="index">
              <TableCell class="font-bold tabular-nums text-muted-foreground">
                {{ index + 1 }}
              </TableCell>
              <TableCell>
                <NuxtLink
                  :to="`/pokemon/${pair.pokemon1.species_id}`"
                  class="font-medium hover:underline"
                >
                  {{ getLocalName(pair.pokemon1.name) }}
                </NuxtLink>
              </TableCell>
              <TableCell>
                <NuxtLink
                  :to="`/pokemon/${pair.pokemon2.species_id}`"
                  class="font-medium hover:underline"
                >
                  {{ getLocalName(pair.pokemon2.name) }}
                </NuxtLink>
              </TableCell>
              <TableCell class="text-right tabular-nums">
                {{ pair.usage_rate }}%
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </div>
</template>
