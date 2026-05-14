<template>
  <section class="container-lux min-h-screen pt-32">
    <SectionHeader eyebrow="Ritual map" title="Shop by category" copy="Choose the step your skin is asking for today." />
    <div class="grid gap-5 md:grid-cols-5">
      <RouterLink v-for="category in catalog.categories" :key="category.slug" :to="`/categories/${category.slug}`" class="group overflow-hidden rounded-[1.5rem] bg-white/70 shadow-luxury">
        <img :src="category.image" :alt="category.name" class="h-72 w-full object-cover transition duration-700 group-hover:scale-105" />
        <div class="p-5">
          <h2 class="font-display text-3xl font-bold text-ink">{{ category.name }}</h2>
          <p class="mt-2 text-sm leading-6 text-mink">{{ category.copy }}</p>
        </div>
      </RouterLink>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue';
import SectionHeader from '../components/SectionHeader.vue';
import { useCatalogStore } from '../stores/catalog';

const catalog = useCatalogStore();

onMounted(() => {
  catalog.fetchCategories();
});
</script>
