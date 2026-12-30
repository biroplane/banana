import { readdirSync, readFileSync, writeFileSync } from "node:fs"
import tailwindcss from "@tailwindcss/vite"
import { parse } from "yaml"

// Titoli e ordine delle categorie per la lista dell'admin (public/admin/list.js).
writeFileSync('public/admin/categories.json', JSON.stringify(Object.fromEntries(
  readdirSync('content/categories').map(file => [
    file.replace(/\.md$/, ''),
    parse(readFileSync(`content/categories/${file}`, 'utf8').split('---')[1]!),
  ]),
)))

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: true,
  app: {
    head: {
      htmlAttrs: { lang: 'it' },
      title: 'Banana - Menu',
      link: [{
        rel: "icon", type: "image/png", href: './favicon.png'
      }]
    }
  },
  css: ['~/assets/typography.css', '~/assets/main.css'],
  fonts: {
    defaults: {
      weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
    },
    families: [
      { name: "Bebas Neue", provider: "none" }, // @font-face locale in typography.css
      { name: "gyparody", provider: "local" },
    ]
  },
  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts'
  ],
  vite: {
    plugins: [tailwindcss()]
  }
})