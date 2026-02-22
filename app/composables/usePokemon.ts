import type { PokemonForm } from '~/types/pokemon'
import type { PokemonUsage } from '~/types/usage'

export function usePokemonList() {
  return useApi<PokemonForm[]>('/api/pokemon')
}

export function usePokemonDetail(id: Ref<number> | number) {
  return useApi<PokemonForm[]>(() => `/api/pokemon/${toValue(id)}`)
}

export function usePokemonUsage(id: Ref<number> | number, season: Ref<string> | string) {
  return useApi<PokemonUsage>(() => `/api/usage/${toValue(id)}`, {
    query: { season: toValue(season) },
  })
}
