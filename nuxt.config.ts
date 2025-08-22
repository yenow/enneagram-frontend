// https://nuxt.com/docs/api/configuration/nuxt-config
import {process} from "std-env";

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: {enabled: true},
  modules: [
    '@nuxtjs/color-mode',
    '@nuxt/icon',
    '@nuxtjs/tailwindcss',
    'shadcn-nuxt',
    '@pinia/nuxt',
  ],
  components: [
    { path: '~/components', pathPrefix: false }
  ],
  shadcn: {
    prefix: '',
    componentDir: './components/ui'
  },
  css: [
    '@/assets/css/main.css',
  ],
  runtimeConfig: {
    public: {
      apiUrl: process.env.API_URL,
      llmServerUrl: process.env.LLM_SERVER_URL,
    },
  },
})