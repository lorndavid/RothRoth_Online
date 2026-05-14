<template>
  <section class="relative min-h-screen pb-24 pt-28 sm:pt-32">
    <!-- Ambient Background Glow -->
    <div class="pointer-events-none absolute left-0 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-botanical/5 blur-[150px]"></div>

    <div class="container-lux relative z-10">
      
      <!-- Header Area -->
      <div class="flex flex-col justify-between gap-4 border-b border-ink/10 pb-6 md:flex-row md:items-end">
        <div>
          <p class="text-[10px] font-black uppercase tracking-widest text-rosegold sm:text-xs">Account History</p>
          <h1 class="mt-2 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl md:text-6xl">
            My Rituals
          </h1>
        </div>
        <RouterLink to="/shop" class="group flex w-fit items-center gap-2 rounded-xl border border-ink/10 bg-white/50 px-6 py-3 text-sm font-bold text-ink transition-all hover:bg-white hover:shadow-sm active:scale-95">
          Continue Shopping
        </RouterLink>
      </div>

      <!-- Loading Skeleton -->
      <div v-if="loading" class="mt-10 grid gap-8">
        <div v-for="n in 3" :key="n" class="animate-pulse overflow-hidden rounded-[2rem] border border-white/60 bg-white/30 shadow-sm">
          <div class="flex items-center justify-between p-6">
            <div class="space-y-3">
              <div class="h-4 w-24 rounded-full bg-ink/10"></div>
              <div class="h-6 w-48 rounded-full bg-ink/10"></div>
            </div>
            <div class="h-8 w-20 rounded-full bg-ink/10"></div>
          </div>
        </div>
      </div>

      <!-- Orders List -->
      <div v-else-if="orders.length" class="mt-10 grid gap-8">
        <article 
          v-for="order in orders" 
          :key="order._id" 
          class="overflow-hidden rounded-[2rem] border border-white/60 bg-white/50 shadow-[0_8px_40px_rgba(0,0,0,0.04)] backdrop-blur-xl transition-all hover:bg-white/70"
        >
          <!-- Order Header: Status & Total -->
          <div class="flex flex-col gap-6 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <div class="flex flex-wrap items-center gap-3">
                <span 
                  class="rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest sm:text-xs" 
                  :class="paymentClass(order.payment?.status)"
                >
                  {{ order.payment?.status || 'pending' }}
                </span>
                <span class="rounded-full bg-ink/5 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-ink sm:text-xs">
                  {{ order.status }}
                </span>
              </div>
              <h2 class="mt-4 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Order #{{ (order.orderNumber || order._id).toString().slice(-8).toUpperCase() }}
              </h2>
              <p class="mt-1 text-sm text-mink/80">
                Placed on {{ new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) }}
              </p>
            </div>
            
            <div class="flex flex-col md:items-end">
              <p class="text-sm font-bold uppercase tracking-widest text-mink/60">Total Amount</p>
              <p class="font-display text-4xl font-bold text-ink sm:text-5xl">${{ money(order.total) }}</p>
            </div>
          </div>

          <!-- Order Body: Items & Details -->
          <div class="grid gap-6 border-t border-ink/5 p-6 sm:p-8 lg:grid-cols-[1fr_360px] lg:gap-8 xl:grid-cols-[1fr_400px]">
            
            <!-- Items List -->
            <div class="grid gap-4">
              <p class="text-[10px] font-black uppercase tracking-widest text-rosegold sm:text-xs">Purchased Items</p>
              <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div 
                  v-for="item in order.items" 
                  :key="`${order._id}-${item.product}`" 
                  class="flex items-center gap-4 rounded-[1.5rem] bg-white/60 p-3 shadow-sm transition-colors hover:bg-white"
                >
                  <img :src="item.image" :alt="item.name" class="h-20 w-20 rounded-[1rem] object-cover" />
                  <div class="min-w-0 flex-1">
                    <p class="truncate font-bold text-ink">{{ item.name }}</p>
                    <p class="text-xs text-mink/80">Qty: {{ item.quantity }}</p>
                    <p v-if="item.promotion?.badgeText" class="mt-1 inline-block rounded-full bg-coral/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-coral">
                      {{ item.promotion.badgeText }}
                    </p>
                  </div>
                  <p class="pr-2 font-bold text-ink">${{ money(item.price * item.quantity) }}</p>
                </div>
              </div>
            </div>

            <!-- Delivery & Payment Info Boxes -->
            <div class="flex flex-col gap-4">
              <!-- Delivery Info -->
              <div class="rounded-[1.5rem] bg-white/60 p-5 shadow-sm">
                <div class="flex items-center gap-2">
                  <span class="h-1.5 w-1.5 rounded-full bg-rosegold"></span>
                  <p class="text-[10px] font-black uppercase tracking-widest text-rosegold">Delivery Detail</p>
                </div>
                <p class="mt-3 font-display text-xl font-bold tracking-tight text-ink">{{ deliveryLabel(order.shippingAddress) }}</p>
                <p class="mt-1 text-sm leading-relaxed text-mink/80">{{ addressLine(order.shippingAddress) }}</p>
              </div>

              <!-- Payment Info -->
              <div class="rounded-[1.5rem] bg-white/60 p-5 shadow-sm">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <span class="h-1.5 w-1.5 rounded-full" :class="order.payment?.status === 'paid' ? 'bg-botanical' : 'bg-rosegold'"></span>
                    <p class="text-[10px] font-black uppercase tracking-widest text-rosegold">Payment Method</p>
                  </div>
                  <div class="rounded-lg bg-[#ea2127] px-2 py-1 text-center">
                    <span class="font-sans text-[8px] font-bold tracking-widest text-white">KHQR</span>
                  </div>
                </div>
                <p class="mt-3 font-display text-xl font-bold tracking-tight text-ink">KHQR Bakong</p>
                <div class="mt-2 rounded-xl bg-ink/5 p-2">
                  <p class="truncate text-[10px] font-mono text-mink/60">
                    Ref: {{ order.payment?.transactionId || order.payment?.khqr?.md5 || 'Awaiting confirmation...' }}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </article>
      </div>

      <!-- Empty State -->
      <div v-else class="mt-12 flex flex-col items-center justify-center rounded-[2.5rem] border border-white/60 bg-white/40 py-32 text-center shadow-sm backdrop-blur-xl sm:py-40">
        <div class="grid h-24 w-24 place-items-center rounded-full border border-white/50 bg-white shadow-sm">
          <span class="text-3xl opacity-60">✨</span>
        </div>
        <h2 class="mt-8 font-display text-4xl font-medium tracking-tight text-ink">No rituals found</h2>
        <p class="mt-3 max-w-md px-4 text-sm leading-relaxed text-mink/80">
          You haven't placed any orders yet. Discover our collection to start your journey.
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
import { onMounted, ref } from 'vue';
import { api } from '../services/api';

const loading = ref(false);
const orders = ref([]);

async function fetchOrders() {
  loading.value = true;
  try {
    const { data } = await api.get('/orders/mine');
    orders.value = Array.isArray(data.orders) ? data.orders : [];
  } finally {
    loading.value = false;
  }
}

function money(value) {
  return Number(value || 0).toFixed(2);
}

function paymentClass(status) {
  if (status === 'paid') return 'bg-botanical/15 text-botanical';
  if (status === 'failed') return 'bg-coral/15 text-coral';
  return 'bg-rosegold/15 text-rosegold';
}

function deliveryLabel(address = {}) {
  return address.deliveryMode === 'duc' ? 'Live in DUC' : 'Standard Delivery';
}

function addressLine(address = {}) {
  if (address.deliveryMode === 'duc') return `Campus Room: ${address.roomNumber || 'N/A'}`.trim();
  return [address.street, address.city, address.province, address.country].filter(Boolean).join(', ') || 'No address provided';
}

onMounted(fetchOrders);
</script>