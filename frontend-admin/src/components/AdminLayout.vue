<template>
  <div class="min-h-screen bg-shell text-graphite transition dark:bg-night dark:text-white">
    <aside
      class="fixed bottom-0 left-0 top-0 z-40 hidden w-72 border-r border-rose/10 bg-panel/90 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-gray-900/92 lg:block"
    >
      <div class="flex items-center gap-3">
        <span class="grid h-11 w-11 place-items-center rounded-2xl bg-graphite font-display text-xl text-panel dark:bg-coral">G</span>
        <div class="transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]" :class="{ 'opacity-0 scale-95': isChangingLang }">
          <p class="font-display text-2xl font-bold">Glow Admin</p>
          <p class="text-xs font-bold uppercase tracking-[0.22em] text-muted dark:text-white/50">{{ $t('header.hq') }}</p>
        </div>
      </div>
      <nav class="mt-8 grid gap-2">
        <RouterLink
          v-for="item in nav"
          :key="item.to"
          :to="item.to"
          class="flex items-center gap-3 rounded-2xl px-4 py-3 font-bold text-muted transition hover:bg-white dark:text-white/60 dark:hover:bg-white/10"
          active-class="!bg-graphite !text-panel dark:!bg-coral"
        >
          <component :is="item.icon" :size="19" />
          {{ item.label }}
        </RouterLink>
      </nav>
    </aside>

    <div class="lg:pl-72">
      <header class="sticky top-0 z-30 border-b border-rose/10 bg-shell/84 px-5 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-night/84">
        <div class="flex items-center justify-between gap-4">
          <div class="transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]" :class="{ 'opacity-0 translate-x-[-10px]': isChangingLang }">
            <p class="text-sm text-muted dark:text-white/60">{{ $t('header.welcome_back') }}, {{ admin.user?.name }}</p>
            <h1 class="font-display text-3xl font-bold text-graphite dark:text-white">{{ title }}</h1>
          </div>
          <div class="flex items-center gap-2">
            <button class="grid h-11 w-11 place-items-center rounded-2xl bg-white text-graphite shadow-sm transition hover:shadow-md dark:bg-white/10 dark:text-white" aria-label="Search">
              <Search :size="19" />
            </button>
            <button class="flex h-11 items-center gap-2 rounded-2xl bg-white px-3 text-graphite shadow-sm transition hover:shadow-md dark:bg-white/10 dark:text-white" aria-label="Toggle language" @click="toggleLanguage">
              <Languages :size="18" />
              <span class="text-sm font-bold">{{ locale === 'en' ? 'EN' : 'KM' }}</span>
            </button>
            <button class="grid h-11 w-11 place-items-center rounded-2xl bg-white text-graphite shadow-sm transition hover:shadow-md dark:bg-white/10 dark:text-white" aria-label="Toggle theme" @click="admin.toggleTheme()">
              <SunMoon :size="19" />
            </button>
            <button class="admin-btn hidden sm:inline-flex" @click="logout">{{ $t('header.logout') }}</button>
          </div>
        </div>
      </header>

      <ToastHost />
      <main class="p-5 md:p-8">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
  Boxes,
  ChartNoAxesCombined,
  FolderTree,
  BadgePercent,
  LayoutDashboard,
  PackageSearch,
  Search,
  ShoppingCart,
  Star,
  SunMoon,
  UsersRound,
  Settings,
  Languages
} from 'lucide-vue-next';
import { useAdminStore } from '../stores/admin';
import { useI18n } from 'vue-i18n';
import ToastHost from './ToastHost.vue';

const route = useRoute();
const router = useRouter();
const admin = useAdminStore();
const { t, locale } = useI18n();
const isChangingLang = ref(false);

const nav = computed(() => [
  { label: t('nav.dashboard'), to: '/', icon: LayoutDashboard },
  { label: t('nav.products'), to: '/products', icon: PackageSearch },
  { label: t('nav.promotions'), to: '/promotions', icon: BadgePercent },
  { label: t('nav.categories'), to: '/categories', icon: FolderTree },
  { label: t('nav.orders'), to: '/orders', icon: ShoppingCart },
  { label: t('nav.users'), to: '/users', icon: UsersRound },
  { label: t('nav.inventory'), to: '/inventory', icon: Boxes },
  { label: t('nav.reviews'), to: '/reviews', icon: Star },
  { label: t('nav.settings'), to: '/settings', icon: Settings }
]);
const title = computed(() => nav.value.find((item) => item.to === route.path)?.label || t('nav.dashboard'));

async function logout() {
  await admin.logout();
  router.push('/login');
}

function toggleLanguage() {
  isChangingLang.value = true;
  setTimeout(() => {
    locale.value = locale.value === 'en' ? 'km' : 'en';
    document.documentElement.lang = locale.value;
    if (locale.value === 'km') {
      document.documentElement.classList.add('lang-km');
    } else {
      document.documentElement.classList.remove('lang-km');
    }
    setTimeout(() => {
      isChangingLang.value = false;
    }, 50);
  }, 200);
}
</script>
