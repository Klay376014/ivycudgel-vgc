export default defineEventHandler(async (): Promise<unknown> => {
  const config = useRuntimeConfig()
  const url = `${config.apiBaseUrl}/api/v1/pokemon`
  return await $fetch(url as string)
})
