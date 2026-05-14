import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const routes = [
  { path: '/', name: 'home', component: () => import('../views/Home.vue') },
  { path: '/shop', name: 'shop', component: () => import('../views/Shop.vue') },
  { path: '/product/:slug', name: 'product', component: () => import('../views/ProductDetails.vue') },
  { path: '/categories', name: 'categories', component: () => import('../views/Categories.vue') },
  { path: '/categories/:slug', name: 'category', component: () => import('../views/Category.vue') },
  { path: '/best-sellers', name: 'best-sellers', component: () => import('../views/BestSellers.vue') },
  { path: '/new-arrivals', name: 'new-arrivals', component: () => import('../views/NewArrivals.vue') },
  { path: '/cart', name: 'cart', meta: { requiresAuth: true }, component: () => import('../views/Cart.vue') },
  { path: '/checkout', name: 'checkout', meta: { requiresAuth: true }, component: () => import('../views/Checkout.vue') },
  { path: '/profile', name: 'profile', meta: { requiresAuth: true }, component: () => import('../views/Profile.vue') },
  { path: '/orders', name: 'orders', meta: { requiresAuth: true }, component: () => import('../views/Orders.vue') },
  { path: '/wishlist', name: 'wishlist', meta: { requiresAuth: true }, component: () => import('../views/Wishlist.vue') },
  { path: '/login', name: 'login', component: () => import('../views/Auth.vue') },
  { path: '/register', name: 'register', component: () => import('../views/Auth.vue'), props: { mode: 'register' } },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/StaticPage.vue'),
    props: { page: 'about' }
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('../views/StaticPage.vue'),
    props: { page: 'contact' }
  },
  {
    path: '/faq',
    name: 'faq',
    component: () => import('../views/StaticPage.vue'),
    props: { page: 'faq' }
  },
  {
    path: '/privacy-policy',
    name: 'privacy',
    component: () => import('../views/StaticPage.vue'),
    props: { page: 'privacy' }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { left: 0, top: 0 };
  }
});

router.beforeEach(async (to) => {
  const auth = useAuthStore();
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    await auth.fetchMe();
  }
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } };
  }
  return true;
});

export default router;
