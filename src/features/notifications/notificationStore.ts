import { create } from 'zustand';
import type { AppNotification } from '../../types';

/**
 * Notification store state interface.
 */
interface NotificationState {
  notifications: AppNotification[];
  unreadCount: number;
  addNotification: (notification: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
}

/**
 * Zustand store for in-app notifications.
 */
export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [
    {
      id: '1',
      title: 'New Patient Assigned',
      message: 'Sarah Johnson has been assigned to Dr. Emily Chen.',
      type: 'info',
      read: false,
      timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
    },
    {
      id: '2',
      title: 'Critical Alert',
      message: 'Michael Roberts — vitals require immediate attention.',
      type: 'error',
      read: false,
      timestamp: new Date(Date.now() - 30 * 60000).toISOString(),
    },
    {
      id: '3',
      title: 'Appointment Reminder',
      message: 'Priya Patel has an appointment at 2:30 PM today.',
      type: 'warning',
      read: true,
      timestamp: new Date(Date.now() - 2 * 3600000).toISOString(),
    },
    {
      id: '4',
      title: 'Lab Results Ready',
      message: 'Lab results for James Thompson are now available.',
      type: 'success',
      read: true,
      timestamp: new Date(Date.now() - 5 * 3600000).toISOString(),
    },
  ],
  unreadCount: 2,

  addNotification: (notification) =>
    set((state) => {
      const newNotification: AppNotification = {
        ...notification,
        id: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
        read: false,
      };
      return {
        notifications: [newNotification, ...state.notifications],
        unreadCount: state.unreadCount + 1,
      };
    }),

  markAsRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
      unreadCount: Math.max(
        0,
        state.unreadCount -
          (state.notifications.find((n) => n.id === id && !n.read) ? 1 : 0)
      ),
    })),

  markAllAsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
      unreadCount: 0,
    })),

  clearAll: () => set({ notifications: [], unreadCount: 0 }),
}));
