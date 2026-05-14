<template>
  <article class="admin-card p-5">
    <div class="flex items-center justify-between gap-4">
      <div>
        <p class="text-sm font-bold text-muted dark:text-white/55">{{ label }}</p>
        <p class="mt-2 text-3xl font-black">{{ value }}</p>
      </div>
      <span class="grid h-12 w-12 place-items-center rounded-2xl" :class="tone">
        <component :is="icon" :size="22" />
      </span>
    </div>
    <p class="mt-4 text-sm font-bold text-sage">{{ trend }}</p>
  </article>
</template>

<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: String, required: true },
  trend: { type: String, default: '+0%' },
  icon: { type: Object, required: true },
  tone: { type: String, default: 'bg-coral/15 text-coral' }
});
</script>
