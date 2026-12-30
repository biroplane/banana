<script lang="ts" setup>
import menu from '~~/content/menu.json'
import info from '~~/content/info.json'

interface Dish { name: string, price?: string, description?: string, enabled?: boolean }

const sections = ((menu.sections ?? []) as { title: string, dishes?: Dish[] }[])
  .map(s => ({ title: s.title, dishes: (s.dishes ?? []).filter(d => d.enabled !== false) }))
  .filter(s => s.dishes.length)
const items = (info.items ?? []) as { key?: string, value: string }[]
</script> 

<template>
  <div class="p-8">
  <Logo class="w-20" />
  <ul  class="flex flex-col gap-6 mt-8">
    <li v-for="section in sections" :key="section.title" class="mt-4 border-b border-primary-600 pb-4">
      <CategoryTitle :title="section.title" />
      <ol class="flex gap-4 flex-wrap flex-col md:flex-row mt-2">
      <li v-for="(dish,d) in section.dishes" :key="d" class="">
        <DishCard :dish/>
      </li>
      </ol>

    </li>
  </ul>
  <ul class="mt-8 font-heading">
    <li class="font-bold text-3xl">Info utili</li>
    <li v-for="(conf,c) in items" :key="c" class="flex items-baseline font-[300]  gap-2">
    <dt v-if="conf.key" class="text-xl">{{ conf.key }} :</dt>

    <dl :class="{'mt-8':!conf.key}" class="font-medium font-sans">{{ conf.value }}</dl>
</li>
  </ul>
  </div>
</template>
