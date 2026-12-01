import { StudentNotification } from '../types/notification';

const NOTIFICATIONS_KEY = 'campusshield_notifications_sdmcet_clean_v1';

const SEED_NOTIFICATIONS: StudentNotification[] = [];

function getStoredNotifications(): StudentNotification[] {
  try {
    const raw = localStorage.getItem(NOTIFICATIONS_KEY);
    if (!raw) {
      localStorage.removeItem('campusshield_notifications_store');
      localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(SEED_NOTIFICATIONS));
      return SEED_NOTIFICATIONS;
    }
    return JSON.parse(raw);
  } catch {
    return SEED_NOTIFICATIONS;
  }
}

function saveNotifications(notifications: StudentNotification[]): void {
  try {
    localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications));
  } catch (e) {
    console.error('Failed to save notifications:', e);
  }
}

export const notificationService = {
  async getNotifications(studentId: string): Promise<StudentNotification[]> {
    await new Promise((r) => setTimeout(r, 250));
    const all = getStoredNotifications();
    return all.filter((n) => n.studentId === studentId);
  },

  async markNotificationAsRead(notificationId: string): Promise<void> {
    const all = getStoredNotifications();
    const updated = all.map((n) => (n.id === notificationId ? { ...n, read: true } : n));
    saveNotifications(updated);
  },

  async markAllNotificationsAsRead(studentId: string): Promise<void> {
    const all = getStoredNotifications();
    const updated = all.map((n) => (n.studentId === studentId ? { ...n, read: true } : n));
    saveNotifications(updated);
  },

  async addNotification(notification: Omit<StudentNotification, 'id' | 'createdAt'>): Promise<StudentNotification> {
    const newNotif: StudentNotification = {
      ...notification,
      id: `notif_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    const all = getStoredNotifications();
    saveNotifications([newNotif, ...all]);
    return newNotif;
  },
};
