<template>
  <div class="grid gap-6">
    <section class="grid gap-4 lg:grid-cols-4">
      <div class="admin-card p-5">
        <p class="text-xs font-black uppercase tracking-[0.18em] text-muted dark:text-white/50">Catalog</p>
        <p class="mt-3 text-3xl font-black">{{ metrics.total }}</p>
        <p class="mt-1 text-sm font-semibold text-muted dark:text-white/60">Total products</p>
      </div>
      <div class="admin-card p-5">
        <p class="text-xs font-black uppercase tracking-[0.18em] text-muted dark:text-white/50">Live</p>
        <p class="mt-3 text-3xl font-black text-sage">{{ metrics.active }}</p>
        <p class="mt-1 text-sm font-semibold text-muted dark:text-white/60">Visible in store</p>
      </div>
      <div class="admin-card p-5">
        <p class="text-xs font-black uppercase tracking-[0.18em] text-muted dark:text-white/50">{{ $t('common.inventory') }}</p>
        <p class="mt-3 text-3xl font-black text-coral">{{ metrics.lowStock }}</p>
        <p class="mt-1 text-sm font-semibold text-muted dark:text-white/60">Low stock items</p>
      </div>
      <div class="admin-card p-5">
        <p class="text-xs font-black uppercase tracking-[0.18em] text-muted dark:text-white/50">Sync</p>
        <p class="mt-3 text-3xl font-black">{{ lastSyncedLabel }}</p>
        <p class="mt-1 text-sm font-semibold text-muted dark:text-white/60">Auto refresh every 60s</p>
      </div>
    </section>

    <section class="grid gap-6 xl:grid-cols-[420px_1fr]">
      <form class="admin-card h-fit overflow-hidden" @submit.prevent="saveProduct">
        <div class="flex items-center justify-between gap-4 border-b border-rose/10 p-5 dark:border-white/10">
          <div>
            <p class="text-xs font-black uppercase tracking-[0.18em] text-rose dark:text-coral">
              {{ editingId ? 'Edit product' : 'New product' }}
            </p>
            <h2 class="mt-1 font-display text-3xl font-bold">{{ editingId ? 'Update catalog item' : 'Create catalog item' }}</h2>
          </div>
          <button v-if="editingId" class="grid h-11 w-11 place-items-center rounded-2xl bg-white text-graphite dark:bg-white/10 dark:text-white" type="button" aria-label="Cancel edit" @click="resetForm">
            <X :size="18" />
          </button>
        </div>

        <div class="grid gap-4 p-5">
          <label class="grid gap-2 text-sm font-bold">
            Product name
            <input v-model="form.name" class="admin-input" placeholder="Luminous Reset Essence" required />
          </label>

          <label class="grid gap-2 text-sm font-bold">{{ $t('common.category') }}<select v-model="form.category" class="admin-input" required>
              <option disabled value="">Select category</option>
              <option v-for="category in admin.categories" :key="category._id" :value="category._id">
                {{ category.name }}
              </option>
            </select>
          </label>

          <div class="grid gap-4 sm:grid-cols-2">
            <label class="grid gap-2 text-sm font-bold">{{ $t('common.price') }}<input v-model.number="form.price" class="admin-input" min="0" step="0.01" type="number" required />
            </label>
            <label class="grid gap-2 text-sm font-bold">
              Compare price
              <input v-model.number="form.oldPrice" class="admin-input" min="0" step="0.01" type="number" />
            </label>
          </div>

          <div class="grid gap-4 sm:grid-cols-2">
            <label class="grid gap-2 text-sm font-bold">{{ $t('common.stock') }}<input v-model.number="form.stock" class="admin-input" min="0" step="1" type="number" required />
            </label>
            <label class="grid gap-2 text-sm font-bold">{{ $t('common.status') }}<select v-model="form.status" class="admin-input">
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </label>
          </div>

          <div class="grid gap-4 sm:grid-cols-2">
            <label class="grid gap-2 text-sm font-bold">
              SKU
              <input v-model="form.sku" class="admin-input" placeholder="Optional" />
            </label>
            <label class="grid gap-2 text-sm font-bold">
              Badge
              <input v-model="form.badge" class="admin-input" placeholder="New, Live, Best" />
            </label>
          </div>

          <label class="grid gap-2 text-sm font-bold">
            Short card copy
            <textarea v-model="form.short" class="admin-input min-h-20" maxlength="220" placeholder="A tight storefront description."></textarea>
          </label>

          <label class="grid gap-2 text-sm font-bold">
            Full description
            <textarea v-model="form.description" class="admin-input min-h-28" placeholder="Full product story and usage details." required></textarea>
          </label>

          <label class="grid gap-2 text-sm font-bold">
            Ingredients
            <input v-model="form.ingredients" class="admin-input" placeholder="Niacinamide, Peptides, Centella" />
          </label>

          <div class="grid gap-3">
            <label class="grid gap-2 text-sm font-bold">
              Image URL
              <input v-model="form.image" class="admin-input" placeholder="https://..." />
            </label>
            <label class="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-rose/30 bg-white/70 p-4 text-sm font-black transition hover:border-coral hover:text-coral dark:border-white/10 dark:bg-white/5">
              <ImagePlus :size="18" />
              Upload product image
              <input ref="fileInput" class="hidden" type="file" accept="image/*" @change="onFileChange" />
            </label>
            <img v-if="previewImage" :src="previewImage" alt="Product preview" class="h-44 w-full rounded-2xl object-cover" />
          </div>

          <div class="grid gap-3 rounded-2xl border border-rose/10 bg-white/70 p-4 text-sm font-bold dark:border-white/10 dark:bg-white/5">
            <label class="flex items-center gap-3">
              <input v-model="form.isBestSeller" type="checkbox" />
              Best seller
            </label>
            <label class="flex items-center gap-3">
              <input v-model="form.isNewArrival" type="checkbox" />
              New arrival
            </label>
          </div>

          <p v-if="message" class="rounded-2xl bg-sage/15 p-3 text-sm font-bold text-sage">{{ message }}</p>
          <p v-if="error" class="rounded-2xl bg-coral/15 p-3 text-sm font-bold text-coral">{{ error }}</p>

          <button class="admin-btn w-full" :disabled="saving">
            <LoaderCircle v-if="saving" class="animate-spin" :size="18" />
            <Save v-else :size="18" />
            {{ saving ? 'Saving...' : editingId ? 'Update product' : 'Create product' }}
          </button>
        </div>
      </form>

      <div class="grid gap-4">
        <div class="admin-card p-5">
          <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.18em] text-rose dark:text-coral">Live CRUD</p>
              <h2 class="mt-1 font-display text-3xl font-bold">Products workspace</h2>
              <p class="mt-1 text-sm text-muted dark:text-white/60">Create, edit, archive, and restore products without leaving this screen.</p>
            </div>
            <button class="admin-btn" type="button" :disabled="admin.loading" @click="refreshProducts">
              <RefreshCw :class="{ 'animate-spin': admin.loading }" :size="18" />
              Refresh
            </button>
          </div>

          <div class="mt-5 grid gap-3 lg:grid-cols-[1fr_170px_170px]">
            <label class="relative block">
              <Search class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" :size="18" />
              <input v-model="filters.search" class="admin-input pl-10" placeholder="Search name, SKU, category" />
            </label>
            <select v-model="filters.status" class="admin-input">
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="draft">Draft</option>
              <option value="archived">Archived</option>
            </select>
            <select v-model="filters.category" class="admin-input">
              <option value="all">All categories</option>
              <option v-for="category in admin.categories" :key="category._id" :value="category.name">
                {{ category.name }}
              </option>
            </select>
          </div>
        </div>

        <div v-if="!filteredProducts.length" class="admin-card grid min-h-72 place-items-center p-8 text-center">
          <div>
            <PackageOpen class="mx-auto text-muted" :size="42" />
            <h3 class="mt-4 font-display text-3xl font-bold">No products found</h3>
            <p class="mt-2 text-sm text-muted dark:text-white/60">Adjust filters or create a new product from the form.</p>
          </div>
        </div>

        <div v-else class="grid gap-4">
          <article
            v-for="product in filteredProducts"
            :key="product._id"
            class="admin-card grid overflow-hidden lg:grid-cols-[150px_1fr_auto]"
          >
            <img :src="product.image || fallbackImage" :alt="product.name" class="h-44 w-full object-cover lg:h-full" />
            <div class="grid gap-4 p-5">
              <div class="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="rounded-full px-3 py-1 text-xs font-black" :class="statusClass(product.status)">
                      {{ product.status }}
                    </span>
                    <span v-if="product.isBestSeller" class="rounded-full bg-graphite px-3 py-1 text-xs font-black text-panel dark:bg-coral">Best seller</span>
                    <span v-if="product.isNewArrival" class="rounded-full bg-sage/15 px-3 py-1 text-xs font-black text-sage">New arrival</span>
                  </div>
                  <h3 class="mt-3 text-xl font-black">{{ product.name }}</h3>
                  <p class="mt-1 line-clamp-2 text-sm text-muted dark:text-white/60">{{ product.short || product.description }}</p>
                </div>
                <div class="text-right">
                  <p v-if="product.hasPromotion" class="text-xs font-black uppercase tracking-[0.14em] text-coral">
                    {{ product.promotion?.badgeText }}
                  </p>
                  <p class="text-2xl font-black">${{ (product.salePrice || product.price).toFixed(2) }}</p>
                  <p v-if="product.hasPromotion" class="text-sm font-bold text-muted line-through dark:text-white/50">
                    ${{ product.originalPrice.toFixed(2) }}
                  </p>
                </div>
              </div>

              <div class="grid gap-3 text-sm font-bold sm:grid-cols-3">
                <div class="rounded-2xl bg-white/70 p-3 dark:bg-white/5">
                  <p class="text-xs uppercase tracking-[0.14em] text-muted dark:text-white/50">{{ $t('common.category') }}</p>
                  <p class="mt-1">{{ product.category }}</p>
                </div>
                <div class="rounded-2xl bg-white/70 p-3 dark:bg-white/5">
                  <p class="text-xs uppercase tracking-[0.14em] text-muted dark:text-white/50">{{ $t('common.stock') }}</p>
                  <p class="mt-1" :class="product.stock <= 5 ? 'text-coral' : ''">{{ product.stock }} units</p>
                </div>
                <div class="rounded-2xl bg-white/70 p-3 dark:bg-white/5">
                  <p class="text-xs uppercase tracking-[0.14em] text-muted dark:text-white/50">SKU</p>
                  <p class="mt-1 truncate">{{ product.sku || 'Not set' }}</p>
                </div>
              </div>
            </div>

            <div class="flex gap-2 border-t border-rose/10 p-4 dark:border-white/10 lg:w-36 lg:flex-col lg:border-l lg:border-t-0">
              <button class="grid h-11 flex-1 place-items-center rounded-2xl bg-white text-graphite transition hover:text-coral dark:bg-white/10 dark:text-white" type="button" aria-label="Edit product" @click="startEdit(product)">
                <Pencil :size="18" />
              </button>
              <button
                v-if="product.status !== 'Archived'"
                class="grid h-11 flex-1 place-items-center rounded-2xl bg-coral/15 text-coral transition hover:bg-coral hover:text-white"
                type="button"
                aria-label="Delete product"
                @click="archiveProduct(product)"
              >
                <Trash2 :size="18" />
              </button>
              <button
                v-else
                class="grid h-11 flex-1 place-items-center rounded-2xl bg-sage/15 text-sage transition hover:bg-sage hover:text-white"
                type="button"
                aria-label="Restore product"
                @click="restoreProduct(product)"
              >
                <RotateCcw :size="18" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue';
import {
  ImagePlus,
  LoaderCircle,
  PackageOpen,
  Pencil,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Trash2,
  X
} from 'lucide-vue-next';
import { api } from '../services/api';
import { useAdminStore } from '../stores/admin';

const admin = useAdminStore();
const selectedFile = ref(null);
const selectedPreview = ref('');
const fileInput = ref(null);
const saving = ref(false);
const message = ref('');
const error = ref('');
const editingId = ref('');
const lastSyncedAt = ref(null);
const refreshTimer = ref(null);
const fallbackImage = 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=85';
const filters = reactive({
  search: '',
  status: 'all',
  category: 'all'
});
const initialForm = {
  name: '',
  category: '',
  short: '',
  description: '',
  price: 0,
  oldPrice: '',
  stock: 0,
  sku: '',
  badge: '',
  ingredients: '',
  image: '',
  status: 'active',
  isBestSeller: false,
  isNewArrival: false
};
const form = reactive({ ...initialForm });

const previewImage = computed(() => selectedPreview.value || form.image);
const metrics = computed(() => ({
  total: admin.products.length,
  active: admin.products.filter((product) => product.status === 'Active').length,
  lowStock: admin.products.filter((product) => product.status === 'Active' && product.stock <= 5).length
}));
const lastSyncedLabel = computed(() => {
  if (!lastSyncedAt.value) return 'Now';
  return lastSyncedAt.value.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
});
const filteredProducts = computed(() => {
  const search = filters.search.trim().toLowerCase();
  return admin.products.filter((product) => {
    const matchesSearch =
      !search ||
      [product.name, product.sku, product.category, product.description]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(search));
    const matchesStatus = filters.status === 'all' || product.status.toLowerCase() === filters.status;
    const matchesCategory = filters.category === 'all' || product.category === filters.category;
    return matchesSearch && matchesStatus && matchesCategory;
  });
});

onMounted(async () => {
  await refreshProducts();
  await admin.fetchCategories();
  refreshTimer.value = setInterval(refreshProducts, 60000);
});

onUnmounted(() => {
  if (refreshTimer.value) clearInterval(refreshTimer.value);
  if (selectedPreview.value) URL.revokeObjectURL(selectedPreview.value);
});

function onFileChange(event) {
  if (selectedPreview.value) URL.revokeObjectURL(selectedPreview.value);
  selectedFile.value = event.target.files?.[0] || null;
  selectedPreview.value = selectedFile.value ? URL.createObjectURL(selectedFile.value) : '';
}

async function uploadImage() {
  if (!selectedFile.value) return null;
  const payload = new FormData();
  payload.append('image', selectedFile.value);
  payload.append('folder', 'glow-purity/products');
  const { data } = await api.post('/uploads/image', payload, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return data.image;
}

function buildPayload(image) {
  return {
    name: form.name.trim(),
    category: form.category,
    short: form.short.trim(),
    description: form.description.trim(),
    price: Number(form.price),
    oldPrice: form.oldPrice === '' || form.oldPrice === null ? null : Number(form.oldPrice),
    stock: Number(form.stock),
    sku: form.sku.trim() || undefined,
    badge: form.badge.trim(),
    ingredients: form.ingredients,
    image,
    images: [{ url: image, alt: form.name.trim() }],
    gallery: [image],
    status: form.status,
    isBestSeller: form.isBestSeller,
    isNewArrival: form.isNewArrival
  };
}

async function saveProduct() {
  saving.value = true;
  message.value = '';
  error.value = '';
  try {
    const uploaded = await uploadImage();
    const image = uploaded?.url || form.image.trim();
    if (!image) throw new Error('Add an image URL or upload an image file.');

    const payload = buildPayload(image);
    if (editingId.value) {
      await admin.updateProduct(editingId.value, payload);
      message.value = 'Product updated in the catalog.';
    } else {
      await admin.addProduct(payload);
      message.value = 'Product created and synced to the storefront.';
    }

    resetForm();
    await refreshProducts();
  } catch (err) {
    error.value = err.message || 'Could not save product.';
  } finally {
    saving.value = false;
  }
}

function startEdit(product) {
  editingId.value = product._id;
  Object.assign(form, {
    name: product.name || '',
    category: product.categoryId || '',
    short: product.short || '',
    description: product.description || '',
    price: product.price || 0,
    oldPrice: product.oldPrice || '',
    stock: product.stock || 0,
    sku: product.sku || '',
    badge: product.badge || '',
    ingredients: Array.isArray(product.ingredients) ? product.ingredients.join(', ') : '',
    image: product.image || '',
    status: String(product.status || 'Active').toLowerCase(),
    isBestSeller: Boolean(product.isBestSeller),
    isNewArrival: Boolean(product.isNewArrival)
  });
  selectedFile.value = null;
  if (selectedPreview.value) URL.revokeObjectURL(selectedPreview.value);
  selectedPreview.value = '';
  if (fileInput.value) fileInput.value.value = '';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetForm() {
  Object.assign(form, initialForm);
  editingId.value = '';
  selectedFile.value = null;
  if (selectedPreview.value) URL.revokeObjectURL(selectedPreview.value);
  selectedPreview.value = '';
  if (fileInput.value) fileInput.value.value = '';
}

async function archiveProduct(product) {
  if (!window.confirm(`Delete ${product.name} from the storefront?`)) return;
  error.value = '';
  message.value = '';
  try {
    await admin.archiveProduct(product._id);
    message.value = 'Product removed from the storefront.';
    await refreshProducts();
  } catch (err) {
    error.value = err.message || 'Could not delete product.';
  }
}

async function restoreProduct(product) {
  error.value = '';
  message.value = '';
  try {
    await admin.restoreProduct(product._id);
    message.value = 'Product restored to the storefront.';
    await refreshProducts();
  } catch (err) {
    error.value = err.message || 'Could not restore product.';
  }
}

async function refreshProducts() {
  await admin.fetchProducts();
  lastSyncedAt.value = new Date();
}

function statusClass(status) {
  if (status === 'Active') return 'bg-sage/15 text-sage';
  if (status === 'Draft') return 'bg-rose/15 text-rose';
  return 'bg-coral/15 text-coral';
}
</script>
