import type { PokemonForm } from '~/types/pokemon'

interface FormsResponse {
  data: {
    species_id: number
    forms: PokemonForm[]
  }
  success: boolean
}

export default defineEventHandler(async (event): Promise<PokemonForm[]> => {
  const id = getRouterParam(event, 'id')
  const config = useRuntimeConfig()

  const res = await $fetch<FormsResponse>(`${config.apiBaseUrl}/api/v1/pokemon/${id}/forms`)
  if (!res.data.forms) {
    throw createError({ statusCode: 404, statusMessage: `Pokemon ${id} not found` })
  }
  return res.data.forms.toSorted((a, b) => Number(b.is_default) - Number(a.is_default) || a.order_index - b.order_index)
})
