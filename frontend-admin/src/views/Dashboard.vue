<template>
  <div class="grid gap-6">
    <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Revenue" :value="`$${Number(admin.overview.stats.revenue || 0).toLocaleString()}`" trend="Live from orders" :icon="ChartNoAxesCombined" />
      <StatCard label="Orders" :value="String(admin.overview.stats.orders || 0)" trend="Live order volume" :icon="ShoppingBag" tone="bg-sage/15 text-sage" />
      <StatCard label="Products" :value="String(admin.overview.stats.products || 0)" trend="MongoDB inventory" :icon="PackageSearch" tone="bg-rose/15 text-rose" />
      <StatCard label="Low stock" :value="String(admin.overview.lowStock.length || 0)" trend="Needs reorder review" :icon="Boxes" tone="bg-coral/15 text-coral" />
    </div>

    <div class="grid gap-6 xl:grid-cols-[1.4fr_.8fr]">
      <section class="admin-card p-5">
        <div class="flex items-center justify-between">
          <h2 class="font-display text-3xl font-bold">{{ $t('common.revenue_tracking') }}</h2>
          <span class="rounded-full bg-sage/15 px-3 py-1 text-xs font-black text-sage">Live</span>
        </div>
        <canvas ref="revenueCanvas" class="mt-6 max-h-[360px]"></canvas>
      </section>

      <section class="admin-card p-5">
        <h2 class="font-display text-3xl font-bold">{{ $t('common.recent_activity') }}</h2>
        <div class="mt-6 grid gap-3">
          <article v-for="log in admin.overview.recentLogs" :key="log._id" class="rounded-2xl bg-white/70 p-4 dark:bg-white/5">
            <div class="flex items-start justify-between gap-3">
              <div>
                <p class="font-bold">{{ log.entityLabel || log.action }}</p>
                <p class="text-sm text-muted dark:text-white/55">{{ humanize(log.action) }}</p>
              </div>
              <p class="text-xs font-bold uppercase tracking-[0.18em] text-rose">
                {{ formatDate(log.createdAt) }}
              </p>
            </div>
            <p class="mt-2 text-sm text-muted dark:text-white/60">
              {{ log.actor?.name || 'System' }} · {{ log.entityType }}
            </p>
          </article>
          <p v-if="!admin.overview.recentLogs.length" class="text-sm text-muted dark:text-white/60">No activity yet.</p>
        </div>
      </section>
    </div>

    <DataTable
      :headers="['Order', 'Customer', 'Total', 'Payment', 'Delivery', 'Status', 'Date']"
      :keys="['id', 'customer', 'total', 'payment', 'delivery', 'status', 'date']"
      :rows="admin.orders"
    />
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import Chart from 'chart.js/auto';
import { Boxes, ChartNoAxesCombined, PackageSearch, ShoppingBag } from 'lucide-vue-next';
import DataTable from '../components/DataTable.vue';
import StatCard from '../components/StatCard.vue';
import { useAdminStore } from '../stores/admin';

const admin = useAdminStore();
const revenueCanvas = ref(null);

onMounted(async () => {
  await admin.bootstrap();

  new Chart(revenueCanvas.value, {
    type: 'line',
    data: {
      labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'],
      datasets: [
        {
          label: 'Revenue',
          data: admin.chartSeries.revenue,
          borderColor: '#e88879',
          backgroundColor: 'rgba(232,136,121,.15)',
          fill: true,
          tension: 0.42
        }
      ]
    },
    options: { responsive: true, plugins: { legend: { display: false } } }
  });
});

function humanize(value) {
  return String(value || '')
    .replace(/\./g, ' ')
    .replace(/\b\w/g, (match) => match.toUpperCase());
}

function formatDate(value) {
  return new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
</script>
