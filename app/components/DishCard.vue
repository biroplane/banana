<script setup lang="ts">
import type { Dish } from '~/utils/menu'

defineProps<{ dish: Dish }>()
</script>
<template>
  <div class="w-full md:w-64 h-full p-4 bg-primary shadow-lg border border-primary-600 rounded-md">
  <div class="flex justify-between items-baseline">
    <h2 class="font-bold flex-grow text-balance font-heading text-lg">{{ dish.name }}</h2>
    <p class="flex-none">{{ dish.price }}</p>
  </div>
    <div class="text-sm text-neutral-500">{{ dish.description }}</div>
  </div>
</template>


<style>

</style>