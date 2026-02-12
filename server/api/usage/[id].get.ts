import type { PokemonUsage } from '~/types/usage'

const mockUsageData: Record<string, PokemonUsage> = {
  '445': {
    pokemon_id: 445,
    season: 'reg-h',
    usage_rate: 35.2,
    moves: [
      { id: 89, name: { 'zh-TW': '地震', en: 'Earthquake', ja: 'じしん' }, usage_rate: 95.1 },
      { id: 200, name: { 'zh-TW': '逆鱗', en: 'Outrage', ja: 'げきりん' }, usage_rate: 72.3 },
      { id: 442, name: { 'zh-TW': '鐵頭', en: 'Iron Head', ja: 'アイアンヘッド' }, usage_rate: 58.7 },
      { id: 14, name: { 'zh-TW': '劍舞', en: 'Swords Dance', ja: 'つるぎのまい' }, usage_rate: 45.2 },
    ],
    items: [
      { id: 197, name: { 'zh-TW': '突擊背心', en: 'Assault Vest', ja: 'とつげきチョッキ' }, usage_rate: 42.1 },
      { id: 234, name: { 'zh-TW': '講究圍巾', en: 'Choice Scarf', ja: 'こだわりスカーフ' }, usage_rate: 31.5 },
    ],
    abilities: [
      { id: 24, name: { 'zh-TW': '粗糙皮膚', en: 'Rough Skin', ja: 'さめはだ' }, usage_rate: 89.3 },
    ],
    teammates: [
      { id: 658, name: { 'zh-TW': '甲賀忍蛙', en: 'Greninja', ja: 'ゲッコウガ' }, usage_rate: 28.4 },
      { id: 373, name: { 'zh-TW': '暴飛龍', en: 'Salamence', ja: 'ボーマンダ' }, usage_rate: 22.1 },
    ],
  },
}

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id')

  if (id && mockUsageData[id]) {
    return mockUsageData[id]
  }

  // 回傳預設空結構
  return {
    pokemon_id: Number(id),
    season: 'reg-h',
    usage_rate: 0,
    moves: [],
    items: [],
    abilities: [],
    teammates: [],
  } satisfies PokemonUsage
})
