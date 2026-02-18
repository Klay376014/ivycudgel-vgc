import type { PokemonForm } from '~/types/pokemon'

interface FormsResponse {
  data: {
    species_id: number
    forms: PokemonForm[]
  }
  success: boolean
}

export default defineEventHandler(async (event): Promise<PokemonForm> => {
  const id = getRouterParam(event, 'id')
  const config = useRuntimeConfig()

  const res = await $fetch<FormsResponse>(`${config.apiBaseUrl}/api/v1/pokemon/${id}/forms`)

  const form = res.data.forms.find(f => f.is_default) ?? res.data.forms[0]
  if (!form) {
    throw createError({ statusCode: 404, statusMessage: `Pokemon ${id} not found` })
  }
  return form
})
