import { defineStore } from 'pinia';
import { api } from '../services/api';
import { categories as fallbackCategories, products as fallbackProducts } from '../data/catalog';

export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    products: [],
    categories: fallbackCategories,
    loading: false,
    categoryLoading: false,
    activeCategory: 'all'
  }),
  getters: {
    bestSellers: (state) => state.products.filter((product) => product.isBestSeller),
    newArrivals: (state) => state.products.filter((product) => product.isNew),
    filteredProducts: (state) =>
      state.activeCategory === 'all'
        ? state.products
        : state.products.filter((product) => product.category === state.activeCategory),
    promotedProducts: (state) => state.products.filter((product) => product.hasPromotion)
  },
  actions: {
    async fetchProducts(params = {}) {
      this.loading = true;
      try {
        const { data } = await api.get('/products', { params });
        this.products = Array.isArray(data.products) ? data.products.map(this.normalizeProduct) : [];
      } catch {
        this.products = fallbackProducts;
      } finally {
        this.loading = false;
      }
    },
    async fetchCategories() {
      this.categoryLoading = true;
      try {
        const { data } = await api.get('/categories');
        this.categories = Array.isArray(data.categories)
          ? data.categories.map(this.normalizeCategory)
          : fallbackCategories;
      } catch {
        this.categories = fallbackCategories;
      } finally {
        this.categoryLoading = false;
      }
    },
    async fetchProduct(idOrSlug) {
      const { data } = await api.get(`/products/${idOrSlug}`);
      const normalized = this.normalizeProduct(data.product);
      const existingIndex = this.products.findIndex(
        (product) => product._id === normalized._id || product.slug === normalized.slug
      );

      if (existingIndex === -1) this.products.unshift(normalized);
      else this.products.splice(existingIndex, 1, normalized);

      return normalized;
    },
    setCategory(slug) {
      this.activeCategory = slug;
    },
    findProduct(slug) {
      return this.products.find((product) => product.slug === slug || product._id === slug);
    },
    normalizeProduct(product) {
      const fallbackCategory = fallbackCategories.find(
        (entry) => entry.slug === (product.categorySlug || product.category?.slug || product.category)
      );
      const originalPrice = Number(product.originalPrice ?? product.price ?? 0);
      const salePrice = Number(product.salePrice ?? product.price ?? 0);
      const hasPromotion = Boolean(product.hasPromotion || product.promotion);
      return {
        ...product,
        category: product.categorySlug || product.category?.slug || product.category,
        isNew: Boolean(product.isNew ?? product.isNewArrival),
        categoryName: product.category?.name || fallbackCategory?.name || 'Skincare',
        image:
          product.image ||
          product.images?.[0]?.url ||
          fallbackCategory?.image ||
          'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85',
        gallery:
          product.gallery?.length
            ? product.gallery
            : product.images?.map((image) => image.url).filter(Boolean) || [],
        ingredients: Array.isArray(product.ingredients) ? product.ingredients : [],
        rating: Number(product.rating || 0),
        reviews: Number(product.reviews || 0),
        price: salePrice,
        originalPrice,
        salePrice,
        oldPrice: hasPromotion ? originalPrice : product.oldPrice ? Number(product.oldPrice) : null,
        hasPromotion,
        promotion: product.promotion || null,
        discountPercent: Number(product.discountPercent || product.promotion?.discountPercent || 0),
        stock: Number(product.stock || 0),
        badge:
          product.promotion?.badgeText ||
          product.badge ||
          (product.isBestSeller
            ? 'Best Seller'
            : product.isNew ?? product.isNewArrival
              ? 'New'
              : product.category?.name || fallbackCategory?.name || 'Ritual')
      };
    },
    normalizeCategory(category) {
      const fallback = fallbackCategories.find((entry) => entry.slug === category.slug);
      return {
        ...category,
        image:
          category.image?.url ||
          category.image ||
          fallback?.image ||
          'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=85',
        copy: category.description || fallback?.copy || 'Curated essentials for a balanced skincare ritual.'
      };
    }
  }
});
