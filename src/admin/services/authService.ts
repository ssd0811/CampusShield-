import { AdminUser } from '../types/auth';
import { storage } from './storage';

const AUTH_USER_KEY = 'campusshield_admin_user_sdmcet_v1';

export const DEFAULT_ADMIN: AdminUser = {
  id: 'USR-ADM-01',
  name: 'Dr. I. Shridhar',
  email: 'principal@sdmcet.ac.in',
  role: 'SuperAdmin',
  badgeId: 'ADM-001',
  title: 'Principal & Chief Executive, SDMCET Dharwad',
  department: 'Office of the Principal & SDMCET Campus Safety Board',
  avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
};

export const authService = {
  getCurrentUser: (): AdminUser | null => {
    return storage.get<AdminUser | null>(AUTH_USER_KEY, null);
  },

  login: async (email: string, password: string, rememberMe = true): Promise<AdminUser> => {
    await new Promise((resolve) => setTimeout(resolve, 350));

    // Allow default admin credentials or any campus admin format
    if (
      (email.toLowerCase() === 'principal@sdmcet.ac.in' && password === 'admin123') ||
      (email.toLowerCase() === 'admin@campusshield.edu' && password === 'admin123') ||
      (email.includes('@sdmcet.ac.in') && password.length >= 6) ||
      (email.includes('@campusshield.edu') && password.length >= 6)
    ) {
      const user: AdminUser = {
        ...DEFAULT_ADMIN,
        email: email.toLowerCase()
      };
      if (rememberMe) {
        storage.set(AUTH_USER_KEY, user);
      } else {
        sessionStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
      }
      return user;
    }

    throw new Error('Invalid email or password. Use admin@campusshield.edu / admin123');
  },

  logout: (): void => {
    storage.remove(AUTH_USER_KEY);
    sessionStorage.removeItem(AUTH_USER_KEY);
  },

  isAuthenticated: (): boolean => {
    return !!authService.getCurrentUser();
  }
};
