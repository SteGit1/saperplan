import { defineStore } from 'pinia';
import { notifications } from '@/mocks/demoData';
import { createId } from '@/services/api/mockApi';
import type { NotificationItem } from '@/types/domain';

export const useNotificationsStore = defineStore('notifications', {
  state: () => ({
    items: notifications.map((item) => ({ ...item })) as NotificationItem[],
  }),

  getters: {
    unreadCount: (state) => state.items.filter((item) => !item.isRead).length,
    latest: (state) => state.items.slice(0, 5),
  },

  actions: {
    pushNotification(payload: Omit<NotificationItem, 'id' | 'createdAt' | 'isRead'>) {
      this.items.unshift({
        ...payload,
        id: createId('note'),
        createdAt: new Date().toISOString(),
        isRead: false,
      });
    },

    markRead(id: string) {
      const notification = this.items.find((item) => item.id === id);
      if (notification) {
        notification.isRead = true;
      }
    },

    markAllRead() {
      this.items.forEach((item) => {
        item.isRead = true;
      });
    },
  },
});
