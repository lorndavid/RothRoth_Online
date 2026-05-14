<template>
  <section class="relative min-h-screen pb-24 pt-28 sm:pt-32">
    <!-- Ambient Background Glow -->
    <div class="pointer-events-none absolute left-0 top-0 -z-10 h-[500px] w-[600px] rounded-full bg-rosegold/10 blur-[150px]"></div>

    <div class="container-lux relative z-10">
      
      <!-- Header -->
      <div class="flex items-end justify-between border-b border-ink/10 pb-6">
        <h1 class="font-display text-5xl font-medium tracking-tight text-ink md:text-7xl">
          Your Cart
        </h1>
        <p v-if="cart.items.length" class="mb-2 text-sm font-bold uppercase tracking-widest text-mink">
          {{ cart.items.length }} {{ cart.items.length === 1 ? 'Item' : 'Items' }}
        </p>
      </div>

      <div v-if="cart.items.length" class="mt-10 grid gap-10 lg:grid-cols-[1fr_400px] xl:gap-14">
        
        <!-- Cart Items List -->
        <div class="flex flex-col gap-5 sm:gap-6">
          <article 
            v-for="item in cart.items" 
            :key="item._id" 
            class="group relative flex flex-col gap-5 rounded-[2rem] border border-white/60 bg-white/50 p-4 shadow-sm backdrop-blur-xl transition-all hover:bg-white/80 sm:flex-row sm:items-center sm:p-5"
          >
            <!-- Product Image -->
            <RouterLink :to="`/product/${item.slug}`" class="block shrink-0">
              <img 
                :src="item.image" 
                :alt="item.name" 
                class="aspect-square w-full rounded-[1.25rem] object-cover sm:aspect-[4/5] sm:w-32 lg:w-36" 
              />
            </RouterLink>
            
            <!-- Details -->
            <div class="flex min-w-0 flex-1 flex-col justify-center">
              <div class="flex items-start justify-between gap-4">
                <div>
                  <RouterLink :to="`/product/${item.slug}`" class="font-display text-2xl font-bold tracking-tight text-ink transition-colors hover:text-rosegold">
                    {{ item.name }}
                  </RouterLink>
                  <p class="mt-1.5 line-clamp-2 text-sm leading-relaxed text-mink/90">{{ item.short }}</p>
                  <span v-if="item.promotion?.badgeText" class="mt-3 inline-block rounded-full bg-coral/10 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-coral">
                    {{ item.promotion.badgeText }}
                  </span>
                </div>
              </div>

              <!-- Bottom Row: Controls & Price -->
              <div class="mt-6 flex flex-wrap items-end justify-between gap-4 sm:mt-8">
                
                <div class="flex items-center gap-4">
                  <!-- Quantity Selector -->
                  <div class="inline-flex items-center rounded-xl border border-ink/5 bg-white p-1 shadow-sm">
                    <button 
                      class="grid h-8 w-8 place-items-center rounded-lg text-ink/60 transition-colors hover:bg-ink/5 hover:text-ink active:scale-95" 
                      aria-label="Decrease quantity"
                      @click="cart.updateQuantity(item._id, Math.max(0, item.quantity - 1))"
                    >
                      <Minus :size="14" stroke-width="2.5" />
                    </button>
                    <span class="w-8 text-center text-sm font-bold text-ink">{{ item.quantity }}</span>
                    <button 
                      class="grid h-8 w-8 place-items-center rounded-lg text-ink/60 transition-colors hover:bg-ink/5 hover:text-ink active:scale-95" 
                      aria-label="Increase quantity"
                      @click="cart.updateQuantity(item._id, item.quantity + 1)"
                    >
                      <Plus :size="14" stroke-width="2.5" />
                    </button>
                  </div>

                  <!-- Remove Button -->
                  <button 
                    class="text-xs font-bold uppercase tracking-widest text-mink/60 transition-colors hover:text-coral" 
                    @click="cart.removeItem(item._id)"
                  >
                    Remove
                  </button>
                </div>

                <!-- Price -->
                <div class="text-right">
                  <div class="flex items-baseline gap-2">
                    <p class="text-xl font-extrabold text-ink sm:text-2xl">${{ money(item.price * item.quantity) }}</p>
                    <p v-if="item.oldPrice" class="text-sm font-medium text-mink/60 line-through">${{ money(item.oldPrice * item.quantity) }}</p>
                  </div>
                </div>

              </div>
            </div>
          </article>
        </div>

        <!-- Order Summary Sidebar -->
        <div class="relative">
          <aside class="sticky top-28 rounded-[2rem] bg-ink p-7 text-ivory shadow-[0_20px_40px_rgba(0,0,0,0.15)] sm:p-8">
            <h2 class="font-display text-3xl font-medium tracking-tight">Order Summary</h2>
            
            <div class="mt-8 grid gap-5 text-sm">
              <div class="flex justify-between border-b border-white/10 pb-5">
                <span class="text-ivory/80">{{ $t('common.subtotal') }}</span>
                <span class="font-bold">${{ money(cart.subtotal) }}</span>
              </div>
              
              <div class="flex flex-col gap-3 border-b border-white/10 pb-5">
                <span class="text-xs font-bold uppercase tracking-widest text-ivory/50">Estimated Delivery</span>
                <div class="flex justify-between">
                  <span class="text-ivory/80">Live in DUC</span>
                  <span class="font-bold">Free</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-ivory/80">Outside DUC</span>
                  <span class="font-bold">$2.00</span>
                </div>
              </div>

              <div class="mt-2 flex justify-between items-end">
                <span class="text-lg font-medium">{{ $t('common.total') }}<span class="text-xs text-ivory/50">(from)</span></span>
                <span class="font-display text-4xl font-bold">${{ money(cart.totalFor('duc')) }}</span>
              </div>
            </div>

            <p class="mt-6 text-center text-xs leading-relaxed text-ivory/60">
              Taxes and final shipping calculations will be confirmed during checkout.
            </p>
            
            <RouterLink 
              to="/checkout" 
              class="mt-6 flex w-full items-center justify-center rounded-xl bg-white py-4 text-sm font-bold text-ink transition-all hover:scale-[1.02] hover:bg-rosegold hover:text-white hover:shadow-lg active:scale-[0.98]"
            >
              Proceed to Checkout
            </RouterLink>
          </aside>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="mt-12 flex flex-col items-center justify-center rounded-[2.5rem] border border-white/60 bg-white/40 py-32 text-center shadow-sm backdrop-blur-xl sm:py-40">
        <div class="grid h-24 w-24 place-items-center rounded-full border border-white/50 bg-white shadow-sm">
          <ShoppingBag class="h-10 w-10 text-mink/40" stroke-width="1.5" />
        </div>
        <h2 class="mt-8 font-display text-4xl font-medium tracking-tight text-ink">Your ritual bag is empty</h2>
        <p class="mt-3 max-w-md px-4 text-sm leading-relaxed text-mink/80">
          Discover our collection of botanical skincare and find the perfect formulas to elevate your daily routine.
        </p>
        <RouterLink 
          to="/shop" 
          class="mt-8 rounded-xl bg-ink px-8 py-4 text-sm font-bold text-white transition-all hover:bg-ink/90 hover:shadow-lg active:scale-95"
        >
          Start Shopping
        </RouterLink>
      </div>

    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue';
import { Minus, Plus, ShoppingBag } from 'lucide-vue-next';
import { useCartStore } from '../stores/cart';

const cart = useCartStore();

onMounted(() => {
  cart.fetchCart();
});

function money(value) {
  return Number(value || 0).toFixed(2);
}
</script>