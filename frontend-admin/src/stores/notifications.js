import { defineStore } from 'pinia';

export const useNotificationStore = defineStore('notifications', {
  state: () => ({
    items: []
  }),
  actions: {
    push(notification) {
      const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
      this.items.push({
        id,
        type: 'success',
        title: 'Saved',
        message: '',
        ...notification
      });
      window.setTimeout(() => this.remove(id), notification.timeout || 4200);
    },
    success(title, message = '') {
      this.push({ type: 'success', title, message });
    },
    error(title, message = '') {
      this.push({ type: 'error', title, message, timeout: 6000 });
    },
    remove(id) {
      this.items = this.items.filter((item) => item.id !== id);
    }
  }
});
