<template>
  <section class="relative min-h-screen pb-24 pt-28 sm:pt-32">
    <!-- Ambient Background Glow -->
    <div class="pointer-events-none absolute left-0 top-0 -z-10 h-[800px] w-[600px] rounded-full bg-rosegold/5 blur-[150px]"></div>

    <div class="container-lux relative z-10">
      
      <!-- Mobile Category Nav (Horizontal Scroll) -->
      <div class="no-scrollbar mb-8 -mx-4 flex overflow-x-auto px-4 pb-2 lg:hidden">
        <div class="flex gap-2">
          <button
            class="whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-bold transition-all active:scale-95"
            :class="catalog.activeCategory === 'all' ? 'bg-ink text-white shadow-md' : 'border border-white/60 bg-white/40 text-ink/70 hover:bg-white hover:text-ink'"
            @click="catalog.setCategory('all')"
          >
            All Skincare
          </button>
          <button
            v-for="category in catalog.categories"
            :key="category.slug"
            class="whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-bold transition-all active:scale-95"
            :class="catalog.activeCategory === category.slug ? 'bg-ink text-white shadow-md' : 'border border-white/60 bg-white/40 text-ink/70 hover:bg-white hover:text-ink'"
            @click="catalog.setCategory(category.slug)"
          >
            {{ category.name }}
          </button>
        </div>
      </div>

      <div class="grid gap-8 lg:grid-cols-[260px_1fr] xl:gap-12">
        
        <!-- Desktop Sidebar (Sticky) -->
        <aside class="relative hidden lg:block">
          <div class="sticky top-28 flex flex-col gap-6 rounded-[2rem] border border-white/60 bg-white/50 p-6 shadow-[0_8px_40px_rgba(0,0,0,0.04)] backdrop-blur-xl">
            <h2 class="font-display text-2xl font-bold tracking-tight text-ink">{{ $t('common.categories') }}</h2>
            
            <nav class="flex flex-col gap-1.5">
              <button
                class="group flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm font-bold transition-all"
                :class="catalog.activeCategory === 'all' ? 'bg-ink text-white shadow-md' : 'bg-transparent text-ink/70 hover:bg-white/80 hover:text-ink'"
                @click="catalog.setCategory('all')"
              >
                All Skincare
              </button>
              <button
                v-for="category in catalog.categories"
                :key="category.slug"
                class="group flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm font-bold transition-all"
                :class="catalog.activeCategory === category.slug ? 'bg-ink text-white shadow-md' : 'bg-transparent text-ink/70 hover:bg-white/80 hover:text-ink'"
                @click="catalog.setCategory(category.slug)"
              >
                {{ category.name }}
              </button>
            </nav>
          </div>
        </aside>

        <!-- Main Product Area -->
        <div class="flex flex-col">
          
          <!-- Header & Filters -->
          <div class="mb-8 flex flex-col justify-between gap-5 border-b border-ink/5 pb-6 sm:flex-row sm:items-end">
            <div>
              <p class="text-[10px] font-black uppercase tracking-widest text-rosegold sm:text-xs">Luxury Shop</p>
              <h1 class="mt-2 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl md:text-6xl">
                Glow Wardrobe
              </h1>
            </div>
            
            <div class="relative min-w-[220px]">
              <select v-model="sort" class="w-full appearance-none rounded-xl border border-white/60 bg-white/50 px-5 py-3.5 pr-10 text-sm font-bold text-ink outline-none backdrop-blur-md transition-all hover:bg-white/80 focus:border-rosegold/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,136,121,0.1)]" @change="loadProducts">
                <option value="-createdAt">Sort by Featured</option>
                <option value="price">Price: Low to High</option>
                <option value="-price">Price: High to Low</option>
                <option value="-rating">Highest Rated</option>
              </select>
              <ChevronDown class="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink/50" :size="16" stroke-width="2.5" />
            </div>
          </div>

          <!-- Live Promotions Banner -->
          <div v-if="catalog.promotedProducts.length" class="mb-10 relative overflow-hidden rounded-[2rem] border border-coral/20 bg-gradient-to-r from-coral/10 via-white/40 to-transparent p-6 shadow-sm backdrop-blur-md sm:p-8">
            <div class="mb-5 flex items-center gap-2">
              <span class="relative flex h-2.5 w-2.5">
                <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-75"></span>
                <span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-coral"></span>
              </span>
              <p class="text-[10px] font-black uppercase tracking-widest text-coral sm:text-xs">Live Promotions</p>
            </div>
            
            <div class="flex flex-wrap gap-2.5 sm:gap-3">
              <RouterLink
                v-for="product in catalog.promotedProducts.slice(0, 6)"
                :key="product._id"
                :to="`/product/${product.slug}`"
                class="group flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-bold text-ink shadow-sm transition-all hover:-translate-y-0.5 hover:bg-coral hover:text-white hover:shadow-md active:scale-95 sm:text-sm"
              >
                <span class="text-[9px] uppercase tracking-widest text-coral group-hover:text-white/80 sm:text-[10px]">
                  {{ product.promotion?.badgeText }}
                </span>
                <span class="h-3 w-px bg-ink/10 group-hover:bg-white/20"></span>
                <span>{{ product.name }}</span>
              </RouterLink>
            </div>
          </div>

          <!-- Loading Skeleton -->
          <div v-if="catalog.loading" class="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:gap-8">
            <div v-for="n in 6" :key="n" class="flex animate-pulse flex-col overflow-hidden rounded-[1.5rem] border border-white/40 bg-white/30 p-2.5 sm:rounded-[2rem] sm:p-3.5">
              <div class="aspect-[4/5] w-full rounded-[1rem] bg-ink/5 sm:rounded-[1.25rem]"></div>
              <div class="mt-4 p-2 sm:p-3">
                <div class="mb-2 h-2.5 w-1/4 rounded-full bg-ink/10"></div>
                <div class="mb-2 h-4 w-3/4 rounded-full bg-ink/10"></div>
                <div class="mb-4 h-3 w-full rounded-full bg-ink/5"></div>
              </div>
            </div>
          </div>

          <!-- Product Grid -->
          <div v-else-if="catalog.filteredProducts.length" class="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:gap-8">
            <ProductCard v-for="product in catalog.filteredProducts" :key="product._id" :product="product" data-reveal />
          </div>

          <!-- Empty State -->
          <div v-else class="flex flex-col items-center justify-center rounded-[2.5rem] border border-white/60 bg-white/40 py-24 text-center shadow-sm backdrop-blur-xl sm:py-32">
            <div class="grid h-20 w-20 place-items-center rounded-full border border-white/50 bg-white shadow-sm">
              <Sparkles class="h-8 w-8 text-mink/40" stroke-width="1.5" />
            </div>
            <h3 class="mt-6 font-display text-2xl font-medium tracking-tight text-ink">No products found</h3>
            <p class="mt-2 max-w-md px-4 text-sm leading-relaxed text-mink/80">
              We couldn't find any items matching your current selection. Please try selecting a different category.
            </p>
            <button class="mt-6 rounded-xl bg-ink px-6 py-3 text-sm font-bold text-white transition-all hover:bg-ink/90 active:scale-95" @click="catalog.setCategory('all')">
              Clear Filters
            </button>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { ChevronDown, Sparkles } from 'lucide-vue-next';
import ProductCard from '../components/ProductCard.vue';
import { useCatalogStore } from '../stores/catalog';

const catalog = useCatalogStore();
const sort = ref('-createdAt');

function loadProducts() {
  catalog.fetchCategories();
  catalog.fetchProducts({ sort: sort.value, limit: 60 });
}

onMounted(loadProducts);
</script>

<style scoped>
/* Utility to hide scrollbar for mobile category nav but allow scrolling */
.no-scrollbar {
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
}
.no-scrollbar::-webkit-scrollbar {
  display: none; /* Chrome, Safari and Opera */
}
</style>