import type { LocalizedName } from './pokemon'

export interface UsageItem {
  id: number
  name: LocalizedName
  usage_rate: number
}

export interface PokemonUsage {
  pokemon_id: number
  season: string
  usage_rate: number
  moves: UsageItem[]
  items: UsageItem[]
  abilities: UsageItem[]
  teammates: UsageItem[]
}
