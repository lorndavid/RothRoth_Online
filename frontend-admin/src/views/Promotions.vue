<template>
  <div class="grid gap-6">
    <section class="grid gap-4 lg:grid-cols-4">
      <div class="admin-card p-5">
        <p class="text-xs font-black uppercase tracking-[0.18em] text-muted dark:text-white/50">{{ $t('common.promotions') }}</p>
        <p class="mt-3 text-3xl font-black">{{ admin.promotions.length }}</p>
        <p class="mt-1 text-sm font-semibold text-muted dark:text-white/60">Total campaigns</p>
      </div>
      <div class="admin-card p-5">
        <p class="text-xs font-black uppercase tracking-[0.18em] text-muted dark:text-white/50">Live now</p>
        <p class="mt-3 text-3xl font-black text-sage">{{ livePromotions.length }}</p>
        <p class="mt-1 text-sm font-semibold text-muted dark:text-white/60">Visible to users</p>
      </div>
      <div class="admin-card p-5">
        <p class="text-xs font-black uppercase tracking-[0.18em] text-muted dark:text-white/50">Product deals</p>
        <p class="mt-3 text-3xl font-black text-coral">{{ productPromotionCount }}</p>
        <p class="mt-1 text-sm font-semibold text-muted dark:text-white/60">Targeted items</p>
      </div>
      <div class="admin-card p-5">
        <p class="text-xs font-black uppercase tracking-[0.18em] text-muted dark:text-white/50">Festival</p>
        <p class="mt-3 text-2xl font-black">{{ nextFestival?.name || 'Ready' }}</p>
        <p class="mt-1 text-sm font-semibold text-muted dark:text-white/60">Cambodia calendar presets</p>
      </div>
    </section>

    <section class="grid gap-6 xl:grid-cols-[420px_1fr]">
      <form class="admin-card h-fit overflow-hidden" @submit.prevent="savePromotion">
        <div class="flex items-center justify-between gap-4 border-b border-rose/10 p-5 dark:border-white/10">
          <div>
            <p class="text-xs font-black uppercase tracking-[0.18em] text-rose dark:text-coral">
              {{ editingId ? 'Edit promotion' : 'New promotion' }}
            </p>
            <h2 class="mt-1 font-display text-3xl font-bold">{{ editingId ? 'Update campaign' : 'Build campaign' }}</h2>
          </div>
          <button v-if="editingId" class="grid h-11 w-11 place-items-center rounded-2xl bg-white text-graphite dark:bg-white/10 dark:text-white" type="button" aria-label="Cancel edit" @click="resetForm">
            <X :size="18" />
          </button>
        </div>

        <div class="grid gap-4 p-5">
          <label class="grid gap-2 text-sm font-bold">
            Promotion title
            <input v-model="form.title" class="admin-input" placeholder="Khmer New Year glow sale" required />
          </label>

          <label class="grid gap-2 text-sm font-bold">
            Description
            <textarea v-model="form.description" class="admin-input min-h-20" placeholder="Short internal or storefront note."></textarea>
          </label>

          <div class="grid gap-3 rounded-2xl border border-rose/10 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5">
            <p class="text-xs font-black uppercase tracking-[0.16em] text-muted dark:text-white/50">Cambodia festival preset</p>
            <div class="grid gap-2 sm:grid-cols-2">
              <button
                v-for="festival in festivals"
                :key="festival.name"
                class="rounded-2xl bg-white px-3 py-2 text-left text-sm font-black transition hover:text-coral dark:bg-white/10"
                type="button"
                @click="applyFestival(festival)"
              >
                {{ festival.name }}
              </button>
            </div>
          </div>

          <div class="grid gap-4 sm:grid-cols-2">
            <label class="grid gap-2 text-sm font-bold">
              Discount type
              <select v-model="form.discountType" class="admin-input">
                <option value="percentage">Percentage</option>
                <option value="fixed">Fixed USD</option>
              </select>
            </label>
            <label class="grid gap-2 text-sm font-bold">
              Value
              <input v-model.number="form.value" class="admin-input" min="0" step="0.01" type="number" required />
            </label>
          </div>

          <div class="grid gap-4 sm:grid-cols-2">
            <label class="grid gap-2 text-sm font-bold">
              Start date
              <input v-model="form.startsAt" class="admin-input" type="datetime-local" required />
            </label>
            <label class="grid gap-2 text-sm font-bold">
              End date
              <input v-model="form.endsAt" class="admin-input" type="datetime-local" required />
            </label>
          </div>

          <div class="grid gap-4 sm:grid-cols-2">
            <label class="grid gap-2 text-sm font-bold">
              Festival name
              <input v-model="form.festivalName" class="admin-input" placeholder="Khmer New Year" />
            </label>
            <label class="grid gap-2 text-sm font-bold">
              Badge text
              <input v-model="form.badgeText" class="admin-input" placeholder="20% OFF" />
            </label>
          </div>

          <label class="grid gap-2 text-sm font-bold">
            Promotion scope
            <select v-model="form.scope" class="admin-input">
              <option value="products">Selected products</option>
              <option value="category">One category</option>
              <option value="all">All live products</option>
            </select>
          </label>

          <label v-if="form.scope === 'category'" class="grid gap-2 text-sm font-bold">{{ $t('common.category') }}<select v-model="form.category" class="admin-input">
              <option disabled value="">Select category</option>
              <option v-for="category in admin.categories" :key="category._id" :value="category._id">
                {{ category.name }}
              </option>
            </select>
          </label>

          <label v-if="form.scope === 'products'" class="grid gap-2 text-sm font-bold">{{ $t('common.products') }}<select v-model="form.products" class="admin-input min-h-40" multiple>
              <option v-for="product in admin.products" :key="product._id" :value="product._id">
                {{ product.name }} - ${{ product.price.toFixed(2) }}
              </option>
            </select>
          </label>

          <label class="flex items-center gap-3 rounded-2xl border border-rose/10 bg-white/70 p-4 text-sm font-bold dark:border-white/10 dark:bg-white/5">
            <input v-model="form.active" type="checkbox" />
            Active promotion
          </label>

          <p v-if="error" class="rounded-2xl bg-coral/15 p-3 text-sm font-bold text-coral">{{ error }}</p>

          <button class="admin-btn w-full" :disabled="saving">
            <LoaderCircle v-if="saving" class="animate-spin" :size="18" />
            <Save v-else :size="18" />
            {{ saving ? 'Saving...' : editingId ? 'Update promotion' : 'Create promotion' }}
          </button>
        </div>
      </form>

      <div class="grid gap-4">
        <div class="admin-card flex flex-col justify-between gap-4 p-5 lg:flex-row lg:items-center">
          <div>
            <p class="text-xs font-black uppercase tracking-[0.18em] text-rose dark:text-coral">Storefront pricing</p>
            <h2 class="mt-1 font-display text-3xl font-bold">Promotion manager</h2>
            <p class="mt-1 text-sm text-muted dark:text-white/60">Discounts apply to product cards, details, carts, checkout, and saved order items.</p>
          </div>
          <button class="admin-btn" type="button" @click="refresh">
            <RefreshCw :size="18" />
            Refresh
          </button>
        </div>

        <article v-for="promotion in sortedPromotions" :key="promotion._id" class="admin-card overflow-hidden">
          <div class="grid gap-4 p-5 lg:grid-cols-[1fr_auto]">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="rounded-full px-3 py-1 text-xs font-black" :class="isLive(promotion) ? 'bg-sage/15 text-sage' : 'bg-rose/15 text-rose'">
                  {{ isLive(promotion) ? 'Live' : promotion.active ? 'Scheduled' : 'Off' }}
                </span>
                <span class="rounded-full bg-coral/15 px-3 py-1 text-xs font-black text-coral">{{ promotion.badgeText }}</span>
                <span class="rounded-full bg-white px-3 py-1 text-xs font-black dark:bg-white/10">{{ promotion.scope }}</span>
              </div>
              <h3 class="mt-3 text-2xl font-black">{{ promotion.title }}</h3>
              <p class="mt-1 text-sm text-muted dark:text-white/60">{{ promotion.description || promotion.festivalName || 'No description' }}</p>
            </div>
            <p class="text-left text-4xl font-black lg:text-right">
              {{ promotion.discountType === 'percentage' ? `${promotion.value}%` : `$${promotion.value}` }}
            </p>
          </div>

          <div class="grid gap-3 border-t border-rose/10 p-5 text-sm dark:border-white/10 lg:grid-cols-[1fr_1fr_auto]">
            <div class="rounded-2xl bg-white/70 p-4 dark:bg-white/5">
              <p class="text-xs font-black uppercase tracking-[0.16em] text-muted dark:text-white/50">Schedule</p>
              <p class="mt-1 font-bold">{{ formatDate(promotion.startsAt) }} to {{ formatDate(promotion.endsAt) }}</p>
            </div>
            <div class="rounded-2xl bg-white/70 p-4 dark:bg-white/5">
              <p class="text-xs font-black uppercase tracking-[0.16em] text-muted dark:text-white/50">Targets</p>
              <p class="mt-1 font-bold">{{ targetLabel(promotion) }}</p>
            </div>
            <div class="flex gap-2 lg:flex-col">
              <button class="grid h-11 flex-1 place-items-center rounded-2xl bg-white text-graphite transition hover:text-coral dark:bg-white/10 dark:text-white" type="button" aria-label="Edit promotion" @click="startEdit(promotion)">
                <Pencil :size="18" />
              </button>
              <button class="grid h-11 flex-1 place-items-center rounded-2xl bg-coral/15 text-coral transition hover:bg-coral hover:text-white" type="button" aria-label="Delete promotion" @click="deletePromotion(promotion)">
                <Trash2 :size="18" />
              </button>
            </div>
          </div>
        </article>

        <div v-if="!admin.promotions.length" class="admin-card grid min-h-64 place-items-center p-8 text-center">
          <div>
            <BadgePercent class="mx-auto text-muted" :size="42" />
            <h3 class="mt-4 font-display text-3xl font-bold">No promotions yet</h3>
            <p class="mt-2 text-sm text-muted dark:text-white/60">Create one and the storefront pricing will update automatically.</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import {
  BadgePercent,
  LoaderCircle,
  Pencil,
  RefreshCw,
  Save,
  Trash2,
  X
} from 'lucide-vue-next';
import { api } from '../services/api';
import { useAdminStore } from '../stores/admin';

const admin = useAdminStore();
const saving = ref(false);
const editingId = ref('');
const error = ref('');
const festivals = ref([]);
const form = reactive(defaultForm());

const sortedPromotions = computed(() =>
  [...admin.promotions].sort((a, b) => new Date(b.startsAt) - new Date(a.startsAt))
);
const livePromotions = computed(() => admin.promotions.filter((promotion) => isLive(promotion)));
const productPromotionCount = computed(() =>
  admin.promotions.reduce((sum, promotion) => sum + (promotion.scope === 'products' ? promotion.products?.length || 0 : 0), 0)
);
const nextFestival = computed(() => festivals.value.find((festival) => new Date(festival.endsAt) >= new Date()));

function defaultForm() {
  const startsAt = new Date();
  startsAt.setMinutes(0, 0, 0);
  const endsAt = new Date(startsAt);
  endsAt.setDate(endsAt.getDate() + 7);
  return {
    title: '',
    description: '',
    festivalName: '',
    badgeText: '',
    discountType: 'percentage',
    value: 10,
    scope: 'products',
    category: '',
    products: [],
    startsAt: toDatetimeLocal(startsAt),
    endsAt: toDatetimeLocal(endsAt),
    active: true
  };
}

function toDatetimeLocal(date) {
  const value = new Date(date);
  value.setMinutes(value.getMinutes() - value.getTimezoneOffset());
  return value.toISOString().slice(0, 16);
}

function toIso(value) {
  return new Date(value).toISOString();
}

function resetForm() {
  Object.assign(form, defaultForm());
  editingId.value = '';
  error.value = '';
}

function applyFestival(festival) {
  form.festivalName = festival.name;
  form.title = form.title || `${festival.name} promotion`;
  form.description = form.description || `Festival campaign for ${festival.name}.`;
  form.startsAt = toDatetimeLocal(festival.startsAt);
  form.endsAt = toDatetimeLocal(festival.endsAt);
}

function payload() {
  return {
    ...form,
    startsAt: toIso(form.startsAt),
    endsAt: toIso(form.endsAt),
    products: form.scope === 'products' ? form.products : [],
    category: form.scope === 'category' ? form.category : undefined,
    value: Number(form.value || 0)
  };
}

async function savePromotion() {
  saving.value = true;
  error.value = '';
  try {
    if (editingId.value) await admin.updatePromotion(editingId.value, payload());
    else await admin.addPromotion(payload());
    resetForm();
    await refresh();
  } catch (err) {
    error.value = err.message || 'Could not save promotion.';
  } finally {
    saving.value = false;
  }
}

function startEdit(promotion) {
  editingId.value = promotion._id;
  Object.assign(form, {
    title: promotion.title || '',
    description: promotion.description || '',
    festivalName: promotion.festivalName || '',
    badgeText: promotion.badgeText || '',
    discountType: promotion.discountType || 'percentage',
    value: Number(promotion.value || 0),
    scope: promotion.scope || 'products',
    category: promotion.category?._id || promotion.category || '',
    products: Array.isArray(promotion.products)
      ? promotion.products.map((product) => product._id || product)
      : [],
    startsAt: toDatetimeLocal(promotion.startsAt),
    endsAt: toDatetimeLocal(promotion.endsAt),
    active: promotion.active !== false
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function deletePromotion(promotion) {
  if (!window.confirm(`Delete ${promotion.title}?`)) return;
  await admin.deletePromotion(promotion._id);
  await refresh();
}

async function refresh() {
  await Promise.all([admin.fetchPromotions(), admin.fetchProducts(), admin.fetchCategories()]);
}

async function fetchFestivals() {
  const { data } = await api.get('/promotions/festivals/cambodia', {
    params: { year: new Date().getFullYear() }
  });
  festivals.value = data.festivals || [];
}

function isLive(promotion) {
  const now = new Date();
  return promotion.active !== false && new Date(promotion.startsAt) <= now && new Date(promotion.endsAt) >= now;
}

function formatDate(value) {
  return new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

function targetLabel(promotion) {
  if (promotion.scope === 'all') return 'All live products';
  if (promotion.scope === 'category') return promotion.category?.name || 'Selected category';
  const count = promotion.products?.length || 0;
  return `${count} product${count === 1 ? '' : 's'}`;
}

onMounted(async () => {
  await refresh();
  await fetchFestivals();
});
</script>
