import { defineStore } from 'pinia';
import { api } from '../services/api';
import { orderSeries, revenueSeries } from '../data/admin';
import { useNotificationStore } from './notifications';

const savedAdmin = localStorage.getItem('glow_admin');

export const useAdminStore = defineStore('admin', {
  state: () => ({
    user: savedAdmin ? JSON.parse(savedAdmin) : null,
    products: [],
    orders: [],
    users: [],
    reviews: [],
    categories: [],
    promotions: [],
    orderReport: {
      summary: {
        orders: 0,
        paidOrders: 0,
        pendingOrders: 0,
        paidRevenue: 0,
        pendingValue: 0,
        averagePaidOrder: 0
      },
      salesByDay: [],
      orders: []
    },
    loading: false,
    error: '',
    sessionChecked: false,
    overview: {
      stats: {
        orders: 0,
        products: 0,
        users: 0,
        reviews: 0,
        revenue: 0
      },
      lowStock: [],
      recentOrders: [],
      recentLogs: []
    },
    chartSeries: {
      revenue: revenueSeries,
      orders: orderSeries
    },
    dark: localStorage.getItem('glow_admin_theme') === 'dark'
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.user),
    revenue: (state) => state.overview.stats.revenue,
    lowStock: (state) => state.products.filter((product) => product.stock <= 55)
  },
  actions: {
    async login(payload) {
      this.error = '';
      const { data } = await api.post('/auth/login', payload);
      if (data.user?.role !== 'admin') throw new Error('This account is customer-only. Please sign in with an admin account.');
      this.setUser(data.user);
      this.sessionChecked = true;
      await this.bootstrap();
    },
    async logout() {
      try {
        await api.post('/auth/logout');
      } catch {
        // Local cleanup still needs to happen if the cookie is already gone.
      }
      this.user = null;
      this.sessionChecked = true;
      localStorage.removeItem('glow_admin');
    },
    async ensureSession() {
      try {
        const { data } = await api.get('/auth/me');
        if (data.user?.role !== 'admin') {
          throw new Error('This account is customer-only. Please sign in with an admin account.');
        }
        this.setUser(data.user);
        this.sessionChecked = true;
        return data.user;
      } catch (error) {
        this.user = null;
        this.sessionChecked = true;
        localStorage.removeItem('glow_admin');
        throw error;
      }
    },
    setUser(user) {
      this.user = user;
      localStorage.setItem('glow_admin', JSON.stringify(user));
    },
    toggleTheme() {
      this.dark = !this.dark;
      localStorage.setItem('glow_admin_theme', this.dark ? 'dark' : 'light');
      document.documentElement.classList.toggle('dark', this.dark);
    },
    async bootstrap() {
      try {
        await Promise.all([
          this.fetchOverview(),
          this.fetchProducts(),
          this.fetchCategories(),
          this.fetchPromotions(),
          this.fetchOrders(),
          this.fetchUsers(),
          this.fetchReviews()
        ]);
      } catch (error) {
        if (error.status === 401 || error.status === 403) {
          this.user = null;
          localStorage.removeItem('glow_admin');
        }
        throw error;
      }
    },
    async fetchOverview() {
      const { data } = await api.get('/admin/overview');
      this.overview = data.overview;
    },
    async fetchProducts() {
      this.loading = true;
      try {
        const { data } = await api.get('/products/admin/all?limit=100');
        this.products = Array.isArray(data.products) ? data.products.map(this.normalizeProduct) : [];
      } finally {
        this.loading = false;
      }
    },
    async fetchCategories() {
      const { data } = await api.get('/categories');
      this.categories = Array.isArray(data.categories) ? data.categories : [];
    },
    async addCategory(category) {
      this.error = '';
      const { data } = await api.post('/categories', category);
      this.categories.push(data.category);
      this.categories.sort((a, b) => Number(a.sortOrder || 0) - Number(b.sortOrder || 0) || a.name.localeCompare(b.name));
      useNotificationStore().success('Category created', `${data.category.name} is ready for products.`);
      return data.category;
    },
    async updateCategory(categoryId, category) {
      this.error = '';
      const { data } = await api.patch(`/categories/${categoryId}`, category);
      const index = this.categories.findIndex((entry) => entry._id === categoryId);
      if (index !== -1) this.categories[index] = data.category;
      else this.categories.push(data.category);
      this.categories.sort((a, b) => Number(a.sortOrder || 0) - Number(b.sortOrder || 0) || a.name.localeCompare(b.name));
      useNotificationStore().success('Category updated', `${data.category.name} was saved.`);
      return data.category;
    },
    async deleteCategory(categoryId) {
      this.error = '';
      await api.delete(`/categories/${categoryId}`);
      this.categories = this.categories.filter((entry) => entry._id !== categoryId);
      useNotificationStore().success('Category deleted', 'The category was removed.');
    },
    async fetchOrders(params = {}) {
      const { data } = await api.get('/orders', { params });
      this.orders = Array.isArray(data.orders)
        ? data.orders.map((order) => ({
            id: order.orderNumber || order._id,
            _id: order._id,
            raw: order,
            customer: order.user?.name || order.shippingAddress?.fullName || 'Customer',
            customerEmail: order.user?.email || '',
            telegram: order.user?.telegram || {},
            total: Number(order.total || 0),
            subtotal: Number(order.subtotal || 0),
            shippingFee: Number(order.shippingFee || 0),
            discount: Number(order.discount || 0),
            status: String(order.status || 'pending').replace(/^\w/, (match) => match.toUpperCase()),
            payment: order.payment?.status === 'paid' ? 'Paid' : 'Unpaid',
            paymentStatus: String(order.payment?.status || 'pending').replace(/^\w/, (match) => match.toUpperCase()),
            khqrState: String(order.payment?.khqr?.lastState || 'waiting').replace(/^\w/, (match) => match.toUpperCase()),
            transaction: order.payment?.transactionId || order.payment?.khqr?.md5 || '',
            lastCheckedAt: order.payment?.khqr?.lastCheckedAt || null,
            items: Array.isArray(order.items) ? order.items : [],
            address: order.shippingAddress || {},
            delivery:
              order.shippingAddress?.deliveryMode === 'duc'
                ? `DUC ${order.shippingAddress?.roomNumber || ''}`.trim()
                : order.shippingAddress?.street || 'Outside DUC',
            createdAt: order.createdAt,
            date: new Date(order.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            })
          }))
        : [];
    },
    async fetchOrderReport(params = {}) {
      const { data } = await api.get('/orders/report', { params });
      this.orderReport = data.report;
      return data.report;
    },
    async checkOrderPayment(orderId) {
      const { data } = await api.get(`/orders/${orderId}/check-khqr`);
      await this.fetchOrders();
      await this.fetchOverview();
      return data;
    },
    async markOrderPaid(orderId, payload = {}) {
      const { data } = await api.post(`/orders/${orderId}/mark-paid`, payload);
      await this.fetchOrders();
      await this.fetchOverview();
      useNotificationStore().success('Order marked paid', 'Payment status was updated and Telegram notification was attempted.');
      return data;
    },
    async deletePendingOrder(orderId) {
      await api.delete(`/orders/${orderId}`);
      this.orders = this.orders.filter((order) => order._id !== orderId);
      await this.fetchOverview();
      useNotificationStore().success('Pending order removed', 'The order was deleted and reserved stock was returned.');
    },
    async fetchUsers() {
      const { data } = await api.get('/users');
      this.users = Array.isArray(data.users)
        ? data.users.map((user) => ({
            id: user._id,
            name: user.name,
            email: user.email,
            orders: user.ordersCount || 0,
            status: user.role === 'admin' ? 'Admin' : 'Active'
          }))
        : [];
    },
    async fetchReviews() {
      const { data } = await api.get('/reviews');
      this.reviews = Array.isArray(data.reviews)
        ? data.reviews.map((review) => ({
            id: review._id,
            product: review.product?.name || 'Product',
            customer: review.user?.name || 'Customer',
            rating: review.rating,
            status: String(review.status || 'pending').replace(/^\w/, (match) => match.toUpperCase())
          }))
        : [];
    },
    async addProduct(product) {
      this.error = '';
      const { data } = await api.post('/products', product);
      this.products.unshift(this.normalizeProduct(data.product));
      await this.fetchOverview();
      useNotificationStore().success('Product created', `${data.product.name} is now in the catalog.`);
      return data.product;
    },
    async updateProduct(productId, product) {
      this.error = '';
      const { data } = await api.patch(`/products/${productId}`, product);
      const index = this.products.findIndex((entry) => entry._id === productId);
      if (index !== -1) this.products[index] = this.normalizeProduct(data.product);
      else this.products.unshift(this.normalizeProduct(data.product));
      await this.fetchOverview();
      useNotificationStore().success('Product updated', `${data.product.name} was saved.`);
      return data.product;
    },
    async archiveProduct(productId) {
      this.error = '';
      const { data } = await api.delete(`/products/${productId}`);
      const index = this.products.findIndex((entry) => entry._id === productId);
      if (index !== -1) this.products[index] = this.normalizeProduct(data.product);
      await this.fetchOverview();
      useNotificationStore().success('Product archived', `${data.product.name} was removed from the storefront.`);
      return data.product;
    },
    async restoreProduct(productId) {
      return this.updateProduct(productId, { status: 'active' });
    },
    async adjustStock(productId, delta, reason = '') {
      const { data } = await api.patch(`/admin/products/${productId}/stock`, { delta, reason });
      const index = this.products.findIndex((product) => product._id === productId);
      if (index !== -1) this.products[index] = this.normalizeProduct(data.product);
      await this.fetchOverview();
      return data.product;
    },
    async fetchPromotions() {
      const { data } = await api.get('/promotions');
      this.promotions = Array.isArray(data.promotions) ? data.promotions : [];
    },
    async addPromotion(promotion) {
      const { data } = await api.post('/promotions', promotion);
      this.promotions.unshift(data.promotion);
      await this.fetchProducts();
      useNotificationStore().success('Promotion created', `${data.promotion.title} is ready for the storefront.`);
      return data.promotion;
    },
    async updatePromotion(promotionId, promotion) {
      const { data } = await api.patch(`/promotions/${promotionId}`, promotion);
      const index = this.promotions.findIndex((entry) => entry._id === promotionId);
      if (index !== -1) this.promotions[index] = data.promotion;
      else this.promotions.unshift(data.promotion);
      await this.fetchProducts();
      useNotificationStore().success('Promotion updated', `${data.promotion.title} was saved.`);
      return data.promotion;
    },
    async deletePromotion(promotionId) {
      await api.delete(`/promotions/${promotionId}`);
      this.promotions = this.promotions.filter((entry) => entry._id !== promotionId);
      await this.fetchProducts();
      useNotificationStore().success('Promotion deleted', 'The promotion was removed from the storefront.');
    },
    normalizeProduct(product) {
      return {
        ...product,
        id: product.sku || product._id,
        categoryId: product.category?._id || product.category || '',
        category: product.category?.name || product.categorySlug || 'Uncategorized',
        status: String(product.status || 'active').replace(/^\w/, (match) => match.toUpperCase()),
        price: Number(product.price || 0),
        salePrice: Number(product.salePrice ?? product.price ?? 0),
        originalPrice: Number(product.originalPrice ?? product.price ?? 0),
        discountPercent: Number(product.discountPercent || 0),
        stock: Number(product.stock || 0)
      };
    }
  }
});
