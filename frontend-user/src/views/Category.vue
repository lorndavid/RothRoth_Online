<template>
  <section class="relative min-h-screen pb-24 pt-28 sm:pt-32">
    <!-- Ambient Background Glow -->
    <div class="pointer-events-none absolute left-0 top-20 -z-10 h-[600px] w-[600px] rounded-full bg-botanical/10 blur-[150px]"></div>

    <div class="container-lux relative z-10">
      
      <!-- Premium Skeleton Loader -->
      <div v-if="isLoading" class="animate-pulse">
        <!-- Hero Skeleton -->
        <div class="mb-10 h-[500px] w-full overflow-hidden rounded-[2.5rem] bg-ink/5 md:h-[400px]"></div>
        
        <!-- Grid Skeleton -->
        <div class="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
          <div v-for="n in 8" :key="n" class="flex flex-col overflow-hidden rounded-[1.5rem] border border-white/40 bg-white/30 p-2.5 sm:rounded-[2rem] sm:p-3.5">
            <div class="aspect-[4/5] w-full rounded-[1rem] bg-ink/5 sm:rounded-[1.25rem]"></div>
            <div class="mt-4 p-2 sm:p-3">
              <div class="mb-2 h-2.5 w-1/4 rounded-full bg-ink/10"></div>
              <div class="mb-2 h-4 w-3/4 rounded-full bg-ink/10"></div>
              <div class="mb-4 h-3 w-full rounded-full bg-ink/5"></div>
            </div>
          </div>
        </div>
      </div>

      <template v-else>
        <!-- Category Hero Banner -->
        <div 
          v-if="category" 
          class="mb-12 overflow-hidden rounded-[2.5rem] border border-ink/5 bg-ink text-ivory shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] md:grid md:grid-cols-[1fr_1.2fr] lg:grid-cols-[1fr_1.5fr]"
        >
          <img 
            :src="category.image" 
            :alt="category.name" 
            class="h-72 w-full object-cover md:h-full" 
          />
          <div class="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <div class="flex items-center gap-3">
              <span class="h-px w-6 bg-blush/50"></span>
              <p class="text-[10px] font-black uppercase tracking-[0.3em] text-blush sm:text-xs">Category</p>
            </div>
            <h1 class="mt-4 font-display text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              {{ category.name }}
            </h1>
            <p class="mt-5 max-w-xl text-sm leading-relaxed text-ivory/80 sm:text-base sm:leading-8">
              {{ category.copy }}
            </p>
          </div>
        </div>

        <!-- Empty State -->
        <div v-if="!products.length" class="flex flex-col items-center justify-center rounded-[2.5rem] border border-white/60 bg-white/40 py-24 text-center shadow-sm backdrop-blur-xl sm:py-32">
          <div class="grid h-20 w-20 place-items-center rounded-full border border-white/50 bg-white shadow-sm">
            <span class="text-2xl opacity-60">✨</span>
          </div>
          <h3 class="mt-6 font-display text-2xl font-medium tracking-tight text-ink">Products coming soon</h3>
          <p class="mt-2 text-sm text-mink/80">We are currently curating formulas for this ritual step.</p>
        </div>

        <!-- Product Grid -->
        <div v-else class="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
          <ProductCard 
            v-for="product in products" 
            :key="product._id" 
            :product="product" 
          />
        </div>
      </template>

    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import ProductCard from '../components/ProductCard.vue';
import { useCatalogStore } from '../stores/catalog';

const route = useRoute();
const catalog = useCatalogStore();
const isLoading = ref(true);

const category = computed(() => catalog.categories.find((item) => item.slug === route.params.slug));
const products = computed(() => catalog.products.filter((product) => product.category === route.params.slug));

async function fetchCategoryData(slug) {
  if (!slug) return;
  isLoading.value = true;
  try {
    // Fetch both to ensure we have the category details and its products
    await Promise.all([
      catalog.fetchCategories(),
      catalog.fetchProducts({ category: slug, limit: 60 })
    ]);
  } finally {
    isLoading.value = false;
  }
}

onMounted(() => {
  fetchCategoryData(route.params.slug);
});

watch(
  () => route.params.slug,
  (newSlug) => {
    fetchCategoryData(newSlug);
  }
);
</script>