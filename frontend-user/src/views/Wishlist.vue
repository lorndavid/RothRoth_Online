<template>
  <section class="relative min-h-screen pb-24 pt-28 sm:pt-32">
    <!-- Ambient Background Glow -->
    <div class="pointer-events-none absolute left-0 top-0 -z-10 h-[500px] w-[600px] rounded-full bg-botanical/10 blur-[150px]"></div>

    <div class="container-lux relative z-10">
      
      <!-- Header Area -->
      <div class="mb-10 flex flex-col items-start justify-between gap-4 border-b border-ink/10 pb-6 lg:flex-row lg:items-end">
        <div>
          <p class="text-[10px] font-black uppercase tracking-widest text-rosegold sm:text-xs">Saved Rituals</p>
          <h1 class="mt-2 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl md:text-6xl">
            Your Wishlist
          </h1>
        </div>
        <p v-if="cart.wishlist.length" class="mb-2 text-sm font-bold uppercase tracking-widest text-mink">
          {{ cart.wishlist.length }} {{ cart.wishlist.length === 1 ? 'Item' : 'Items' }}
        </p>
      </div>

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

      <!-- Product Grid -->
      <div v-else-if="cart.wishlist.length" class="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
        <ProductCard v-for="product in cart.wishlist" :key="product._id" :product="product" />
      </div>

      <!-- Empty State -->
      <div v-else class="mt-12 flex flex-col items-center justify-center rounded-[2.5rem] border border-white/60 bg-white/40 py-24 text-center shadow-sm backdrop-blur-xl sm:py-32">
        <div class="grid h-20 w-20 place-items-center rounded-full border border-white/50 bg-white shadow-sm">
          <Heart class="h-8 w-8 text-rosegold/60" stroke-width="1.5" />
        </div>
        <h2 class="mt-6 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">No saved rituals yet</h2>
        <p class="mt-3 max-w-md px-4 text-sm leading-relaxed text-mink/80">
          Keep track of the formulas you love. Tap the heart icon on any product to save it to your wishlist.
        </p>
        <RouterLink 
          to="/shop" 
          class="mt-8 rounded-xl bg-ink px-8 py-4 text-sm font-bold text-white transition-all hover:bg-ink/90 hover:shadow-lg active:scale-95"
        >
          Explore Products
        </RouterLink>
      </div>

    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { Heart } from 'lucide-vue-next';
import ProductCard from '../components/ProductCard.vue';
import { useCartStore } from '../stores/cart';

const cart = useCartStore();
const isLoading = ref(true);

onMounted(async () => {
  isLoading.value = true;
  try {
    await cart.fetchWishlist();
  } finally {
    isLoading.value = false;
  }
});
</script>