<template>
  <header
    class="fixed left-0 right-0 top-0 z-50 transition-all duration-300"
    :class="scrolled ? 'bg-ivory/85 shadow-sm backdrop-blur-xl' : 'bg-transparent'"
  >
    <nav class="container-lux flex h-20 items-center justify-between gap-5">
      <RouterLink to="/" class="flex items-center gap-3" aria-label="Glow & Purity home">
        <span class="grid h-10 w-10 place-items-center rounded-full bg-ink font-display text-xl text-ivory">
          G
        </span>
        <span class="font-display text-2xl font-bold text-ink">Glow & Purity</span>
      </RouterLink>

      <div class="hidden items-center gap-7 lg:flex transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]" :class="{ 'opacity-0 scale-95': isChangingLang }">
        <RouterLink class="nav-link" to="/shop">{{ $t('nav.shop') }}</RouterLink>
        <div class="group relative">
          <RouterLink class="nav-link inline-flex items-center gap-1" to="/categories">
            {{ $t('nav.categories') }} <ChevronDown :size="16" />
          </RouterLink>
          <div
            class="invisible absolute left-1/2 top-10 w-[680px] -translate-x-1/2 translate-y-3 rounded-[1.5rem] border border-white/70 bg-ivory/95 p-5 opacity-0 shadow-luxury backdrop-blur-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
          >
            <div class="grid grid-cols-5 gap-3">
              <RouterLink
                v-for="category in catalog.categories.slice(0, 5)"
                :key="category.slug"
                :to="`/categories/${category.slug}`"
                class="rounded-2xl p-3 transition hover:bg-white"
              >
                <img :src="category.image" :alt="category.name" class="h-24 w-full rounded-xl object-cover" />
                <span class="mt-3 block text-sm font-bold text-ink">{{ category.name }}</span>
              </RouterLink>
            </div>
          </div>
        </div>
        <RouterLink class="nav-link" to="/best-sellers">{{ $t('nav.best_sellers') }}</RouterLink>
        <RouterLink class="nav-link" to="/new-arrivals">{{ $t('nav.new_arrivals') }}</RouterLink>
        <RouterLink class="nav-link" to="/about">{{ $t('nav.about') }}</RouterLink>
      </div>

      <div class="flex items-center gap-2">
        <button class="flex h-10 items-center gap-1.5 rounded-full bg-white/66 px-3 border border-rosegold/16 text-ink shadow-sm backdrop-blur-md transition hover:bg-white" aria-label="Toggle language" @click="toggleLanguage">
          <Languages :size="16" />
          <span class="text-sm font-bold">{{ locale === 'en' ? 'EN' : 'KM' }}</span>
        </button>
        <RouterLink class="icon-btn relative grid" to="/wishlist" aria-label="Wishlist">
          <Heart :size="20" />
          <span v-if="cart.wishlistCount" class="count-badge">{{ cart.wishlistCount }}</span>
        </RouterLink>
        <RouterLink class="icon-btn relative grid" to="/cart" aria-label="Cart">
          <ShoppingBag :size="20" />
          <span v-if="cart.count" class="count-badge">{{ cart.count }}</span>
        </RouterLink>
        <RouterLink class="hidden icon-btn sm:grid" :to="auth.isAuthenticated ? '/profile' : '/login'" aria-label="Profile">
          <UserRound :size="20" />
        </RouterLink>
        <button class="icon-btn grid lg:hidden" aria-label="Open menu" @click="mobileOpen = !mobileOpen">
          <Menu :size="21" />
        </button>
      </div>
    </nav>

    <div v-if="mobileOpen" class="border-t border-rosegold/10 bg-ivory/95 px-5 py-4 backdrop-blur-xl lg:hidden">
      <div class="grid gap-2 text-base font-semibold">
        <RouterLink v-for="link in mobileLinks" :key="link.to" :to="link.to" class="rounded-xl px-3 py-3" @click="mobileOpen = false">
          {{ link.label }}
        </RouterLink>
      </div>
    </div>
  </header>
</template>

<script setup>
import { onMounted, onUnmounted, ref, computed } from 'vue';
import {
  ChevronDown,
  Heart,
  Menu,
  ShoppingBag,
  UserRound,
  Languages
} from 'lucide-vue-next';
import { useAuthStore } from '../stores/auth';
import { useCartStore } from '../stores/cart';
import { useCatalogStore } from '../stores/catalog';
import { useI18n } from 'vue-i18n';

const auth = useAuthStore();
const cart = useCartStore();
const catalog = useCatalogStore();
const { t, locale } = useI18n();
const isChangingLang = ref(false);

const scrolled = ref(false);
const mobileOpen = ref(false);
const mobileLinks = computed(() => [
  { label: t('nav.shop'), to: '/shop' },
  { label: t('nav.categories'), to: '/categories' },
  { label: t('nav.best_sellers'), to: '/best-sellers' },
  { label: t('nav.new_arrivals'), to: '/new-arrivals' },
  { label: t('nav.about'), to: '/about' },
  { label: t('nav.contact'), to: '/contact' }
]);

function onScroll() {
  scrolled.value = window.scrollY > 18;
}

onMounted(() => {
  onScroll();
  if (!catalog.categories.length) catalog.fetchCategories();
  window.addEventListener('scroll', onScroll, { passive: true });
});

onUnmounted(() => window.removeEventListener('scroll', onScroll));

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

<style scoped>
.nav-link {
  color: #342d2b;
  font-weight: 700;
  font-size: 0.95rem;
}

.icon-btn {
  place-items: center;
  width: 2.65rem;
  height: 2.65rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.66);
  border: 1px solid rgba(185, 130, 114, 0.16);
  color: #342d2b;
}

.count-badge {
  position: absolute;
  top: -0.15rem;
  right: -0.1rem;
  display: grid;
  place-items: center;
  min-width: 1.15rem;
  height: 1.15rem;
  border-radius: 999px;
  background: #e88879;
  color: white;
  font-size: 0.68rem;
  font-weight: 800;
}
</style>
