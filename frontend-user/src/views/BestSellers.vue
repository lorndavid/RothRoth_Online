<template>
  <section class="relative min-h-screen pb-24 pt-28 sm:pt-32">
    <!-- Ambient Background Glow -->
    <div class="pointer-events-none absolute left-1/2 top-0 -z-10 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-rosegold/5 blur-[120px]"></div>

    <div class="container-lux relative z-10">
      <SectionHeader 
        eyebrow="Most Loved" 
        title="Best Sellers" 
        copy="Discover our most coveted botanical formulas, meticulously crafted for transformative results and returned to again and again." 
      />

      <!-- Premium Loading Skeleton -->
      <div v-if="isLoading" class="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
        <div 
          v-for="n in 8" 
          :key="n" 
          class="flex animate-pulse flex-col overflow-hidden rounded-[1.5rem] border border-white/40 bg-white/30 p-2.5 sm:rounded-[2rem] sm:p-3.5"
        >
          <div class="aspect-[4/5] w-full rounded-[1rem] bg-ink/5 sm:rounded-[1.25rem]"></div>
          <div class="mt-4 p-2 sm:p-3">
            <div class="mb-2 h-2.5 w-1/4 rounded-full bg-ink/10"></div>
            <div class="mb-2 h-4 w-3/4 rounded-full bg-ink/10"></div>
            <div class="mb-4 h-3 w-full rounded-full bg-ink/5"></div>
            <div class="mt-auto flex items-end justify-between pt-2">
              <div class="h-5 w-1/3 rounded-full bg-ink/10"></div>
              <div class="h-9 w-20 rounded-xl bg-ink/5 sm:h-11 sm:w-24"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else-if="!catalog.bestSellers?.length" class="flex flex-col items-center justify-center py-24 text-center">
        <div class="grid h-20 w-20 place-items-center rounded-full border border-white/50 bg-white/40 shadow-sm backdrop-blur-md">
          <span class="text-2xl opacity-60">✨</span>
        </div>
        <h3 class="mt-6 font-display text-2xl font-medium tracking-tight text-ink">Curating our favorites</h3>
        <p class="mt-2 text-sm text-mink/80">Our most loved products are currently being updated. Please check back soon.</p>
      </div>

      <!-- Product Grid -->
      <div v-else class="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
        <ProductCard 
          v-for="product in catalog.bestSellers" 
          :key="product._id" 
          :product="product" 
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import ProductCard from '../components/ProductCard.vue';
import SectionHeader from '../components/SectionHeader.vue';
import { useCatalogStore } from '../stores/catalog';

const catalog = useCatalogStore();
const isLoading = ref(true);

onMounted(async () => {
  isLoading.value = true;
  try {
    await catalog.fetchProducts({ bestSeller: true, limit: 60 });
  } finally {
    isLoading.value = false;
  }
});
</script>