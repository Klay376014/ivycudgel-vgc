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
}

export interface LocalizedName {
  'zh-Hant': string
  en: string
  ja: string
}
