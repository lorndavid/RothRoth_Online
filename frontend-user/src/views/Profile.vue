<template>
  <section class="relative min-h-screen pb-24 pt-28 sm:pt-32">
    <!-- Ambient Background Glow -->
    <div class="pointer-events-none absolute left-0 top-0 -z-10 h-[600px] w-[600px] rounded-full bg-botanical/10 blur-[150px]"></div>

    <div class="container-lux relative z-10">
      
      <!-- Page Header -->
      <div class="mb-10 border-b border-ink/10 pb-6">
        <p class="text-[10px] font-black uppercase tracking-widest text-rosegold sm:text-xs">My Account</p>
        <h1 class="mt-2 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl md:text-6xl">
          Welcome back, {{ auth.user?.name?.split(' ')[0] || 'Guest' }}
        </h1>
      </div>

      <div class="grid gap-8 lg:grid-cols-[320px_1fr] xl:gap-12">
        
        <!-- Left: Sticky Sidebar Identity -->
        <div class="relative">
          <aside class="flex flex-col items-center rounded-[2rem] border border-white/60 bg-white/50 p-8 text-center shadow-sm backdrop-blur-xl lg:sticky lg:top-28">
            <div class="relative mb-6">
              <div class="absolute -inset-2 rounded-full bg-gradient-to-tr from-rosegold/20 to-botanical/20 blur-md"></div>
              <img :src="auth.user?.avatar || fallbackAvatar" alt="Profile" class="relative h-32 w-32 rounded-full border-4 border-white object-cover shadow-md" />
            </div>
            
            <h2 class="font-display text-2xl font-bold tracking-tight text-ink">{{ auth.user?.name }}</h2>
            <p class="mt-1 text-sm text-mink/80">{{ auth.user?.email }}</p>
            
            <div class="mt-8 w-full border-t border-ink/5 pt-8">
              <button class="group flex w-full items-center justify-center gap-2 rounded-xl border border-ink/10 bg-white py-3.5 text-sm font-bold text-ink shadow-sm transition-all hover:bg-coral hover:border-coral hover:text-white active:scale-95" @click="logout">
                <LogOut class="h-4 w-4 transition-transform group-hover:-translate-x-1" stroke-width="2.5" />
                Sign Out
              </button>
            </div>
          </aside>
        </div>

        <!-- Right: Management Panels -->
        <div class="grid gap-8">
          
          <!-- Quick Links (Bento Grid) -->
          <div class="grid gap-4 sm:grid-cols-3">
            <RouterLink v-for="card in cards" :key="card.to" :to="card.to" class="group flex flex-col items-start justify-between rounded-[1.5rem] border border-white/60 bg-white/50 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/80 hover:shadow-md">
              <div class="mb-4 rounded-full bg-white p-3 shadow-sm transition-transform duration-300 group-hover:scale-110">
                <component :is="card.icon" class="text-ink" :size="22" stroke-width="2" />
              </div>
              <div>
                <h3 class="font-display text-xl font-bold text-ink">{{ card.title }}</h3>
                <p class="mt-1 text-xs text-mink/80">{{ card.copy }}</p>
              </div>
            </RouterLink>
          </div>

          <!-- Personal Details Form -->
          <div class="rounded-[2rem] border border-white/60 bg-white/50 p-6 shadow-sm backdrop-blur-xl sm:p-8">
            <div class="flex items-center justify-between border-b border-ink/5 pb-5">
              <div>
                <p class="text-[10px] font-black uppercase tracking-widest text-rosegold">Settings</p>
                <h2 class="mt-1 font-display text-2xl font-bold tracking-tight text-ink">Personal Details</h2>
              </div>
              <span v-if="savingProfile" class="flex items-center gap-2 text-xs font-bold text-mink">
                <Loader2 class="h-4 w-4 animate-spin" /> Saving
              </span>
            </div>

            <form class="mt-6 grid gap-5 sm:grid-cols-2" @submit.prevent="saveProfile">
              <div class="space-y-1.5">
                <label class="text-[11px] font-bold uppercase tracking-widest text-ink/70">Full Name</label>
                <input v-model="profileForm.name" class="w-full rounded-xl border border-white/50 bg-white/50 px-4 py-3.5 text-sm text-ink outline-none transition-all placeholder:text-mink/40 focus:border-rosegold/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,136,121,0.1)]" required />
              </div>
              <div class="space-y-1.5">
                <label class="text-[11px] font-bold uppercase tracking-widest text-ink/70">Phone Number</label>
                <input v-model="profileForm.phone" class="w-full rounded-xl border border-white/50 bg-white/50 px-4 py-3.5 text-sm text-ink outline-none transition-all placeholder:text-mink/40 focus:border-rosegold/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,136,121,0.1)]" />
              </div>
              <div class="space-y-1.5">
                <label class="text-[11px] font-bold uppercase tracking-widest text-ink/70">Telegram Username</label>
                <input v-model="profileForm.telegramUsername" class="w-full rounded-xl border border-white/50 bg-white/50 px-4 py-3.5 text-sm text-ink outline-none transition-all placeholder:text-mink/40 focus:border-rosegold/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,136,121,0.1)]" placeholder="@username" />
              </div>
              <div class="space-y-1.5">
                <label class="text-[11px] font-bold uppercase tracking-widest text-ink/70">Telegram Link</label>
                <input v-model="profileForm.telegramLink" class="w-full rounded-xl border border-white/50 bg-white/50 px-4 py-3.5 text-sm text-ink outline-none transition-all placeholder:text-mink/40 focus:border-rosegold/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,136,121,0.1)]" placeholder="t.me/username" />
              </div>
              
              <!-- Custom File Upload -->
              <div class="space-y-1.5 sm:col-span-2">
                <label class="text-[11px] font-bold uppercase tracking-widest text-ink/70">Profile Image</label>
                <div class="relative overflow-hidden rounded-xl border border-dashed border-ink/20 bg-white/40 py-5 text-center transition-colors hover:bg-white/80">
                  <div class="flex flex-col items-center gap-2 text-ink/60">
                    <Camera class="h-6 w-6" stroke-width="1.5" />
                    <span class="text-xs font-bold">Click or drag to upload new avatar</span>
                  </div>
                  <input class="absolute inset-0 cursor-pointer opacity-0" type="file" accept="image/*" @change="uploadProfileImage" />
                </div>
              </div>

              <div class="mt-2 sm:col-span-2">
                <button class="w-full rounded-xl bg-ink py-4 text-sm font-bold text-white transition-all hover:bg-ink/90 hover:shadow-lg active:scale-[0.98]" :disabled="savingProfile">
                  Save Changes
                </button>
              </div>
            </form>

            <div v-if="profileMessage" class="mt-5 rounded-xl border border-botanical/20 bg-botanical/5 p-4 text-sm font-medium text-botanical">
              {{ profileMessage }}
            </div>
          </div>

          <!-- Address Book -->
          <div class="rounded-[2rem] border border-white/60 bg-white/50 p-6 shadow-sm backdrop-blur-xl sm:p-8">
            <div class="border-b border-ink/5 pb-5">
              <p class="text-[10px] font-black uppercase tracking-widest text-rosegold">{{ $t('common.shipping') }}</p>
              <h2 class="mt-1 font-display text-2xl font-bold tracking-tight text-ink">Address Book</h2>
            </div>

            <!-- Existing Addresses -->
            <div v-if="auth.user?.addresses?.length" class="mt-6 grid gap-4 sm:grid-cols-2">
              <article v-for="address in auth.user.addresses" :key="address._id" class="relative overflow-hidden rounded-[1.5rem] bg-white p-5 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.05)]">
                <div class="mb-3 flex items-center justify-between border-b border-ink/5 pb-3">
                  <span class="rounded-full bg-ink/5 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-ink">{{ address.label || 'Saved' }}</span>
                  <button class="text-xs font-bold text-coral transition-colors hover:text-rosegold" @click="removeAddress(address._id)">Remove</button>
                </div>
                <p class="font-bold text-ink">{{ address.fullName }}</p>
                <p class="mt-0.5 text-xs text-mink/80">{{ address.phone }}</p>
                <p class="mt-3 text-sm leading-relaxed text-mink/90">
                  {{ address.street }}<br/>
                  {{ address.city }}, {{ address.province }} {{ address.postalCode }}<br/>
                  {{ address.country }}
                </p>
              </article>
            </div>

            <!-- Add New Address Form -->
            <form class="mt-8 grid gap-5 sm:grid-cols-2" @submit.prevent="addAddress">
              <h3 class="font-display text-lg font-bold text-ink sm:col-span-2">Add New Address</h3>
              
              <div class="space-y-1.5">
                <label class="text-[11px] font-bold uppercase tracking-widest text-ink/70">Label</label>
                <input v-model="addressForm.label" class="w-full rounded-xl border border-white/50 bg-white/50 px-4 py-3.5 text-sm text-ink outline-none transition-all placeholder:text-mink/40 focus:border-rosegold/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,136,121,0.1)]" placeholder="e.g. Home, Office" />
              </div>
              <div class="space-y-1.5">
                <label class="text-[11px] font-bold uppercase tracking-widest text-ink/70">Full Name</label>
                <input v-model="addressForm.fullName" class="w-full rounded-xl border border-white/50 bg-white/50 px-4 py-3.5 text-sm text-ink outline-none transition-all placeholder:text-mink/40 focus:border-rosegold/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,136,121,0.1)]" required />
              </div>
              <div class="space-y-1.5">
                <label class="text-[11px] font-bold uppercase tracking-widest text-ink/70">Phone</label>
                <input v-model="addressForm.phone" class="w-full rounded-xl border border-white/50 bg-white/50 px-4 py-3.5 text-sm text-ink outline-none transition-all placeholder:text-mink/40 focus:border-rosegold/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,136,121,0.1)]" required />
              </div>
              <div class="space-y-1.5">
                <label class="text-[11px] font-bold uppercase tracking-widest text-ink/70">City</label>
                <input v-model="addressForm.city" class="w-full rounded-xl border border-white/50 bg-white/50 px-4 py-3.5 text-sm text-ink outline-none transition-all placeholder:text-mink/40 focus:border-rosegold/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,136,121,0.1)]" required />
              </div>
              <div class="space-y-1.5 sm:col-span-2">
                <label class="text-[11px] font-bold uppercase tracking-widest text-ink/70">Street Address</label>
                <input v-model="addressForm.street" class="w-full rounded-xl border border-white/50 bg-white/50 px-4 py-3.5 text-sm text-ink outline-none transition-all placeholder:text-mink/40 focus:border-rosegold/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,136,121,0.1)]" required />
              </div>
              <div class="space-y-1.5">
                <label class="text-[11px] font-bold uppercase tracking-widest text-ink/70">Province</label>
                <input v-model="addressForm.province" class="w-full rounded-xl border border-white/50 bg-white/50 px-4 py-3.5 text-sm text-ink outline-none transition-all placeholder:text-mink/40 focus:border-rosegold/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,136,121,0.1)]" required />
              </div>
              <div class="space-y-1.5">
                <label class="text-[11px] font-bold uppercase tracking-widest text-ink/70">Country</label>
                <input v-model="addressForm.country" class="w-full rounded-xl border border-white/50 bg-white/50 px-4 py-3.5 text-sm text-ink outline-none transition-all placeholder:text-mink/40 focus:border-rosegold/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,136,121,0.1)]" required />
              </div>

              <div class="mt-2 sm:col-span-2">
                <button class="w-full rounded-xl border border-ink/10 bg-white py-4 text-sm font-bold text-ink shadow-sm transition-all hover:bg-gray-50 active:scale-[0.98]" :disabled="savingAddress">
                  Save New Address
                </button>
              </div>
            </form>

            <div v-if="addressMessage" class="mt-5 rounded-xl border border-botanical/20 bg-botanical/5 p-4 text-sm font-medium text-botanical">
              {{ addressMessage }}
            </div>
          </div>

          <!-- Recent Orders Widget -->
          <div class="rounded-[2rem] border border-white/60 bg-white/50 p-6 shadow-sm backdrop-blur-xl sm:p-8">
            <div class="flex flex-col justify-between gap-3 border-b border-ink/5 pb-5 sm:flex-row sm:items-end">
              <div>
                <p class="text-[10px] font-black uppercase tracking-widest text-rosegold">History</p>
                <h2 class="mt-1 font-display text-2xl font-bold tracking-tight text-ink">Recent Orders</h2>
              </div>
              <RouterLink to="/orders" class="text-xs font-bold uppercase tracking-widest text-ink transition-colors hover:text-rosegold">
                View All
              </RouterLink>
            </div>

            <div v-if="recentOrders.length" class="mt-6 grid gap-4">
              <article v-for="order in recentOrders" :key="order._id" class="flex flex-col justify-between gap-4 rounded-[1.5rem] bg-white p-5 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.05)] sm:flex-row sm:items-center">
                <div>
                  <p class="font-bold text-ink">Order #{{ (order.orderNumber || order._id).toString().slice(-8).toUpperCase() }}</p>
                  <p class="mt-0.5 text-xs text-mink/80">{{ new Date(order.createdAt).toLocaleDateString() }} · ${{ money(order.total) }}</p>
                  <div class="mt-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                    <span :class="order.payment?.status === 'paid' ? 'text-botanical' : 'text-coral'">
                      {{ order.payment?.status || 'pending' }}
                    </span>
                    <span class="text-ink/30">•</span>
                    <span class="text-mink/80 truncate max-w-[120px] sm:max-w-none">{{ addressLine(order.shippingAddress) }}</span>
                  </div>
                </div>
                
                <!-- Overlapping Thumbnails -->
                <div class="flex -space-x-3 sm:shrink-0">
                  <img
                    v-for="item in order.items.slice(0, 3)"
                    :key="`${order._id}-${item.product}`"
                    :src="item.image"
                    :alt="item.name"
                    class="h-12 w-12 rounded-full border-2 border-white bg-ink/5 object-cover"
                  />
                  <div v-if="order.items.length > 3" class="grid h-12 w-12 place-items-center rounded-full border-2 border-white bg-gray-100 text-xs font-bold text-ink">
                    +{{ order.items.length - 3 }}
                  </div>
                </div>
              </article>
            </div>
            <p v-else class="mt-6 text-sm text-mink/80">No order history yet.</p>
          </div>

          <!-- Recently Viewed (Optional Footer Content) -->
          <div class="rounded-[2rem] border border-white/60 bg-white/50 p-6 shadow-sm backdrop-blur-xl sm:p-8">
            <h2 class="mb-6 font-display text-2xl font-bold tracking-tight text-ink">Recently Viewed</h2>
            <div class="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
              <ProductCard v-for="product in catalog.products.slice(0, 3)" :key="product._id" :product="product" />
            </div>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, reactive, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { Camera, Heart, Loader2, LogOut, MapPin, PackageCheck } from 'lucide-vue-next';
import ProductCard from '../components/ProductCard.vue';
import { api } from '../services/api';
import { useAuthStore } from '../stores/auth';
import { useCatalogStore } from '../stores/catalog';
import { useNotificationStore } from '../stores/notifications';

const router = useRouter();
const auth = useAuthStore();
const catalog = useCatalogStore();
const notify = useNotificationStore();
const savingProfile = ref(false);
const savingAddress = ref(false);
const profileMessage = ref('');
const addressMessage = ref('');
const recentOrders = ref([]);
const fallbackAvatar = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80';

const profileForm = reactive({
  name: '',
  phone: '',
  telegramUsername: '',
  telegramLink: ''
});

const addressForm = reactive({
  label: 'Home',
  fullName: '',
  phone: '',
  street: '',
  city: 'Phnom Penh',
  province: 'Phnom Penh',
  postalCode: '',
  country: 'Cambodia'
});

const cards = [
  { title: 'Orders', copy: 'Track previous orders', to: '/orders', icon: PackageCheck },
  { title: 'Addresses', copy: 'Manage shipping info', to: '/profile', icon: MapPin },
  { title: 'Wishlist', copy: 'Save rituals for later', to: '/wishlist', icon: Heart }
];

function syncProfileForm() {
  profileForm.name = auth.user?.name || '';
  profileForm.phone = auth.user?.phone || '';
  profileForm.telegramUsername = auth.user?.telegram?.username || '';
  profileForm.telegramLink = auth.user?.telegram?.link || '';

  if (!addressForm.fullName) addressForm.fullName = auth.user?.name || '';
  if (!addressForm.phone) addressForm.phone = auth.user?.phone || '';
}

async function refreshMe() {
  await auth.fetchMe();
  syncProfileForm();
}

async function fetchRecentOrders() {
  const { data } = await api.get('/orders/mine');
  recentOrders.value = Array.isArray(data.orders) ? data.orders.slice(0, 3) : [];
}

async function saveProfile() {
  savingProfile.value = true;
  profileMessage.value = '';
  try {
    const { data } = await api.patch('/users/me', {
      name: profileForm.name,
      phone: profileForm.phone,
      telegram: {
        username: profileForm.telegramUsername,
        link: profileForm.telegramLink
      }
    });
    auth.setUser(data.user);
    profileMessage.value = 'Profile updated.';
    notify.success('Profile saved', 'Your contact and Telegram details were updated.');
  } finally {
    savingProfile.value = false;
  }
}

async function uploadProfileImage(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  savingProfile.value = true;
  profileMessage.value = '';
  try {
    const formData = new FormData();
    formData.append('image', file);
    formData.append('folder', 'glow-purity/profile');
    const uploadResponse = await api.post('/uploads/profile-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });

    const { data } = await api.patch('/users/me', {
      avatar: uploadResponse.data.image
    });
    auth.setUser(data.user);
    profileMessage.value = 'Profile image updated.';
    notify.success('Profile image saved', 'Your new image is now on your account.');
  } finally {
    savingProfile.value = false;
    event.target.value = '';
  }
}

async function addAddress() {
  savingAddress.value = true;
  addressMessage.value = '';
  try {
    await api.post('/users/me/addresses', addressForm);
    await refreshMe();
    addressMessage.value = 'Address added.';
    notify.success('Address added', 'The new delivery address was saved.');
    addressForm.label = 'Home';
    addressForm.street = '';
    addressForm.postalCode = '';
  } finally {
    savingAddress.value = false;
  }
}

async function removeAddress(addressId) {
  await api.delete(`/users/me/addresses/${addressId}`);
  await refreshMe();
  addressMessage.value = 'Address removed.';
  notify.success('Address removed', 'The delivery address was deleted.');
}

async function logout() {
  await auth.logout();
  router.push('/login');
}

watch(() => auth.user, syncProfileForm, { deep: true });

onMounted(async () => {
  await refreshMe();
  await fetchRecentOrders();
  if (!catalog.products.length) {
    await catalog.fetchProducts({ limit: 12 });
  }
});

function money(value) {
  return Number(value || 0).toFixed(2);
}

function addressLine(address = {}) {
  if (address.deliveryMode === 'duc') return `DUC ${address.roomNumber || ''}`.trim();
  return [address.street, address.city, address.province].filter(Boolean).join(', ') || 'No address';
}
</script>