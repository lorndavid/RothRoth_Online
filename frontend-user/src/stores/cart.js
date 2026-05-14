import { defineStore } from 'pinia';
import { api } from '../services/api';
import { useNotificationStore } from './notifications';

function normalizeProduct(product) {
  const originalPrice = Number(product.originalPrice ?? product.price ?? 0);
  const salePrice = Number(product.salePrice ?? product.price ?? 0);
  const hasPromotion = Boolean(product.hasPromotion || product.promotion);
  return {
    ...product,
    image: product.image || product.images?.[0]?.url,
    category: product.categorySlug || product.category?.slug || product.category,
    price: salePrice,
    salePrice,
    originalPrice,
    oldPrice: hasPromotion ? originalPrice : product.oldPrice ? Number(product.oldPrice) : null,
    hasPromotion,
    promotion: product.promotion || null,
    discountPercent: Number(product.discountPercent || product.promotion?.discountPercent || 0),
    rating: Number(product.rating || 0),
    reviews: Number(product.reviews || 0)
  };
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
    wishlist: [],
    loading: false,
    wishlistLoading: false
  }),
  getters: {
    count: (state) => state.items.reduce((sum, item) => sum + item.quantity, 0),
    wishlistCount: (state) => state.wishlist.length,
    subtotal: (state) => state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    shipping: () => 0,
    shippingFor: () => (deliveryMode) => (deliveryMode === 'outside' ? 2 : 0),
    total() {
      return this.subtotal + this.shipping;
    },
    totalFor() {
      return (deliveryMode) => this.subtotal + this.shippingFor(deliveryMode);
    }
  },
  actions: {
    hydrateCart(cart) {
      this.items = Array.isArray(cart?.items)
        ? cart.items.map((item) => ({
            ...normalizeProduct(item.product || {}),
            quantity: Number(item.quantity || 1)
          }))
        : [];
    },
    hydrateWishlist(wishlist) {
      this.wishlist = Array.isArray(wishlist?.products)
        ? wishlist.products.map((product) => normalizeProduct(product))
        : [];
    },
    async fetchCart() {
      this.loading = true;
      try {
        const { data } = await api.get('/cart');
        this.hydrateCart(data.cart);
      } catch (error) {
        if (error?.statusCode === 401 || error?.status === 401) this.items = [];
        else throw error;
      } finally {
        this.loading = false;
      }
    },
    async fetchWishlist() {
      this.wishlistLoading = true;
      try {
        const { data } = await api.get('/wishlist');
        this.hydrateWishlist(data.wishlist);
      } catch (error) {
        if (error?.statusCode === 401 || error?.status === 401) this.wishlist = [];
        else throw error;
      } finally {
        this.wishlistLoading = false;
      }
    },
    async addItem(product, quantity = 1) {
      const { data } = await api.post('/cart/items', { productId: product._id, quantity });
      this.hydrateCart(data.cart);
      useNotificationStore().success('Added to cart', `${product.name} was added to your bag.`);
    },
    async updateQuantity(productId, quantity) {
      if (quantity <= 0) {
        await this.removeItem(productId);
        return;
      }

      const { data } = await api.patch(`/cart/items/${productId}`, { quantity });
      this.hydrateCart(data.cart);
      useNotificationStore().success('Cart updated', 'Item quantity was saved.');
    },
    async removeItem(productId) {
      const { data } = await api.delete(`/cart/items/${productId}`);
      this.hydrateCart(data.cart);
      useNotificationStore().success('Removed from cart', 'The item was removed from your bag.');
    },
    async toggleWishlist(product) {
      const { data } = await api.post('/wishlist/toggle', { productId: product._id });
      this.hydrateWishlist(data.wishlist);
      useNotificationStore().success('Wishlist updated', `${product.name} was updated in your wishlist.`);
    },
    async clearCart() {
      await api.delete('/cart');
      this.items = [];
    }
  }
});
