<template>
  <nav class="fixed bottom-4 left-1/2 z-40 grid w-[calc(100%-24px)] max-w-md -translate-x-1/2 grid-cols-5 rounded-full border border-white/70 bg-ivory/90 p-2 shadow-luxury backdrop-blur-xl md:hidden">
    <RouterLink v-for="item in items" :key="item.to" :to="item.to" class="grid place-items-center rounded-full py-2 text-mink" active-class="bg-ink text-ivory">
      <component :is="item.icon" :size="19" />
      <span class="sr-only">{{ item.label }}</span>
    </RouterLink>
  </nav>
</template>

<script setup>
import { Heart, Home, LayoutGrid, ShoppingBag, UserRound } from 'lucide-vue-next';

const items = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Shop', to: '/shop', icon: LayoutGrid },
  { label: 'Wishlist', to: '/wishlist', icon: Heart },
  { label: 'Cart', to: '/cart', icon: ShoppingBag },
  { label: 'Profile', to: '/profile', icon: UserRound }
];
</script>
