<script lang="ts" setup>
// Portfolio-branded OG card for content pages (background, schooling, changelog, project list).
withDefaults(defineProps<{
  title: string
  description?: string
}>(), {
  description: ''
})
</script>

<template>
  <div
    class="w-full h-full flex flex-col justify-between p-16"
    style="background-color: hsla(36, 31%, 95%, 1); color: hsla(172, 95%, 18%, 1); font-family: 'Oak Sans';"
  >
    <div
      class="flex text-4xl"
      style="font-family: 'Acorn'; font-weight: 700;"
    >
      Arnaud Michel
    </div>

    <div class="flex flex-col">
      <h1
        class="m-0 text-7xl leading-tight line-clamp-2"
        style="font-family: 'Acorn'; font-weight: 700;"
      >
        {{ title }}
      </h1>
      <p
        v-if="description"
        class="m-0 mt-6 text-4xl leading-snug line-clamp-3"
        style="color: hsla(171, 15%, 35%, 1);"
      >
        {{ description }}
      </p>
    </div>

    <div
      class="flex justify-end text-3xl"
      style="font-weight: 600;"
    >
      arnaudmichel.fr
    </div>
  </div>
</template>
