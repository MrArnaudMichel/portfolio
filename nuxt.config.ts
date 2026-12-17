// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig(
  {
    modules: [
      '@nuxt/eslint',
      '@vueuse/nuxt',
      '@nuxt/ui',
      '@nuxt/content',
      '@nuxt/fonts',
      'nuxt-og-image',
      'nuxt-lucide-icons'
    ],

    devtools: {
      enabled: true
    },

    app: {
      baseURL: '/',
      buildAssetsDir: '_nuxt/'
    },

    css: ['~/assets/css/main.css'],

    site: {
      url: 'https://arnaudmichel.fr'
    },

    routeRules: {
      '/background': {
        redirect: '/background/schooling/utbm',
        prerender: false
      }
    },

    compatibilityDate: '2025-07-15',

    nitro: {
      preset: 'github-pages',
      prerender: {
        crawlLinks: true,
        routes: ['/', '/projects']
      }
    },
    vite: {
      plugins: [
        tailwindcss()
      ]
    },

    eslint: {
      config: {
        stylistic: {
          commaDangle: 'never',
          braceStyle: '1tbs'
        }
      }
    },

    fonts: {
      families: [
        { name: 'Public Sans', global: true }
      ]
    },

    ogImage: {
      zeroRuntime: true
    }
  }
)
