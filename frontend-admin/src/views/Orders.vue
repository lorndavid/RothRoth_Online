<template>
  <div class="grid gap-5">
    <section class="grid gap-4 lg:grid-cols-4">
      <div class="admin-card p-5">
        <p class="text-xs font-black uppercase tracking-[0.18em] text-muted dark:text-white/50">Paid revenue</p>
        <p class="mt-3 text-3xl font-black text-sage">${{ money(report.summary.paidRevenue) }}</p>
        <p class="mt-1 text-sm font-semibold text-muted dark:text-white/60">{{ rangeLabel }} confirmed money</p>
      </div>
      <div class="admin-card p-5">
        <p class="text-xs font-black uppercase tracking-[0.18em] text-muted dark:text-white/50">Pending value</p>
        <p class="mt-3 text-3xl font-black text-coral">${{ money(report.summary.pendingValue) }}</p>
        <p class="mt-1 text-sm font-semibold text-muted dark:text-white/60">Waiting payment</p>
      </div>
      <div class="admin-card p-5">
        <p class="text-xs font-black uppercase tracking-[0.18em] text-muted dark:text-white/50">{{ $t('common.orders') }}</p>
        <p class="mt-3 text-3xl font-black">{{ report.summary.orders }}</p>
        <p class="mt-1 text-sm font-semibold text-muted dark:text-white/60">{{ report.summary.paidOrders }} paid, {{ report.summary.pendingOrders }} pending</p>
      </div>
      <div class="admin-card p-5">
        <p class="text-xs font-black uppercase tracking-[0.18em] text-muted dark:text-white/50">Average paid</p>
        <p class="mt-3 text-3xl font-black">${{ money(report.summary.averagePaidOrder) }}</p>
        <p class="mt-1 text-sm font-semibold text-muted dark:text-white/60">Per paid order</p>
      </div>
    </section>

    <section class="admin-card p-5">
      <div class="flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
        <div>
          <p class="text-xs font-black uppercase tracking-[0.18em] text-rose dark:text-coral">Orders and payment report</p>
          <h2 class="mt-1 font-display text-3xl font-bold">Revenue monitor</h2>
          <p class="mt-1 text-sm text-muted dark:text-white/60">Filter paid and pending KHQR orders, export the current report, and remove unpaid pending orders.</p>
        </div>
        <div class="flex flex-wrap gap-2">
          <button class="admin-btn" :disabled="loading" type="button" @click="loadOrders">
            <RefreshCw :class="{ 'animate-spin': loading }" :size="18" />
            Refresh
          </button>
          <button class="rounded-2xl bg-sage/15 px-4 py-3 text-sm font-black text-sage transition hover:bg-sage hover:text-white" type="button" @click="exportPdf">
            <Download :size="18" class="inline-block" />
            Export PDF
          </button>
        </div>
      </div>

      <div class="mt-5 grid gap-3 lg:grid-cols-[1fr_180px_180px_180px]">
        <select v-model="filters.range" class="admin-input" @change="loadOrders">
          <option value="day">Today</option>
          <option value="week">Last 7 days</option>
          <option value="month">Last 30 days</option>
          <option value="all">All time</option>
        </select>
        <select v-model="filters.paymentStatus" class="admin-input" @change="loadOrders">
          <option value="all">All payments</option>
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
        </select>
        <select v-model="filters.status" class="admin-input" @change="loadOrders">
          <option value="all">All statuses</option>
          <option value="pending">Pending</option>
          <option value="paid">Paid</option>
          <option value="preparing">Preparing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <select v-model="filters.sort" class="admin-input" @change="loadOrders">
          <option value="-createdAt">Newest first</option>
          <option value="createdAt">Oldest first</option>
          <option value="-total">Highest total</option>
          <option value="total">Lowest total</option>
        </select>
      </div>
    </section>

    <section v-if="report.salesByDay?.length" class="admin-card p-5">
      <div class="flex items-center gap-2">
        <CalendarDays class="text-coral" :size="20" />
        <h3 class="font-display text-2xl font-bold">Paid money per day</h3>
      </div>
      <div class="mt-4 grid gap-3 md:grid-cols-3 xl:grid-cols-5">
        <div v-for="day in report.salesByDay" :key="day.date" class="rounded-2xl bg-white/70 p-4 dark:bg-white/5">
          <p class="text-xs font-black uppercase tracking-[0.16em] text-muted dark:text-white/50">{{ day.date }}</p>
          <p class="mt-2 text-2xl font-black">${{ money(day.revenue) }}</p>
          <p class="mt-1 text-sm font-bold text-muted dark:text-white/60">{{ day.orders }} paid orders</p>
        </div>
      </div>
    </section>

    <p v-if="error" class="rounded-2xl bg-coral/15 p-3 text-sm font-bold text-coral">{{ error }}</p>

    <article v-for="order in admin.orders" :key="order._id" class="admin-card overflow-hidden">
      <div class="grid gap-4 p-5 lg:grid-cols-[1fr_auto]">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="rounded-full px-3 py-1 text-xs font-black" :class="statusClass(order.status)">{{ order.status }}</span>
            <span class="rounded-full px-3 py-1 text-xs font-black" :class="paymentClass(order.paymentStatus)">{{ order.paymentStatus }}</span>
            <span class="rounded-full bg-rose/15 px-3 py-1 text-xs font-black text-rose">KHQR {{ order.khqrState }}</span>
          </div>
          <h3 class="mt-3 font-display text-3xl font-bold">{{ order.id }}</h3>
          <p class="mt-1 text-sm font-semibold text-muted dark:text-white/60">{{ order.customer }} - {{ order.date }}</p>
          <p class="mt-1 text-xs font-bold text-muted dark:text-white/50">
            Telegram: {{ order.telegram?.username ? `@${order.telegram.username}` : order.telegram?.link || 'Not linked' }}
          </p>
        </div>

        <div class="text-left lg:text-right">
          <p class="text-xs font-black uppercase tracking-[0.18em] text-muted dark:text-white/50">{{ $t('common.total') }}</p>
          <p class="mt-1 text-3xl font-black">${{ money(order.total) }}</p>
          <p class="mt-1 text-xs font-bold text-muted dark:text-white/50">Shipping ${{ money(order.shippingFee) }}</p>
        </div>
      </div>

      <div class="grid gap-4 border-t border-rose/10 p-5 dark:border-white/10 xl:grid-cols-[1fr_1fr_230px]">
        <div class="grid gap-3">
          <p class="text-xs font-black uppercase tracking-[0.16em] text-muted dark:text-white/50">Items</p>
          <div v-for="item in order.items" :key="`${order._id}-${item.product}`" class="grid grid-cols-[56px_1fr_auto] gap-3 rounded-2xl bg-white/70 p-3 dark:bg-white/5">
            <img :src="item.image || fallbackImage" :alt="item.name" class="h-14 w-14 rounded-xl object-cover" />
            <div>
              <p class="line-clamp-1 text-sm font-black">{{ item.name }}</p>
              <p class="mt-1 text-xs font-bold text-muted dark:text-white/50">Qty {{ item.quantity }}</p>
              <p v-if="item.promotion?.badgeText" class="mt-1 text-xs font-black text-coral">{{ item.promotion.badgeText }}</p>
            </div>
            <p class="text-sm font-black">${{ money(item.price * item.quantity) }}</p>
          </div>
        </div>

        <div class="grid gap-3 text-sm">
          <div class="rounded-2xl bg-white/70 p-4 dark:bg-white/5">
            <p class="text-xs font-black uppercase tracking-[0.16em] text-muted dark:text-white/50">{{ $t('common.delivery') }}</p>
            <p class="mt-1 font-bold">{{ order.delivery }}</p>
            <p class="mt-2 leading-6 text-muted dark:text-white/60">{{ fullAddress(order.address) }}</p>
          </div>
          <div class="rounded-2xl bg-white/70 p-4 dark:bg-white/5">
            <p class="text-xs font-black uppercase tracking-[0.16em] text-muted dark:text-white/50">Transaction / MD5</p>
            <p class="mt-1 break-all font-mono text-xs font-bold">{{ order.transaction || 'Waiting for KHQR' }}</p>
          </div>
        </div>

        <div class="flex flex-col gap-2">
          <button class="admin-btn" :disabled="checkingId === order._id || order.paymentStatus === 'Paid'" type="button" @click="checkPayment(order)">
            <LoaderCircle v-if="checkingId === order._id" class="animate-spin" :size="18" />
            <ShieldCheck v-else :size="18" />
            {{ order.paymentStatus === 'Paid' ? 'Paid' : 'Check payment' }}
          </button>
          <button v-if="order.paymentStatus !== 'Paid'" class="rounded-2xl bg-sage/15 px-4 py-3 text-sm font-black text-sage transition hover:bg-sage hover:text-white" :disabled="checkingId === order._id" type="button" @click="markPaid(order)">
            Mark paid
          </button>
          <button v-if="order.paymentStatus === 'Pending' && order.status === 'Pending'" class="rounded-2xl bg-coral/15 px-4 py-3 text-sm font-black text-coral transition hover:bg-coral hover:text-white" :disabled="checkingId === order._id" type="button" @click="removePending(order)">
            <Trash2 :size="18" class="inline-block" />
            Remove pending
          </button>
        </div>
      </div>
    </article>

    <div v-if="!loading && !admin.orders.length" class="admin-card grid min-h-64 place-items-center p-8 text-center">
      <div>
        <ShoppingCart class="mx-auto text-muted" :size="42" />
        <h3 class="mt-4 font-display text-3xl font-bold">No orders found</h3>
        <p class="mt-2 text-sm text-muted dark:text-white/60">Change filters or wait for checkout activity.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import {
  CalendarDays,
  Download,
  LoaderCircle,
  RefreshCw,
  ShieldCheck,
  ShoppingCart,
  Trash2
} from 'lucide-vue-next';
import { useAdminStore } from '../stores/admin';
import { useNotificationStore } from '../stores/notifications';

const admin = useAdminStore();
const notify = useNotificationStore();
const loading = ref(false);
const checkingId = ref('');
const error = ref('');
const fallbackImage = 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=300&q=80';
const filters = reactive({
  range: 'day',
  paymentStatus: 'all',
  status: 'all',
  sort: '-createdAt'
});

const report = computed(() => admin.orderReport);
const rangeLabel = computed(() => {
  if (filters.range === 'day') return 'Today';
  if (filters.range === 'week') return 'Last 7 days';
  if (filters.range === 'month') return 'Last 30 days';
  return 'All time';
});

function params() {
  return {
    ...(filters.range !== 'all' ? { period: filters.range } : {}),
    paymentStatus: filters.paymentStatus,
    status: filters.status,
    sort: filters.sort
  };
}

async function loadOrders() {
  loading.value = true;
  error.value = '';
  try {
    await Promise.all([admin.fetchOrders(params()), admin.fetchOrderReport(params())]);
  } catch (err) {
    error.value = err.message || 'Could not load orders.';
  } finally {
    loading.value = false;
  }
}

async function checkPayment(order) {
  checkingId.value = order._id;
  error.value = '';
  try {
    const data = await admin.checkOrderPayment(order._id);
    const state = data.order?.payment?.khqr?.lastState || data.paymentCheck?.state;
    if (data.order?.payment?.status === 'paid') {
      notify.success('Payment confirmed', `${order.id} is paid.`);
    } else if (state === 'unauthorized') {
      notify.error('Bakong unauthorized', 'Update the Bakong access token for the active environment.');
    } else {
      notify.success('Payment checked', `${order.id} is still ${state || 'pending'}.`);
    }
    await loadOrders();
  } catch (err) {
    error.value = err.message || 'Could not check payment.';
  } finally {
    checkingId.value = '';
  }
}

async function markPaid(order) {
  if (!window.confirm(`Mark ${order.id} as paid? Use this only after confirming the bank payment.`)) return;
  checkingId.value = order._id;
  error.value = '';
  try {
    await admin.markOrderPaid(order._id, {
      transactionId: order.transaction,
      note: 'Admin confirmed payment from bank app.'
    });
    await loadOrders();
  } catch (err) {
    error.value = err.message || 'Could not mark order paid.';
  } finally {
    checkingId.value = '';
  }
}

async function removePending(order) {
  if (!window.confirm(`Remove pending order ${order.id}? Stock will be returned.`)) return;
  checkingId.value = order._id;
  error.value = '';
  try {
    await admin.deletePendingOrder(order._id);
    await loadOrders();
  } catch (err) {
    error.value = err.message || 'Could not remove pending order.';
  } finally {
    checkingId.value = '';
  }
}

function exportPdf() {
  const rows = admin.orders
    .map(
      (order) => `
        <tr>
          <td>${escapeHtml(order.id)}</td>
          <td>${escapeHtml(order.customer)}</td>
          <td>${escapeHtml(order.paymentStatus)}</td>
          <td>${escapeHtml(order.status)}</td>
          <td>$${money(order.total)}</td>
          <td>${escapeHtml(order.date)}</td>
        </tr>`
    )
    .join('');
  const salesRows = (report.value.salesByDay || [])
    .map((day) => `<tr><td>${day.date}</td><td>${day.orders}</td><td>$${money(day.revenue)}</td></tr>`)
    .join('');
  const printScript = '<scr' + 'ipt>window.onload=()=>{window.print();}</scr' + 'ipt>';
  const html = `
    <html>
      <head>
        <title>Glow Orders Report</title>
        <style>
          body{font-family:Inter,Arial,sans-serif;color:#24201f;padding:32px}
          h1{font-size:28px;margin:0 0 8px}
          p{margin:0 0 20px;color:#6f6460}
          table{width:100%;border-collapse:collapse;margin-top:18px}
          th,td{border-bottom:1px solid #eadbd5;padding:10px;text-align:left;font-size:13px}
          th{background:#f7f4ef}
          .summary{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:20px 0}
          .box{border:1px solid #eadbd5;border-radius:12px;padding:14px}
          .value{font-size:22px;font-weight:800}
        </style>
      </head>
      <body>
        <h1>Glow & Purity Orders Report</h1>
        <p>${rangeLabel.value} - Generated ${new Date().toLocaleString()}</p>
        <div class="summary">
          <div class="box"><div>Paid revenue</div><div class="value">$${money(report.value.summary.paidRevenue)}</div></div>
          <div class="box"><div>Pending value</div><div class="value">$${money(report.value.summary.pendingValue)}</div></div>
          <div class="box"><div>Paid orders</div><div class="value">${report.value.summary.paidOrders}</div></div>
          <div class="box"><div>Pending orders</div><div class="value">${report.value.summary.pendingOrders}</div></div>
        </div>
        <h2>Paid Money Per Day</h2>
        <table><thead><tr><th>{{ $t('common.date') }}</th><th>Paid orders</th><th>{{ $t('common.revenue') }}</th></tr></thead><tbody>${salesRows}</tbody></table>
        <h2>{{ $t('common.orders') }}</h2>
        <table><thead><tr><th>{{ $t('common.order') }}</th><th>{{ $t('common.customer') }}</th><th>{{ $t('common.payment') }}</th><th>{{ $t('common.status') }}</th><th>{{ $t('common.total') }}</th><th>{{ $t('common.date') }}</th></tr></thead><tbody>${rows}</tbody></table>
        ${printScript}
      </body>
    </html>`;
  const win = window.open('', '_blank');
  if (!win) {
    notify.error('Export blocked', 'Allow popups for the admin dashboard and try again.');
    return;
  }
  win.document.write(html);
  win.document.close();
}

function money(value) {
  return Number(value || 0).toFixed(2);
}

function fullAddress(address = {}) {
  return [address.street, address.city, address.province, address.country].filter(Boolean).join(', ') || 'No address';
}

function statusClass(status) {
  if (['Paid', 'Delivered'].includes(status)) return 'bg-sage/15 text-sage';
  if (['Pending', 'Preparing'].includes(status)) return 'bg-coral/15 text-coral';
  return 'bg-rose/15 text-rose';
}

function paymentClass(status) {
  if (status === 'Paid') return 'bg-sage/15 text-sage';
  if (status === 'Failed') return 'bg-coral/15 text-coral';
  return 'bg-rose/15 text-rose';
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

onMounted(loadOrders);
</script>
