<template>
  <DataTable
    :headers="['ID', 'Product', 'Customer', 'Rating', 'Status']"
    :keys="['id', 'product', 'customer', 'rating', 'status']"
    :rows="admin.reviews"
  />
</template>

<script setup>
import { onMounted } from 'vue';
import DataTable from '../components/DataTable.vue';
import { useAdminStore } from '../stores/admin';

const admin = useAdminStore();
onMounted(() => admin.fetchReviews());
</script>
