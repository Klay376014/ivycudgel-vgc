/** 對齊 swagger.json service.PokemonFormDTO */
export interface PokemonForm {
  species_id: number
  form_name: string
  form_type: string
  is_default: boolean
  order_index: number
  primary_type: string
  secondary_type: string
  ability1: string
  ability2: string
  ability_hidden: string
  hp: number
  attack: number
  defense: number
  sp_attack: number
  sp_defense: number
  speed: number
  height: number
  weight: number
  base_experience: number
  base_happiness: number
  capture_rate: number
  egg_cycles: number
  gender_m: number
  gender_f: number
  growth_rate_id: number
  region: string
  sprite_url: string
  artwork_url: string
  names: LocalizedName
}

export interface LocalizedName {
  'zh-Hant': string
  en: string
  ja: string
}

export const POKEMON_TYPES = [
  'Normal', 'Fire', 'Water', 'Electric', 'Grass', 'Ice',
  'Fighting', 'Poison', 'Ground', 'Flying', 'Psychic', 'Bug',
  'Rock', 'Ghost', 'Dragon', 'Dark', 'Steel', 'Fairy',
] as const

export type PokemonType = typeof POKEMON_TYPES[number]

export const NATURES = [
  'Adamant', 'Bashful', 'Bold', 'Brave', 'Calm', 'Careful',
  'Docile', 'Gentle', 'Hardy', 'Hasty', 'Impish', 'Jolly',
  'Lax', 'Lonely', 'Mild', 'Modest', 'Naive', 'Naughty',
  'Quiet', 'Quirky', 'Rash', 'Relaxed', 'Sassy', 'Serious', 'Timid',
] as const

export type Nature = typeof NATURES[number]

export interface TypeEffectiveness {
  defending_type: PokemonType
  attacking_type: PokemonType
  multiplier: number
}

export interface PokemonTypeMatchup {
  type: PokemonType
  multiplier: number
  effectiveness: 'immune' | 'quarter' | 'half' | 'neutral' | 'double' | 'quadruple'
}

export interface PokemonDefensiveProfile {
  weaknesses: PokemonTypeMatchup[]
  resistances: PokemonTypeMatchup[]
  immunities: PokemonTypeMatchup[]
  neutrals: PokemonTypeMatchup[]
}
