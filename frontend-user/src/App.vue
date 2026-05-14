<template>
  <div class="relative flex min-h-screen flex-col bg-ivory font-sans text-ink selection:bg-rosegold/20 selection:text-ink">
    <Loader />
    <Navbar />
    <ToastHost />
    
    <!-- Main Content Area -->
    <main class="flex-1">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" :key="$route.fullPath" />
        </Transition>
      </RouterView>
    </main>

    <MobileNav />
    <Footer />
  </div>
</template>

<script setup>
import { nextTick, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Loader from './components/Loader.vue';
import Navbar from './components/Navbar.vue';
import ToastHost from './components/ToastHost.vue';
import MobileNav from './components/MobileNav.vue';
import Footer from './components/Footer.vue';
import { useAuthStore } from './stores/auth';
import { useCartStore } from './stores/cart';
import { useCatalogStore } from './stores/catalog';

gsap.registerPlugin(ScrollTrigger);

const auth = useAuthStore();
const cart = useCartStore();
const catalog = useCatalogStore();
const route = useRoute();

function revealElements() {
  gsap.utils.toArray('[data-reveal]').forEach((element) => {
    // Prevent re-animating elements that have already been revealed
    if (element.dataset.revealed) return;
    element.dataset.revealed = 'true';
    
    gsap.fromTo(
      element,
      { 
        y: 40, 
        opacity: 0,
        scale: 0.98
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: { 
          trigger: element, 
          start: 'top 85%' 
        }
      }
    );
  });
}

onMounted(() => {
  catalog.fetchCategories();
  auth.fetchMe().then(() => {
    if (auth.isAuthenticated) {
      cart.fetchCart();
      cart.fetchWishlist();
    }
  });
  
  // Initial reveal for elements on the first loaded page
  revealElements();
});

// Watch for route changes to reset scroll and trigger new animations
watch(
  () => route.fullPath,
  async () => {
    await nextTick();
    
    // Reset scroll position (supports Lenis smooth scrolling if active)
    if (window.__glowLenis) {
      window.__glowLenis.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
    
    ScrollTrigger.refresh();
    revealElements();
  }
);
</script>

<style>
/* 
  Global Page Transitions 
  Creates a smooth, cinematic cross-fade with a very slight scale effect 
  when navigating between different RouterViews.
*/
.page-enter-active,
.page-leave-active {
  transition: opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.page-enter-from {
  opacity: 0;
  transform: scale(0.98) translateY(10px);
}

.page-leave-to {
  opacity: 0;
  transform: scale(0.98) translateY(-10px);
}
</style>