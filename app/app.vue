<script lang="ts" setup>
import info from '~~/content/info.json'

const sections = buildMenu(
  import.meta.glob<string>('~~/content/categories/*.md', { query: '?raw', import: 'default', eager: true }),
  import.meta.glob<string>('~~/content/dishes/*.md', { query: '?raw', import: 'default', eager: true }),
)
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
  <h2 class="mt-8 font-heading font-bold text-3xl">Info utili</h2>
  <dl class="font-heading">
    <div v-for="(conf,c) in items" :key="c" class="flex items-baseline font-[300]  gap-2">
      <dt v-if="conf.key" class="text-xl">{{ conf.key }} :</dt>
      <dd :class="{'mt-8':!conf.key}" class="font-medium font-sans">{{ conf.value }}</dd>
    </div>
  </dl>
  </div>
</template>
