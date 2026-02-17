<script setup lang="ts">
import { Clock, TrendingUp, Users } from 'lucide-vue-next'

definePageMeta({ layout: 'dashboard' })

const { t } = useI18n()
const season = useState('season', () => 'reg-h')

// Mock top 10 usage data
const topPokemon = [
  { species_id: 445, name: { 'zh-Hant': '烈咬陸鯊', en: 'Garchomp', ja: 'ガブリアス' }, usage_rate: 35.2, sprite_url: '' },
  { species_id: 658, name: { 'zh-Hant': '甲賀忍蛙', en: 'Greninja', ja: 'ゲッコウガ' }, usage_rate: 28.4, sprite_url: '' },
  { species_id: 373, name: { 'zh-Hant': '暴飛龍', en: 'Salamence', ja: 'ボーマンダ' }, usage_rate: 22.1, sprite_url: '' },
  { species_id: 248, name: { 'zh-Hant': '班基拉斯', en: 'Tyranitar', ja: 'バンギラス' }, usage_rate: 19.8, sprite_url: '' },
  { species_id: 887, name: { 'zh-Hant': '多龍巴魯托', en: 'Dragapult', ja: 'ドラパルト' }, usage_rate: 18.3, sprite_url: '' },
  { species_id: 131, name: { 'zh-Hant': '拉普拉斯', en: 'Lapras', ja: 'ラプラス' }, usage_rate: 16.7, sprite_url: '' },
  { species_id: 778, name: { 'zh-Hant': '謎擬Q', en: 'Mimikyu', ja: 'ミミッキュ' }, usage_rate: 15.2, sprite_url: '' },
  { species_id: 812, name: { 'zh-Hant': '轟擂金剛猩', en: 'Rillaboom', ja: 'ゴリランダー' }, usage_rate: 14.1, sprite_url: '' },
  { species_id: 894, name: { 'zh-Hant': '雷吉艾勒奇', en: 'Regieleki', ja: 'レジエレキ' }, usage_rate: 13.5, sprite_url: '' },
  { species_id: 639, name: { 'zh-Hant': '勾帕路翁', en: 'Terrakion', ja: 'テラキオン' }, usage_rate: 12.8, sprite_url: '' },
]

const { locale } = useI18n()

function getLocalName(name: Record<string, string>): string {
  return name[locale.value] ?? name.en ?? ''
}
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-bold text-wrap-balance">
      {{ t('nav.dashboard') }}
    </h1>

    <!-- 摘要卡片 -->
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle class="text-sm font-medium">{{ t('common.season') }}</CardTitle>
          <TrendingUp class="size-4 text-muted-foreground" aria-hidden="true" />
        </CardHeader>
        <CardContent>
          <p class="text-2xl font-bold">Regulation H</p>
          <p class="text-xs text-muted-foreground">Series 2 &middot; 2024</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle class="text-sm font-medium">Top Usage</CardTitle>
          <Users class="size-4 text-muted-foreground" aria-hidden="true" />
        </CardHeader>
        <CardContent>
          <p class="text-2xl font-bold">{{ getLocalName(topPokemon[0]!.name) }}</p>
          <p class="text-xs text-muted-foreground">{{ topPokemon[0]!.usage_rate }}%</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle class="text-sm font-medium">Last Updated</CardTitle>
          <Clock class="size-4 text-muted-foreground" aria-hidden="true" />
        </CardHeader>
        <CardContent>
          <p class="text-2xl font-bold font-variant-numeric-tabular">
            {{ new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date()) }}
          </p>
        </CardContent>
      </Card>
    </div>

    <!-- Top 10 使用率 -->
    <Card>
      <CardHeader>
        <CardTitle>Top 10 {{ t('pokemon.usageRate') }}</CardTitle>
      </CardHeader>
      <CardContent>
        <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <PokemonCard
            v-for="(pokemon, index) in topPokemon"
            :key="pokemon.species_id"
            :rank="index + 1"
            :name="getLocalName(pokemon.name)"
            :usage-rate="pokemon.usage_rate"
            :species-id="pokemon.species_id"
          />
        </div>
      </CardContent>
    </Card>
  </div>
</template>
