<template>
  <section class="grid min-h-screen items-center bg-[radial-gradient(circle_at_20%_20%,rgba(232,136,121,.22),transparent_30%),linear-gradient(135deg,#f7f4ef,#fffaf4)] px-5 py-10">
    <div class="mx-auto grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-panel shadow-admin lg:grid-cols-[1fr_.9fr]">
      <div class="hidden min-h-[620px] bg-cover bg-center lg:block" style="background-image:url('https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=88')"></div>
      <form class="p-8 md:p-12" @submit.prevent="submit">
        <p class="text-sm font-extrabold uppercase tracking-[0.28em] text-rose">Glow & Purity</p>
        <h1 class="mt-3 font-display text-5xl font-bold text-graphite">Admin sign in</h1>
        <p class="mt-4 text-muted">Manage orders, products, customers, inventory, and image assets from one polished dashboard.</p>
        <div class="mt-8 grid gap-4">
          <label class="grid gap-2 text-sm font-bold">Email<input v-model="form.email" class="admin-input" type="email" /></label>
          <label class="grid gap-2 text-sm font-bold">Password<input v-model="form.password" class="admin-input" type="password" /></label>
        </div>
        <p v-if="error" class="mt-5 rounded-2xl bg-coral/15 p-3 text-sm font-bold text-coral">{{ error }}</p>
        <button class="admin-btn mt-7 w-full" :disabled="loading">
          {{ loading ? 'Checking...' : 'Enter Dashboard' }}
        </button>
      </form>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAdminStore } from '../stores/admin';
import { useNotificationStore } from '../stores/notifications';

const admin = useAdminStore();
const notify = useNotificationStore();
const router = useRouter();
const form = reactive({
  email: 'admin@glowpurity.com',
  password: 'Admin123!'
});
const loading = ref(false);
const error = ref('');

async function submit() {
  loading.value = true;
  error.value = '';
  try {
    await admin.login(form);
    notify.success('Admin login successful', 'Dashboard data is ready.');
    router.push('/');
  } catch (err) {
    error.value = err.message || 'Admin login failed.';
  } finally {
    loading.value = false;
  }
}
</script>
