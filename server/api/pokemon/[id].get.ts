export default defineEventHandler(async (event): Promise<unknown> => {
  const id = getRouterParam(event, 'id')
  const config = useRuntimeConfig()
  const url = `${config.apiBaseUrl}/api/v1/pokemon/${id}`
  return await $fetch(url as string)
})
