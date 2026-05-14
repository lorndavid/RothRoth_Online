<template>
  <div class="grid gap-6 xl:grid-cols-[390px_1fr]">
    <form class="admin-card h-fit overflow-hidden" @submit.prevent="saveCategory">
      <div class="flex items-center justify-between gap-4 border-b border-rose/10 p-5 dark:border-white/10">
        <div>
          <p class="text-xs font-black uppercase tracking-[0.18em] text-rose dark:text-coral">
            {{ editingId ? 'Edit category' : 'New category' }}
          </p>
          <h2 class="mt-1 font-display text-3xl font-bold">{{ editingId ? 'Update collection' : 'Create collection' }}</h2>
        </div>
        <button v-if="editingId" class="grid h-11 w-11 place-items-center rounded-2xl bg-white dark:bg-white/10" type="button" aria-label="Cancel edit" @click="resetForm">
          <X :size="18" />
        </button>
      </div>

      <div class="grid gap-4 p-5">
        <label class="grid gap-2 text-sm font-bold">
          Category name
          <input v-model="form.name" class="admin-input" placeholder="Body Care" required />
        </label>

        <label class="grid gap-2 text-sm font-bold">
          Description
          <textarea v-model="form.description" class="admin-input min-h-28" placeholder="Short customer-facing collection description."></textarea>
        </label>

        <div class="grid gap-4 sm:grid-cols-2">
          <label class="grid gap-2 text-sm font-bold">
            Sort order
            <input v-model.number="form.sortOrder" class="admin-input" min="0" step="1" type="number" />
          </label>
          <label class="grid content-end gap-2 rounded-2xl border border-rose/10 bg-white/70 p-4 text-sm font-bold dark:border-white/10 dark:bg-white/5">
            <span class="flex items-center gap-3">
              <input v-model="form.isFeatured" type="checkbox" />
              Featured
            </span>
          </label>
        </div>

        <label class="grid gap-2 text-sm font-bold">
          Image URL
          <input v-model="form.imageUrl" class="admin-input" placeholder="https://..." />
        </label>

        <label class="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-rose/30 bg-white/70 p-4 text-sm font-black transition hover:border-coral hover:text-coral dark:border-white/10 dark:bg-white/5">
          <ImagePlus :size="18" />
          Upload category image
          <input ref="fileInput" class="hidden" type="file" accept="image/*" @change="onFileChange" />
        </label>

        <img v-if="previewImage" :src="previewImage" alt="Category preview" class="h-44 w-full rounded-2xl object-cover" />

        <p v-if="message" class="rounded-2xl bg-sage/15 p-3 text-sm font-bold text-sage">{{ message }}</p>
        <p v-if="error" class="rounded-2xl bg-coral/15 p-3 text-sm font-bold text-coral">{{ error }}</p>

        <button class="admin-btn w-full" :disabled="saving">
          <LoaderCircle v-if="saving" class="animate-spin" :size="18" />
          <Save v-else :size="18" />
          {{ saving ? 'Saving...' : editingId ? 'Update category' : 'Create category' }}
        </button>
      </div>
    </form>

    <section class="grid gap-4">
      <div class="admin-card p-5">
        <div class="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p class="text-xs font-black uppercase tracking-[0.18em] text-rose dark:text-coral">Merchandising</p>
            <h2 class="mt-1 font-display text-3xl font-bold">Category manager</h2>
            <p class="mt-1 text-sm text-muted dark:text-white/60">
              New categories appear in the product form immediately, so you can create a category and add products to it.
            </p>
          </div>
          <button class="admin-btn" type="button" :disabled="loading" @click="refresh">
            <RefreshCw :class="{ 'animate-spin': loading }" :size="18" />
            Refresh
          </button>
        </div>
      </div>

      <div class="grid gap-4 lg:grid-cols-2">
        <article v-for="category in sortedCategories" :key="category._id" class="admin-card overflow-hidden">
          <img :src="category.image?.url || fallbackImage" :alt="category.name" class="h-44 w-full object-cover" />
          <div class="grid gap-4 p-5">
            <div class="flex items-start justify-between gap-4">
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <span v-if="category.isFeatured" class="rounded-full bg-sage/15 px-3 py-1 text-xs font-black text-sage">Featured</span>
                  <span class="rounded-full bg-rose/15 px-3 py-1 text-xs font-black text-rose">Order {{ category.sortOrder || 0 }}</span>
                </div>
                <h3 class="mt-3 font-display text-3xl font-bold">{{ category.name }}</h3>
                <p class="mt-1 text-xs font-black uppercase tracking-[0.18em] text-muted dark:text-white/50">{{ category.slug }}</p>
              </div>
              <div class="rounded-2xl bg-white/70 px-4 py-3 text-right dark:bg-white/5">
                <p class="text-2xl font-black">{{ productCount(category._id) }}</p>
                <p class="text-xs font-bold uppercase tracking-[0.14em] text-muted dark:text-white/50">{{ $t('common.products') }}</p>
              </div>
            </div>

            <p class="line-clamp-2 text-sm leading-6 text-muted dark:text-white/60">
              {{ category.description || 'No category description yet.' }}
            </p>

            <div class="flex gap-2">
              <button class="admin-btn flex-1" type="button" @click="startEdit(category)">
                <Pencil :size="18" />{{ $t('common.edit') }}</button>
              <button
                class="grid h-11 w-11 place-items-center rounded-2xl bg-coral/15 text-coral transition hover:bg-coral hover:text-white"
                type="button"
                aria-label="Delete category"
                @click="deleteCategory(category)"
              >
                <Trash2 :size="18" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue';
import { ImagePlus, LoaderCircle, Pencil, RefreshCw, Save, Trash2, X } from 'lucide-vue-next';
import { api } from '../services/api';
import { useAdminStore } from '../stores/admin';

const admin = useAdminStore();
const fileInput = ref(null);
const selectedFile = ref(null);
const selectedPreview = ref('');
const editingId = ref('');
const saving = ref(false);
const loading = ref(false);
const message = ref('');
const error = ref('');
const fallbackImage = 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85';
const initialForm = {
  name: '',
  description: '',
  sortOrder: 0,
  imageUrl: '',
  isFeatured: false
};
const form = reactive({ ...initialForm });

const previewImage = computed(() => selectedPreview.value || form.imageUrl);
const sortedCategories = computed(() =>
  [...admin.categories].sort(
    (a, b) => Number(a.sortOrder || 0) - Number(b.sortOrder || 0) || a.name.localeCompare(b.name)
  )
);

onMounted(refresh);

onUnmounted(() => {
  if (selectedPreview.value) URL.revokeObjectURL(selectedPreview.value);
});

function productCount(categoryId) {
  return admin.products.filter((product) => product.categoryId === categoryId && product.status !== 'Archived').length;
}

function onFileChange(event) {
  if (selectedPreview.value) URL.revokeObjectURL(selectedPreview.value);
  selectedFile.value = event.target.files?.[0] || null;
  selectedPreview.value = selectedFile.value ? URL.createObjectURL(selectedFile.value) : '';
}

async function uploadImage() {
  if (!selectedFile.value) return null;
  const payload = new FormData();
  payload.append('image', selectedFile.value);
  payload.append('folder', 'glow-purity/categories');
  const { data } = await api.post('/uploads/image', payload, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return data.image;
}

function buildPayload(imageUrl) {
  return {
    name: form.name.trim(),
    description: form.description.trim(),
    sortOrder: Number(form.sortOrder || 0),
    imageUrl,
    isFeatured: form.isFeatured
  };
}

async function saveCategory() {
  saving.value = true;
  message.value = '';
  error.value = '';

  try {
    const uploaded = await uploadImage();
    const imageUrl = uploaded?.url || form.imageUrl.trim();
    const payload = buildPayload(imageUrl);

    if (editingId.value) {
      await admin.updateCategory(editingId.value, payload);
      message.value = 'Category updated.';
    } else {
      await admin.addCategory(payload);
      message.value = 'Category created. You can use it in the Products form now.';
    }

    resetForm();
    await refresh();
  } catch (err) {
    error.value = err.message || 'Could not save category.';
  } finally {
    saving.value = false;
  }
}

function startEdit(category) {
  editingId.value = category._id;
  Object.assign(form, {
    name: category.name || '',
    description: category.description || '',
    sortOrder: category.sortOrder || 0,
    imageUrl: category.image?.url || '',
    isFeatured: Boolean(category.isFeatured)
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

async function deleteCategory(category) {
  if (!window.confirm(`Delete ${category.name}? Products must be moved or archived first.`)) return;
  error.value = '';
  message.value = '';

  try {
    await admin.deleteCategory(category._id);
    message.value = 'Category deleted.';
    await refresh();
  } catch (err) {
    error.value = err.message || 'Could not delete category.';
  }
}

async function refresh() {
  loading.value = true;
  try {
    await Promise.all([admin.fetchCategories(), admin.fetchProducts()]);
  } finally {
    loading.value = false;
  }
}
</script>
