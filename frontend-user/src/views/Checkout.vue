<template>
  <section class="relative min-h-screen pb-24 pt-28 sm:pt-32">
    <!-- Ambient Background Glow -->
    <div class="pointer-events-none absolute left-0 top-0 -z-10 h-[500px] w-[700px] rounded-full bg-botanical/10 blur-[150px]"></div>

    <div class="container-lux relative z-10">
      
      <!-- Header Area -->
      <div class="mb-10 flex flex-col items-start justify-between gap-4 border-b border-ink/10 pb-6 lg:flex-row lg:items-end">
        <div>
          <p class="text-[10px] font-black uppercase tracking-[0.3em] text-rosegold sm:text-xs">Secure Checkout</p>
          <h1 class="mt-2 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl md:text-6xl">
            Confirm your order
          </h1>
        </div>
        <div class="flex items-center gap-2 rounded-full border border-botanical/20 bg-botanical/5 px-4 py-2">
          <span class="h-2 w-2 rounded-full bg-botanical"></span>
          <span class="text-xs font-bold uppercase tracking-widest text-botanical">Payment: KHQR Only</span>
        </div>
      </div>

      <div class="grid gap-10 lg:grid-cols-[1fr_400px] xl:gap-14">
        
        <!-- Checkout Form -->
        <form class="flex flex-col gap-8 rounded-[2rem] border border-white/60 bg-white/50 p-6 shadow-sm backdrop-blur-xl sm:p-8" @submit.prevent="placeOrder">
          
          <!-- Delivery Mode Selection -->
          <div class="space-y-4">
            <h2 class="font-display text-2xl font-medium tracking-tight text-ink">Delivery Method</h2>
            <div class="grid gap-4 sm:grid-cols-2">
              <button
                type="button"
                class="group relative overflow-hidden rounded-[1.25rem] border p-5 text-left transition-all duration-300"
                :class="form.deliveryMode === 'duc' ? 'border-rosegold/50 bg-white shadow-[0_0_0_4px_rgba(232,136,121,0.1)]' : 'border-white/60 bg-white/40 hover:bg-white/80'"
                @click="form.deliveryMode = 'duc'"
              >
                <div class="relative z-10">
                  <span class="text-[10px] font-black uppercase tracking-widest transition-colors" :class="form.deliveryMode === 'duc' ? 'text-rosegold' : 'text-mink/60 group-hover:text-rosegold'">Campus</span>
                  <span class="mt-1 block font-display text-xl font-bold text-ink">Live in DUC</span>
                </div>
              </button>
              
              <button
                type="button"
                class="group relative overflow-hidden rounded-[1.25rem] border p-5 text-left transition-all duration-300"
                :class="form.deliveryMode === 'outside' ? 'border-rosegold/50 bg-white shadow-[0_0_0_4px_rgba(232,136,121,0.1)]' : 'border-white/60 bg-white/40 hover:bg-white/80'"
                @click="form.deliveryMode = 'outside'"
              >
                <div class="relative z-10">
                  <span class="text-[10px] font-black uppercase tracking-widest transition-colors" :class="form.deliveryMode === 'outside' ? 'text-rosegold' : 'text-mink/60 group-hover:text-rosegold'">Standard</span>
                  <span class="mt-1 block font-display text-xl font-bold text-ink">Outside DUC</span>
                </div>
              </button>
            </div>
          </div>

          <!-- Shipping Details -->
          <div class="space-y-5 border-t border-ink/5 pt-8">
            <h2 class="font-display text-2xl font-medium tracking-tight text-ink">Shipping Details</h2>
            
            <div v-if="form.deliveryMode === 'duc'" class="space-y-1.5">
              <label class="text-[11px] font-bold uppercase tracking-widest text-ink/70">Room Number</label>
              <input v-model="form.roomNumber" type="text" class="w-full rounded-xl border border-white/50 bg-white/50 px-4 py-3.5 text-sm text-ink outline-none transition-all placeholder:text-mink/40 focus:border-rosegold/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,136,121,0.1)]" placeholder="e.g. L93" required />
            </div>

            <div v-else class="grid gap-5 sm:grid-cols-2">
              <div class="space-y-1.5 sm:col-span-2">
                <label class="text-[11px] font-bold uppercase tracking-widest text-ink/70">Phone Number</label>
                <input v-model="form.phone" type="tel" class="w-full rounded-xl border border-white/50 bg-white/50 px-4 py-3.5 text-sm text-ink outline-none transition-all placeholder:text-mink/40 focus:border-rosegold/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,136,121,0.1)]" placeholder="+855 ..." required />
              </div>
              <div class="space-y-1.5 sm:col-span-2">
                <label class="text-[11px] font-bold uppercase tracking-widest text-ink/70">Full Address</label>
                <textarea v-model="form.address" class="min-h-[120px] w-full resize-y rounded-xl border border-white/50 bg-white/50 px-4 py-3.5 text-sm text-ink outline-none transition-all placeholder:text-mink/40 focus:border-rosegold/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,136,121,0.1)]" placeholder="Street name, building, city..." required></textarea>
              </div>
            </div>

            <div class="space-y-1.5">
              <label class="text-[11px] font-bold uppercase tracking-widest text-ink/70">Order Note <span class="text-mink/50">(Optional)</span></label>
              <textarea v-model="form.notes" class="min-h-[100px] w-full resize-y rounded-xl border border-white/50 bg-white/50 px-4 py-3.5 text-sm text-ink outline-none transition-all placeholder:text-mink/40 focus:border-rosegold/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,136,121,0.1)]" placeholder="Any special delivery instructions?"></textarea>
            </div>
          </div>

          <!-- Payment Info Box -->
          <div class="mt-4 rounded-[1.5rem] border border-ink/5 bg-white p-5 shadow-sm">
            <div class="flex items-center justify-between gap-4">
              <div>
                <p class="text-[10px] font-black uppercase tracking-widest text-rosegold">Payment Method</p>
                <p class="mt-1 font-display text-2xl font-bold text-ink">KHQR Bakong</p>
              </div>
              <div class="flex shrink-0 flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
                <div class="bg-[#ea2127] px-3 py-1.5 text-center">
                  <span class="font-sans text-[10px] font-bold tracking-widest text-white">KHQR</span>
                </div>
                <div class="py-1.5 text-center text-[10px] font-black leading-none text-ink">
                  Bakong
                </div>
              </div>
            </div>
            <p class="mt-4 text-sm leading-relaxed text-mink/80">
              A secure, five-minute dynamic QR code will be generated on the next screen to complete your payment.
            </p>
          </div>

          <div v-if="error" class="rounded-xl border border-coral/20 bg-coral/5 p-4 text-sm font-medium text-coral">
            {{ error }}
          </div>

          <button class="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-ink py-4 text-sm font-bold text-white transition-all hover:bg-ink/90 hover:shadow-lg active:scale-[0.98] disabled:opacity-70" :disabled="submitting || !cart.items.length">
            <svg v-if="submitting" class="h-5 w-5 animate-spin text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>{{ submitting ? 'Generating Secure QR...' : 'Generate KHQR & Pay' }}</span>
          </button>
        </form>

        <!-- Order Summary Sidebar -->
        <div class="relative">
          <aside class="sticky top-28 rounded-[2rem] bg-ink p-7 text-ivory shadow-[0_20px_40px_rgba(0,0,0,0.15)] sm:p-8">
            <h2 class="font-display text-3xl font-medium tracking-tight">Summary</h2>
            
            <div class="mt-6 flex max-h-[300px] flex-col gap-4 overflow-y-auto pr-2">
              <div v-for="item in cart.items" :key="item._id" class="flex items-center gap-4">
                <img :src="item.image" :alt="item.name" class="h-14 w-14 rounded-xl bg-white/10 object-cover" />
                <div class="min-w-0 flex-1">
                  <p class="truncate text-sm font-bold">{{ item.name }}</p>
                  <p class="text-[11px] text-ivory/60">Qty: {{ item.quantity }}</p>
                  <p v-if="item.promotion?.badgeText" class="mt-0.5 text-[10px] font-bold text-coral">{{ item.promotion.badgeText }}</p>
                </div>
                <span class="text-sm font-bold">${{ money(item.price * item.quantity) }}</span>
              </div>
            </div>

            <div class="mt-8 grid gap-4 border-t border-white/10 pt-6 text-sm">
              <div class="flex justify-between">
                <span class="text-ivory/80">{{ $t('common.subtotal') }}</span>
                <span class="font-bold">${{ money(cart.subtotal) }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-ivory/80">{{ form.deliveryMode === 'duc' ? 'Campus Delivery (DUC)' : 'Standard Delivery' }}</span>
                <span class="font-bold">${{ money(checkoutShipping) }}</span>
              </div>
              <div class="mt-2 flex items-end justify-between">
                <span class="text-lg font-medium">{{ $t('common.total') }}</span>
                <span class="font-display text-4xl font-bold">${{ money(checkoutTotal) }}</span>
              </div>
            </div>
          </aside>
        </div>

      </div>

      <!-- KHQR Modal (Preserved matching style) -->
      <div v-if="showKhqrModal" class="fixed inset-0 z-[80] grid place-items-center bg-ink/50 p-4 backdrop-blur-sm sm:p-6">
        <div class="relative w-full max-w-[360px] rounded-[2rem] bg-white p-5 shadow-2xl sm:p-6">
          
          <div class="flex items-center justify-between">
            <button @click="closeKhqrModal" class="grid h-10 w-10 place-items-center rounded-full border border-gray-200 bg-white text-gray-500 shadow-sm transition hover:bg-gray-50 hover:text-ink">
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div class="flex items-center gap-2 font-display text-base font-bold text-ink">
              <svg class="h-5 w-5 animate-spin text-[#00b2ff]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {{ remainingLabel }}
            </div>
          </div>

          <div class="mt-6 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_4px_20px_-8px_rgba(0,0,0,0.1)]">
            <div class="relative bg-[#ea2127] py-3.5 text-center">
              <span class="font-sans text-xl font-bold tracking-[0.1em] text-white">KHQR</span>
              <div class="absolute -bottom-5 -right-5 h-10 w-10 rotate-45 bg-white"></div>
            </div>
            
            <div class="p-5 pb-6">
              <div class="mb-4">
                <p class="text-sm font-medium text-gray-500">Glow & Purity</p>
                <p class="mt-1 font-display text-2xl font-bold text-ink">
                  {{ (order?.total || checkoutTotal).toFixed(2) }} <span class="text-sm font-bold text-gray-400">USD</span>
                </p>
              </div>
              
              <hr class="border-dashed border-gray-200" />
              
              <div class="relative mt-5 flex justify-center">
                <img v-if="khqrImage" :src="khqrImage" alt="KHQR payment code" class="h-52 w-52 object-contain mix-blend-multiply" />
                <div v-else class="grid h-52 w-52 place-items-center rounded-xl bg-gray-50 text-sm font-bold text-gray-400">
                  Generating QR...
                </div>
              </div>
            </div>
          </div>

          <p class="mt-5 text-center text-sm font-bold text-ink">Scan to Pay with KHQR</p>
          
          <div class="mt-5 text-center">
            <p v-if="paymentMessage && paymentState !== 'idle'" class="mb-4 text-xs font-medium text-mink">{{ paymentMessage }}</p>
            <div class="flex gap-3">
              <button class="flex-1 rounded-xl bg-gray-100 py-3 text-sm font-bold text-ink transition-colors hover:bg-gray-200" type="button" :disabled="checkLoading || paymentState === 'paid'" @click="checkPaymentStatus">
                {{ checkLoading ? 'Checking...' : 'Check Status' }}
              </button>
              <RouterLink v-if="paymentState === 'paid'" to="/orders" class="flex-1 rounded-xl bg-ink py-3 text-center text-sm font-bold text-white transition-colors hover:bg-ink/90">
                View Orders
              </RouterLink>
            </div>
          </div>

        </div>
      </div>
      
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, onUnmounted, reactive, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import QRCode from 'qrcode';
import { api } from '../services/api';
import { useAuthStore } from '../stores/auth';
import { useCartStore } from '../stores/cart';
import { useNotificationStore } from '../stores/notifications';

const auth = useAuthStore();
const cart = useCartStore();
const notify = useNotificationStore();
const router = useRouter();
const submitting = ref(false);
const checkLoading = ref(false);
const error = ref('');
const order = ref(null);
const khqrImage = ref('');
const paymentState = ref('idle');
const paymentMessage = ref('');
const showKhqrModal = ref(false);
const expiresAt = ref(null);
const now = ref(Date.now());
const successAlertShown = ref(false);
const form = reactive({
  deliveryMode: 'duc',
  roomNumber: '',
  phone: '',
  address: '',
  notes: ''
});

let pollTimer = null;
let clockTimer = null;

const remainingLabel = computed(() => {
  if (!expiresAt.value) return '5:00';
  const remaining = Math.max(0, expiresAt.value.getTime() - now.value);
  const minutes = Math.floor(remaining / 60000);
  const seconds = String(Math.floor((remaining % 60000) / 1000)).padStart(2, '0');
  return `${minutes}:${seconds}`;
});
const checkoutShipping = computed(() => (form.deliveryMode === 'duc' ? 0 : 2));
const checkoutTotal = computed(() => Number((cart.subtotal + checkoutShipping.value).toFixed(2)));

function stopPolling() {
  if (pollTimer) {
    clearTimeout(pollTimer);
    pollTimer = null;
  }
}

function schedulePoll(delay = 5000) {
  stopPolling();
  pollTimer = setTimeout(checkPaymentStatus, delay);
}

function applyUserDefaults() {
  const defaultAddress = auth.user?.addresses?.find((address) => address.isDefault) || auth.user?.addresses?.[0];
  form.phone ||= defaultAddress?.phone || auth.user?.phone || '';
  form.address ||= defaultAddress?.street
    ? `${defaultAddress.street}, ${defaultAddress.city || ''}, ${defaultAddress.province || ''}`.trim()
    : '';
}

function shippingAddress() {
  const fullName = auth.user?.name || 'Glow & Purity Customer';
  const phone = form.deliveryMode === 'duc' ? auth.user?.phone || form.phone || 'DUC' : form.phone;

  if (form.deliveryMode === 'duc') {
    return {
      deliveryMode: 'duc',
      fullName,
      phone,
      street: `DUC ${form.roomNumber}`.trim(),
      city: 'Phnom Penh',
      province: 'Phnom Penh',
      country: 'Cambodia',
      roomNumber: form.roomNumber
    };
  }

  return {
    deliveryMode: 'outside',
    fullName,
    phone,
    street: form.address,
    city: 'Phnom Penh',
    province: 'Phnom Penh',
    country: 'Cambodia'
  };
}

async function showGeneratedKhqr(orderData, khqrPayload) {
  if (!khqrPayload?.qr || !khqrPayload?.md5) {
    throw new Error('The server did not return a KHQR payload.');
  }

  expiresAt.value = khqrPayload.expiresAt ? new Date(khqrPayload.expiresAt) : new Date(Date.now() + 5 * 60 * 1000);
  khqrImage.value = await QRCode.toDataURL(khqrPayload.qr, {
    width: 320,
    margin: 1,
    color: { dark: '#000000', light: '#ffffff' }
  });

  order.value = {
    ...orderData,
    payment: {
      ...orderData.payment,
      khqr: {
        qr: khqrPayload.qr,
        md5: khqrPayload.md5,
        expiresAt: expiresAt.value.toISOString(),
        lastState: orderData.payment?.khqr?.lastState || 'generated'
      }
    }
  };
  paymentState.value = 'unpaid';
  paymentMessage.value = 'Waiting for Bakong payment confirmation...';
  schedulePoll(2500);
}

async function checkPaymentStatus() {
  if (!order.value?._id) return;

  checkLoading.value = true;
  try {
    const { data } = await api.post(`/orders/${order.value._id}/check-khqr`);
    order.value = data.order;

    const state = data.order?.payment?.khqr?.lastState || data.paymentCheck?.state;
    if (data.order?.payment?.status === 'paid' || state === 'paid') {
      paymentState.value = 'paid';
      paymentMessage.value = 'Payment successful. Your order is confirmed.';
      stopPolling();
      await cart.clearCart();
      if (!successAlertShown.value) {
        successAlertShown.value = true;
        notify.success('Payment successful', 'Your order is confirmed and visible in order history.');
      }
      return;
    }

    if (state === 'expired' || data.order?.status === 'cancelled') {
      paymentState.value = 'expired';
      paymentMessage.value = 'This KHQR expired before payment was confirmed.';
      stopPolling();
      return;
    }

    if (state === 'failed' || data.order?.payment?.status === 'failed') {
      paymentState.value = 'failed';
      paymentMessage.value = 'Bakong reported the payment as failed.';
      stopPolling();
      return;
    }

    if (['unauthorized', 'api_error', 'unknown'].includes(state)) {
      paymentState.value = 'unpaid';
      paymentMessage.value =
        state === 'unauthorized'
          ? 'Payment may be complete, but Bakong verification is unauthorized. Check the Bakong access token.'
          : 'Payment may be complete, but Bakong verification is temporarily unavailable.';
      schedulePoll(8000);
      return;
    }

    if (data.paymentCheck?.state === 'not_configured') {
      paymentState.value = 'unpaid';
      paymentMessage.value = 'KHQR was generated. Add Bakong access token to enable automatic confirmation.';
      stopPolling();
      return;
    }

    paymentState.value = 'unpaid';
    paymentMessage.value = 'Waiting for Bakong payment confirmation...';
    schedulePoll();
  } catch (requestError) {
    paymentMessage.value = requestError?.message || 'Unable to check Bakong payment status right now.';
    schedulePoll(8000);
  } finally {
    checkLoading.value = false;
  }
}

async function placeOrder() {
  if (!cart.items.length) return;

  submitting.value = true;
  error.value = '';
  showKhqrModal.value = false;
  successAlertShown.value = false;
  stopPolling();

  try {
    const { data } = await api.post('/orders', {
      items: cart.items.map((item) => ({ product: item._id, quantity: item.quantity })),
      shippingAddress: shippingAddress(),
      payment: { method: 'khqr-bakong' },
      notes: form.notes
    });

    order.value = data.order;
    showKhqrModal.value = true;
    await showGeneratedKhqr(data.order, data.khqr);
  } catch (requestError) {
    error.value = requestError?.message || 'Unable to create KHQR order.';
    showKhqrModal.value = false;
  } finally {
    submitting.value = false;
  }
}

function closeKhqrModal() {
  showKhqrModal.value = false;
}

function money(value) {
  return Number(value || 0).toFixed(2);
}

watch(() => auth.user, applyUserDefaults, { deep: true });

onMounted(async () => {
  await auth.fetchMe();
  applyUserDefaults();
  await cart.fetchCart();
  if (!cart.items.length) router.push('/shop');
  clockTimer = setInterval(() => {
    now.value = Date.now();
    if (expiresAt.value && now.value >= expiresAt.value.getTime() && paymentState.value === 'unpaid') {
      checkPaymentStatus();
    }
  }, 1000);
});

onUnmounted(() => {
  stopPolling();
  if (clockTimer) clearInterval(clockTimer);
});
</script>