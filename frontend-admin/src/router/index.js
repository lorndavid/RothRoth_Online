import { createRouter, createWebHistory } from 'vue-router';
import { useAdminStore } from '../stores/admin';

const routes = [
  { path: '/login', name: 'login', meta: { public: true }, component: () => import('../views/Login.vue') },
  { path: '/', name: 'dashboard', component: () => import('../views/Dashboard.vue') },
  { path: '/products', name: 'products', component: () => import('../views/Products.vue') },
  { path: '/promotions', name: 'promotions', component: () => import('../views/Promotions.vue') },
  { path: '/categories', name: 'categories', component: () => import('../views/Categories.vue') },
  { path: '/orders', name: 'orders', component: () => import('../views/Orders.vue') },
  { path: '/users', name: 'users', component: () => import('../views/Users.vue') },
  { path: '/inventory', name: 'inventory', component: () => import('../views/Inventory.vue') },
  { path: '/reviews', name: 'reviews', component: () => import('../views/Reviews.vue') },
  { path: '/settings', name: 'settings', component: () => import('../views/Settings.vue') }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach(async (to) => {
  const admin = useAdminStore();
  if (!to.meta.public && (!admin.isAuthenticated || !admin.sessionChecked)) {
    try {
      await admin.ensureSession();
    } catch {
      return '/login';
    }
  }
  if (!to.meta.public && !admin.isAuthenticated) return '/login';
  if (to.meta.public && admin.isAuthenticated) return '/';
  return true;
});

export default router;
