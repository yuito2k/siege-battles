import { useAuthStore } from '~/stores/authStore.js'

export default defineNuxtPlugin(async () => {
  const auth = useAuthStore()
  await auth.init()
})
