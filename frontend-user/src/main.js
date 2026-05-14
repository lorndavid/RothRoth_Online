import { createApp } from 'vue';
import { createPinia } from 'pinia';
import Lenis from 'lenis';
import App from './App.vue';
import router from './router';
import i18n from './i18n';
import './styles.css';

// Initialize Vue application
const app = createApp(App);
const pinia = createPinia();

// Global Error Handler for graceful failing
app.config.errorHandler = (err, instance, info) => {
  console.error('[Glow & Purity Error]:', err);
  console.error('Context:', info);
  // Future: You could trigger your Toast notification here for critical errors
};

app.use(pinia);
app.use(router);
app.use(i18n);
app.mount('#app');

// Initialize Premium Smooth Scrolling (Lenis)
const lenis = new Lenis({
  duration: 1.2, // Slightly longer duration for a luxurious, floaty feel
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential easing out
  smoothWheel: true,
  wheelMultiplier: 0.9, // Slightly dampened wheel for controlled pacing
  touchMultiplier: 2,
  infinite: false,
});

// Expose to window for global access (used in App.vue router watcher)
window.__glowLenis = lenis;

// Handle scroll restoration on route changes
router.afterEach(() => {
  // A tiny delay ensures the 'out-in' page transition starts 
  // before the scroll position instantly snaps to the top.
  setTimeout(() => {
    requestAnimationFrame(() => {
      lenis.scrollTo(0, { immediate: true, force: true });
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    });
  }, 10);
});

// Main Animation Frame Loop
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);