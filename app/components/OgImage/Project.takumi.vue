<script lang="ts" setup>
// Portfolio-branded OG card for a single project, built from its frontmatter.
const props = withDefaults(defineProps<{
  title: string
  description: string
  badge?: string
  image?: string
  languages?: string
  role?: string
  dates?: string
}>(), {
  badge: '',
  image: '',
  languages: '',
  role: '',
  dates: ''
})

// Only join the values that exist, so a missing role leaves no orphan separator.
const meta = computed(() => [props.languages, props.role, props.dates].filter(Boolean).join(' · '))
</script>

<template>
  <div
    class="w-full h-full flex flex-col justify-between p-16"
    style="background-color: hsla(36, 31%, 95%, 1); color: hsla(172, 95%, 18%, 1); font-family: 'Oak Sans';"
  >
    <div class="flex items-center justify-between">
      <div
        class="flex text-4xl"
        style="font-family: 'Acorn'; font-weight: 700;"
      >
        Arnaud Michel
      </div>
      <div
        v-if="badge"
        class="flex px-6 py-2 rounded-full text-2xl"
        style="background-color: hsla(172, 95%, 18%, 1); color: hsla(36, 31%, 95%, 1); font-weight: 600;"
      >
        {{ badge }}
      </div>
    </div>

    <div class="flex items-center">
      <div class="flex flex-col flex-1 min-w-0">
        <h1
          class="m-0 text-6xl leading-tight line-clamp-2"
          style="font-family: 'Acorn'; font-weight: 700;"
        >
          {{ title }}
        </h1>
        <p
          class="m-0 mt-5 text-3xl leading-snug line-clamp-3"
          style="color: hsla(171, 15%, 35%, 1);"
        >
          {{ description }}
        </p>
      </div>
      <img
        v-if="image"
        :src="image"
        class="ml-12 shrink-0 rounded-2xl object-cover"
        style="width: 440px; height: 290px; box-shadow: 0 12px 32px hsla(172, 95%, 18%, 0.25);"
      >
    </div>

    <div class="flex items-center justify-between text-2xl">
      <div
        class="flex-1 min-w-0 mr-10 line-clamp-1"
        style="font-weight: 600;"
      >
        {{ meta }}
      </div>
      <div style="font-weight: 600;">
        arnaudmichel.fr
      </div>
    </div>
  </div>
</template>
