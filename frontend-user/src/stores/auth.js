import { defineStore } from 'pinia';
import { api } from '../services/api';

const savedUser = localStorage.getItem('glow_user');

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: savedUser ? JSON.parse(savedUser) : null,
    loading: false
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.user),
    isAdmin: (state) => state.user?.role === 'admin'
  },
  actions: {
    async login(payload) {
      this.loading = true;
      try {
        const { data } = await api.post('/auth/login', payload);
        this.setUser(data.user);
        return data.user;
      } finally {
        this.loading = false;
      }
    },
    async register(payload) {
      this.loading = true;
      try {
        const { data } = await api.post('/auth/register', payload);
        this.setUser(data.user);
        return data.user;
      } finally {
        this.loading = false;
      }
    },
    async fetchMe() {
      try {
        const { data } = await api.get('/auth/me');
        this.setUser(data.user);
      } catch {
        this.clearUser();
      }
    },
    async logout() {
      try {
        await api.post('/auth/logout');
      } finally {
        this.clearUser();
      }
    },
    setUser(user) {
      const normalized = {
        ...user,
        avatar: user?.avatar?.url || user?.avatar || null
      };
      this.user = normalized;
      localStorage.setItem('glow_user', JSON.stringify(normalized));
    },
    clearUser() {
      this.user = null;
      localStorage.removeItem('glow_user');
    }
  }
});
