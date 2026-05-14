<template>
  <DataTable
    :headers="['ID', 'Name', 'Email', 'Orders', 'Status']"
    :keys="['id', 'name', 'email', 'orders', 'status']"
    :rows="admin.users"
  />
</template>

<script setup>
import { onMounted } from 'vue';
import DataTable from '../components/DataTable.vue';
import { useAdminStore } from '../stores/admin';

const admin = useAdminStore();
onMounted(() => admin.fetchUsers());
</script>
