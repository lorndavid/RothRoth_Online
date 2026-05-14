<template>
  <RouterView v-if="$route.meta.public" />
  <AdminLayout v-else />
</template>

<script setup>
import { onMounted } from 'vue';
import AdminLayout from './components/AdminLayout.vue';
import { useAdminStore } from './stores/admin';

const admin = useAdminStore();

onMounted(() => {
  document.documentElement.classList.toggle('dark', admin.dark);
});
</script>
