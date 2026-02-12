export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  const config = useRuntimeConfig()
  return await $fetch(`${config.apiBaseUrl}/api/v1/pokemon/${id}`)
})
