<template>
  <div class="grid gap-6 lg:grid-cols-2">
    <section class="admin-card p-6">
      <h2 class="font-display text-3xl font-bold">Dashboard settings</h2>
      <div class="mt-5 grid gap-4">
        <label class="flex items-center justify-between rounded-2xl bg-white/70 p-4 dark:bg-white/5">
          <span class="font-bold">Dark mode</span>
          <input type="checkbox" :checked="admin.dark" @change="admin.toggleTheme()" />
        </label>
        <label class="grid gap-2 text-sm font-bold">Notification email<input class="admin-input" value="admin@glowpurity.com" /></label>
      </div>
    </section>
    <section class="admin-card p-6">
      <h2 class="font-display text-3xl font-bold">Integrations</h2>
      <div class="mt-5 grid gap-3">
        <p class="rounded-2xl bg-white/70 p-4 font-bold dark:bg-white/5">MongoDB Atlas connected through backend env.</p>
        <p class="rounded-2xl bg-white/70 p-4 font-bold dark:bg-white/5">Cloudinary image storage enabled through upload API.</p>
        <p class="rounded-2xl bg-white/70 p-4 font-bold dark:bg-white/5">Nodemailer transactional email configured in backend.</p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useAdminStore } from '../stores/admin';

const admin = useAdminStore();
</script>
