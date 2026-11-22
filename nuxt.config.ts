// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/image'],
  image: {
    directus: { baseURL: 'https://fdnd.directus.app/assets/' },
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
   css: ['~/assets/styles/stylesheet.css'],
})
