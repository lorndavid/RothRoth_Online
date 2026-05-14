<template>
  <footer class="mt-24 border-t border-rosegold/10 bg-ink pb-24 pt-14 text-ivory md:pb-10">
    <div class="container-lux grid gap-10 lg:grid-cols-[1.3fr_.7fr_.7fr_.9fr]">
      <div>
        <div class="flex items-center gap-3">
          <span class="grid h-11 w-11 place-items-center rounded-full bg-ivory font-display text-xl text-ink">G</span>
          <span class="font-display text-3xl">Glow & Purity</span>
        </div>
        <p class="mt-5 max-w-sm text-sm leading-7 text-ivory/70">
          Luxury skincare rituals made with botanical science, sensorial textures, and modern ecommerce comfort.
        </p>
        <div class="mt-6 flex gap-3">
          <a
            v-for="social in socials"
            :key="social.label"
            :href="social.href"
            target="_blank"
            rel="noreferrer"
            class="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-sm font-bold transition hover:bg-white/20"
            :aria-label="social.label"
          >
            <component :is="social.icon" :size="18" />
          </a>
        </div>
      </div>

      <div>
        <h3 class="font-bold">{{ $t('common.shop') }}</h3>
        <div class="mt-4 grid gap-3 text-sm text-ivory/70">
          <RouterLink to="/shop">All Products</RouterLink>
          <RouterLink to="/best-sellers">{{ $t('common.best_sellers') }}</RouterLink>
          <RouterLink to="/new-arrivals">{{ $t('common.new_arrivals') }}</RouterLink>
          <RouterLink to="/categories">{{ $t('common.categories') }}</RouterLink>
        </div>
      </div>

      <div>
        <h3 class="font-bold">Care</h3>
        <div class="mt-4 grid gap-3 text-sm text-ivory/70">
          <RouterLink to="/about">{{ $t('common.about') }}</RouterLink>
          <RouterLink to="/contact">{{ $t('common.contact') }}</RouterLink>
          <RouterLink to="/faq">FAQ</RouterLink>
          <RouterLink to="/privacy-policy">Privacy Policy</RouterLink>
        </div>
      </div>

      <div class="rounded-3xl bg-white/8 p-5">
        <p class="text-sm font-bold uppercase tracking-[0.24em] text-blush">Payment ready</p>
        <div class="mt-4 flex items-center gap-4">
          <div class="grid h-16 w-16 place-items-center rounded-2xl bg-white text-center text-[10px] font-black leading-3 text-ink">
            KHQR<br />Bakong
          </div>
          <p class="text-sm leading-6 text-ivory/70">
            KHQR Bakong checkout is generated on the customer device and confirmed by the backend.
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { Facebook, Music2, Send } from 'lucide-vue-next';

const socials = [
  { label: 'Telegram', href: import.meta.env.VITE_TELEGRAM_URL || 'https://t.me/your_store', icon: Send },
  { label: 'Facebook', href: import.meta.env.VITE_FACEBOOK_URL || 'https://facebook.com/your_store', icon: Facebook },
  { label: 'TikTok', href: import.meta.env.VITE_TIKTOK_URL || 'https://tiktok.com/@your_store', icon: Music2 }
];
</script>
