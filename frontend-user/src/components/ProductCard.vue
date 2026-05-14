<template>
  <article class="group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-white/50 bg-white/40 p-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 hover:bg-white/60 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] sm:rounded-[2rem] sm:p-3.5">
    
    <!-- Image Container -->
    <RouterLink :to="`/product/${product.slug}`" class="relative block overflow-hidden rounded-[1rem] bg-gray-50 sm:rounded-[1.25rem]">
      <img 
        :src="product.image" 
        :alt="product.name" 
        class="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" 
      />
      
      <!-- Subtle interior gradient to frame the image -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
    </RouterLink>

    <!-- Floating Actions & Badges (Overlayed on Image) -->
    <button
      class="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/80 text-ink shadow-[0_4px_12px_rgba(0,0,0,0.08)] backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white hover:text-rosegold active:scale-95 sm:right-6 sm:top-6 sm:h-10 sm:w-10"
      :aria-label="`Add ${product.name} to wishlist`"
      :disabled="working"
      @click="toggleWishlist"
    >
      <Heart 
        :size="18" 
        :fill="isWished ? '#e88879' : 'none'" 
        :stroke="isWished ? '#e88879' : 'currentColor'" 
        :stroke-width="isWished ? 0 : 1.5"
        class="transition-all duration-300"
        :class="isWished ? 'scale-110' : 'scale-100'"
      />
    </button>

    <span 
      v-if="product.badge" 
      class="absolute left-4 top-4 z-10 rounded-full border border-white/20 bg-ink/90 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-widest text-ivory shadow-sm backdrop-blur-md sm:left-6 sm:top-6 sm:px-3 sm:text-[10px]"
    >
      {{ product.badge }}
    </span>

    <!-- Content Area -->
    <div class="flex flex-1 flex-col p-2 pt-4 sm:p-3 sm:pt-5">
      
      <!-- Reviews -->
      <div class="mb-1.5 flex items-center gap-1 text-[10px] sm:mb-2 sm:text-xs">
        <div class="flex text-rosegold">
          <Star v-for="index in 5" :key="index" :size="14" fill="currentColor" stroke-width="0" />
        </div>
        <span class="ml-1 font-medium text-mink/80">({{ product.reviews }})</span>
      </div>

      <!-- Title -->
      <RouterLink :to="`/product/${product.slug}`" class="line-clamp-2 font-display text-lg font-bold leading-tight tracking-tight text-ink transition-colors hover:text-rosegold sm:text-xl">
        {{ product.name }}
      </RouterLink>
      
      <!-- Description -->
      <p class="mt-1.5 line-clamp-2 min-h-[2.5rem] text-xs leading-relaxed text-mink/90 sm:mt-2 sm:text-sm">
        {{ product.short }}
      </p>

      <!-- Bottom Section (Price & Buttons) -->
      <div class="mt-auto pt-4 sm:pt-6">
        
        <!-- Pricing -->
        <div class="mb-3 sm:mb-4">
          <div class="flex items-baseline gap-2">
            <span class="text-lg font-extrabold text-ink sm:text-2xl">${{ money(product.price) }}</span>
            <span v-if="product.oldPrice" class="text-xs font-medium text-mink/60 line-through sm:text-sm">${{ money(product.oldPrice) }}</span>
          </div>
          <p v-if="product.promotion" class="mt-0.5 text-[10px] font-black uppercase tracking-widest text-coral sm:text-[11px]">
            {{ product.promotion.title }}
          </p>
        </div>

        <!-- Actions -->
        <div class="grid grid-cols-2 gap-2">
          <RouterLink 
            :to="`/product/${product.slug}`" 
            class="flex min-h-[2.5rem] items-center justify-center gap-1.5 rounded-xl border border-ink/10 bg-white/50 text-xs font-bold text-ink transition-colors hover:bg-white sm:min-h-[2.75rem] sm:text-sm"
          >
            <Eye :size="16" stroke-width="2" />
            <span class="hidden sm:inline">Details</span>
          </RouterLink>
          
          <button 
            class="flex min-h-[2.5rem] items-center justify-center gap-1.5 rounded-xl bg-ink text-xs font-bold text-white transition-all hover:bg-ink/90 hover:shadow-md active:scale-95 disabled:opacity-70 sm:min-h-[2.75rem] sm:text-sm" 
            :disabled="working" 
            @click="addToCart"
          >
            <ShoppingBag :size="16" stroke-width="2" />
            <span class="hidden sm:inline">{{ working ? 'Adding...' : 'Add' }}</span>
          </button>
        </div>
        
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { Eye, Heart, ShoppingBag, Star } from 'lucide-vue-next';
import { useAuthStore } from '../stores/auth';
import { useCartStore } from '../stores/cart';

const props = defineProps({
  product: { type: Object, required: true }
});

const router = useRouter();
const auth = useAuthStore();
const cart = useCartStore();
const working = ref(false);
const isWished = computed(() => cart.wishlist.some((item) => item._id === props.product._id));

function requireLogin() {
  if (!auth.isAuthenticated) {
    router.push({ name: 'login', query: { redirect: router.currentRoute.value.fullPath } });
    return false;
  }
  return true;
}

async function addToCart() {
  if (!requireLogin()) return;
  working.value = true;
  try {
    await cart.addItem(props.product);
  } finally {
    working.value = false;
  }
}

async function toggleWishlist() {
  if (!requireLogin()) return;
  working.value = true;
  try {
    await cart.toggleWishlist(props.product);
  } finally {
    working.value = false;
  }
}

function money(value) {
  return Number(value || 0).toFixed(2);
}
</script>