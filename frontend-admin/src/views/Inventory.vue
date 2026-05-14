<template>
  <div class="grid gap-6">
    <div class="grid gap-5 sm:grid-cols-3">
      <div class="admin-card p-5">
        <p class="text-sm font-bold text-muted dark:text-white/60">Total units</p>
        <p class="mt-2 text-4xl font-black">{{ totalStock }}</p>
      </div>
      <div class="admin-card p-5">
        <p class="text-sm font-bold text-muted dark:text-white/60">Low stock SKUs</p>
        <p class="mt-2 text-4xl font-black">{{ admin.lowStock.length }}</p>
      </div>
      <div class="admin-card p-5">
        <p class="text-sm font-bold text-muted dark:text-white/60">Reorder value</p>
        <p class="mt-2 text-4xl font-black">${{ reorderValue.toLocaleString() }}</p>
      </div>
    </div>
    <div class="grid gap-4 lg:grid-cols-2">
      <article v-for="product in admin.overview.lowStock" :key="product._id" class="admin-card p-5">
        <div class="flex items-start justify-between gap-4">
          <div>
            <p class="font-display text-2xl font-bold">{{ product.name }}</p>
            <p class="mt-1 text-sm text-muted dark:text-white/60">{{ product.categorySlug || 'category' }}</p>
            <p class="mt-3 text-sm font-bold">Current stock: {{ product.stock }}</p>
          </div>
          <div class="grid gap-2">
            <button class="admin-btn" @click="changeStock(product._id, 5)">+5</button>
            <button class="rounded-xl bg-white px-3 py-2 text-sm font-bold dark:bg-white/10" @click="changeStock(product._id, -1)">-1</button>
          </div>
        </div>
      </article>
    </div>
    <DataTable
      :headers="['ID', 'Name', 'Category', 'Stock', 'Price', 'Status']"
      :keys="['id', 'name', 'category', 'stock', 'price', 'status']"
      :rows="admin.products"
    />
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import DataTable from '../components/DataTable.vue';
import { useAdminStore } from '../stores/admin';

const admin = useAdminStore();
onMounted(() => admin.bootstrap());
const totalStock = computed(() => admin.products.reduce((sum, product) => sum + product.stock, 0));
const reorderValue = computed(() =>
  admin.overview.lowStock.reduce((sum, product) => sum + Number(product.price || 0) * Math.max(20 - Number(product.stock || 0), 0), 0)
);

async function changeStock(productId, delta) {
  await admin.adjustStock(productId, delta, 'Dashboard inventory adjustment');
  await admin.fetchProducts();
}
</script>
