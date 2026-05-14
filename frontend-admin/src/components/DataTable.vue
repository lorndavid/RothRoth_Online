<template>
  <div class="admin-card overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full min-w-[740px] text-left text-sm">
        <thead class="bg-white/70 text-xs uppercase tracking-[0.18em] text-muted dark:bg-white/5 dark:text-white/50">
          <tr>
            <th v-for="header in headers" :key="header" class="px-5 py-4">{{ header }}</th>
            <th class="px-5 py-4 text-right">{{ $t('common.actions') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.id" class="border-t border-rose/10 dark:border-white/10">
            <td v-for="key in keys" :key="key" class="px-5 py-4 font-semibold">
              <span
                v-if="key === 'status' || key === 'payment'"
                class="rounded-full px-3 py-1 text-xs font-black"
                :class="statusClass(row[key])"
              >
                {{ row[key] }}
              </span>
              <span v-else>{{ row[key] }}</span>
            </td>
            <td class="px-5 py-4 text-right">
              <button class="rounded-xl bg-graphite px-3 py-2 text-xs font-bold text-panel dark:bg-coral">{{ $t('common.edit') }}</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
defineProps({
  headers: { type: Array, required: true },
  keys: { type: Array, required: true },
  rows: { type: Array, required: true }
});

function statusClass(status) {
  if (['Active', 'Paid', 'Delivered', 'Approved', 'VIP'].includes(status)) return 'bg-sage/15 text-sage';
  if (['Pending', 'Preparing', 'Unpaid'].includes(status)) return 'bg-coral/15 text-coral';
  return 'bg-rose/15 text-rose';
}
</script>
