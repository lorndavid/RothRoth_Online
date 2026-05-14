<template>
  <section class="relative min-h-screen pb-32 pt-28 sm:pb-24 sm:pt-32">
    <!-- Ambient Background Glow -->
    <div class="pointer-events-none absolute right-0 top-0 -z-10 h-[700px] w-[500px] rounded-full bg-botanical/5 blur-[150px]"></div>

    <div class="container-lux relative z-10">
      
      <!-- Premium Skeleton Loader -->
      <div v-if="!product" class="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <!-- Left: Image Skeletons -->
        <div class="flex flex-col gap-4">
          <div class="aspect-[4/5] w-full animate-pulse rounded-[2rem] bg-ink/5 sm:aspect-square lg:aspect-[4/5]"></div>
          <div class="grid grid-cols-4 gap-3 sm:gap-4">
            <div v-for="n in 4" :key="n" class="aspect-square w-full animate-pulse rounded-[1rem] bg-ink/5"></div>
          </div>
        </div>
        <!-- Right: Info Skeletons -->
        <div class="flex flex-col gap-6 pt-4 lg:pt-0">
          <div class="space-y-4">
            <div class="h-3 w-24 animate-pulse rounded-full bg-ink/10"></div>
            <div class="h-12 w-3/4 animate-pulse rounded-full bg-ink/10 sm:h-16"></div>
            <div class="h-4 w-1/3 animate-pulse rounded-full bg-ink/10"></div>
          </div>
          <div class="mt-4 space-y-3">
            <div class="h-3 w-full animate-pulse rounded-full bg-ink/5"></div>
            <div class="h-3 w-full animate-pulse rounded-full bg-ink/5"></div>
            <div class="h-3 w-4/5 animate-pulse rounded-full bg-ink/5"></div>
          </div>
          <div class="mt-8 h-12 w-32 animate-pulse rounded-full bg-ink/10"></div>
        </div>
      </div>

      <!-- Actual Content -->
      <div v-else class="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        
        <!-- Left: Image Gallery -->
        <div class="flex flex-col gap-4 lg:gap-5">
          <div class="relative overflow-hidden rounded-[2rem] bg-ink/5 shadow-[0_8px_40px_rgba(0,0,0,0.04)]">
            <img 
              :src="activeImage" 
              :alt="product.name" 
              class="aspect-[4/5] w-full object-cover transition-opacity duration-300 sm:aspect-square lg:aspect-[4/5]" 
            />
          </div>
          
          <div v-if="product.gallery?.length > 1" class="grid grid-cols-4 gap-3 sm:gap-4">
            <button
              v-for="image in product.gallery"
              :key="image"
              class="relative overflow-hidden rounded-[1rem] border-2 transition-all duration-300 active:scale-95"
              :class="activeImage === image ? 'border-rosegold shadow-md' : 'border-transparent hover:opacity-80'"
              @click="activeImage = image"
            >
              <img :src="image" :alt="`${product.name} thumbnail`" class="aspect-square w-full object-cover" />
              <!-- Dark overlay for inactive state -->
              <div class="absolute inset-0 bg-ink/10 transition-opacity" :class="activeImage === image ? 'opacity-0' : 'opacity-100 hover:opacity-0'"></div>
            </button>
          </div>
        </div>

        <!-- Right: Product Details (Sticky on Desktop) -->
        <div class="flex flex-col lg:sticky lg:top-28 lg:h-max">
          
          <div class="mb-6 border-b border-ink/5 pb-6">
            <p v-if="product.badge" class="mb-3 text-[10px] font-black uppercase tracking-widest text-rosegold sm:text-xs">
              {{ product.badge }}
            </p>
            <h1 class="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl md:text-6xl">
              {{ product.name }}
            </h1>
            
            <div class="mt-4 flex items-center gap-2">
              <div class="flex text-rosegold">
                <Star v-for="index in 5" :key="index" :size="16" fill="currentColor" stroke-width="0" />
              </div>
              <span class="text-xs font-bold text-mink/80 sm:text-sm">{{ product.rating }} · {{ product.reviews }} reviews</span>
            </div>
          </div>

          <p class="text-sm leading-relaxed text-mink/90 sm:text-base sm:leading-8">
            {{ product.description }}
          </p>

          <!-- Promotion Box -->
          <div v-if="product.promotion" class="relative mt-8 overflow-hidden rounded-[1.5rem] border border-coral/20 bg-gradient-to-br from-coral/10 via-white/50 to-transparent p-6 backdrop-blur-sm">
            <div class="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-coral/10 blur-2xl"></div>
            <div class="relative z-10">
              <p class="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-coral">
                <span class="relative flex h-2 w-2">
                  <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-75"></span>
                  <span class="relative inline-flex h-2 w-2 rounded-full bg-coral"></span>
                </span>
                {{ product.promotion.badgeText }}
              </p>
              <h2 class="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">{{ product.promotion.title }}</h2>
              <p class="mt-1.5 text-xs font-medium text-mink/80 sm:text-sm">
                {{ product.promotion.festivalName || 'Limited promotion' }} ends {{ new Date(product.promotion.endsAt).toLocaleDateString() }}.
              </p>
            </div>
          </div>

          <!-- Ingredients -->
          <div v-if="product.ingredients?.length" class="mt-8 rounded-[1.5rem] border border-white/60 bg-white/40 p-6 shadow-sm backdrop-blur-md">
            <p class="text-[10px] font-black uppercase tracking-widest text-mink/80">Key Ingredients</p>
            <div class="mt-4 flex flex-wrap gap-2">
              <span v-for="ingredient in product.ingredients" :key="ingredient" class="rounded-xl border border-ink/5 bg-white/80 px-3 py-1.5 text-xs font-bold text-ink shadow-sm">
                {{ ingredient }}
              </span>
            </div>
          </div>

          <!-- Pricing -->
          <div class="mt-8 flex items-end gap-3">
            <span class="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">${{ money(product.price) }}</span>
            <span v-if="product.oldPrice" class="mb-1 text-lg font-medium text-mink/50 line-through sm:mb-1.5 sm:text-xl">${{ money(product.oldPrice) }}</span>
          </div>

          <!-- Call to Actions -->
          <!-- Mobile: Floating Frosted Dock / Desktop: Static Flow -->
          <div class="fixed inset-x-4 bottom-24 z-40 flex gap-2.5 rounded-[1.5rem] border border-white/60 bg-white/90 p-2.5 shadow-[0_10px_40px_rgba(0,0,0,0.15)] backdrop-blur-xl md:static md:inset-auto md:mt-8 md:border-none md:bg-transparent md:p-0 md:shadow-none">
            
            <button 
              class="flex flex-1 items-center justify-center gap-2 rounded-xl bg-ink py-3.5 text-xs font-bold text-white transition-all hover:bg-ink/90 hover:shadow-lg active:scale-95 disabled:opacity-70 sm:py-4 sm:text-sm" 
              :disabled="working" 
              @click="addToCart"
            >
              <ShoppingBag :size="18" stroke-width="2" /> 
              <span class="hidden sm:inline">{{ $t('common.add_to_cart') }}</span>
              <span class="sm:hidden">Add</span>
            </button>
            
            <button 
              class="flex flex-1 items-center justify-center rounded-xl border border-ink/10 bg-white py-3.5 text-xs font-bold text-ink transition-all hover:bg-gray-50 hover:shadow-sm active:scale-95 disabled:opacity-70 sm:py-4 sm:text-sm" 
              :disabled="working" 
              @click="buyNow"
            >{{ $t('common.buy_now') }}</button>
            
            <button 
              class="grid h-[3.25rem] w-[3.25rem] shrink-0 place-items-center rounded-xl border border-ink/10 bg-white text-ink transition-all hover:bg-gray-50 hover:text-rosegold active:scale-95 disabled:opacity-70 sm:h-[3.5rem] sm:w-[3.5rem]" 
              :disabled="working" 
              aria-label="Toggle Wishlist" 
              @click="toggleWishlist"
            >
              <Heart 
                :size="20" 
                :fill="isWished ? '#e88879' : 'none'" 
                :stroke="isWished ? '#e88879' : 'currentColor'" 
                :stroke-width="isWished ? 0 : 1.5"
                class="transition-transform duration-300"
                :class="isWished ? 'scale-110' : 'scale-100'"
              />
            </button>

          </div>

        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { computed, ref, watch, watchEffect } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Heart, ShoppingBag, Star } from 'lucide-vue-next';
import { useAuthStore } from '../stores/auth';
import { useCartStore } from '../stores/cart';
import { useCatalogStore } from '../stores/catalog';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();
const cart = useCartStore();
const catalog = useCatalogStore();
const activeImage = ref('');
const working = ref(false);
const product = computed(() => catalog.findProduct(route.params.slug));
const isWished = computed(() => product.value && cart.wishlist.some((item) => item._id === product.value._id));

watchEffect(() => {
  if (product.value) activeImage.value = product.value.gallery?.[0] || product.value.image;
});

function requireLogin() {
  if (!auth.isAuthenticated) {
    router.push({ name: 'login', query: { redirect: route.fullPath } });
    return false;
  }
  return true;
}

async function loadProduct() {
  if (!product.value) {
    await catalog.fetchProduct(route.params.slug);
  }
}

async function addToCart() {
  if (!requireLogin() || !product.value) return;
  working.value = true;
  try {
    await cart.addItem(product.value);
  } finally {
    working.value = false;
  }
}

async function buyNow() {
  if (!requireLogin() || !product.value) return;
  working.value = true;
  try {
    await cart.addItem(product.value);
    router.push('/checkout');
  } finally {
    working.value = false;
  }
}

async function toggleWishlist() {
  if (!requireLogin() || !product.value) return;
  working.value = true;
  try {
    await cart.toggleWishlist(product.value);
  } finally {
    working.value = false;
  }
}

function money(value) {
  return Number(value || 0).toFixed(2);
}

watch(() => route.params.slug, loadProduct, { immediate: true });
</script>