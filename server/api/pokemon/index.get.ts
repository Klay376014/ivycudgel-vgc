export default defineEventHandler(async () => {
  const config = useRuntimeConfig()
  return await $fetch(`${config.apiBaseUrl}/api/v1/pokemon`)
})
