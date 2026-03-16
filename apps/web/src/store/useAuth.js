import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import apiClient from '../lib/api';

/**
 * ByLian Gadget - Master Auth Store
 * Senior Grade: Persistence & Session Orchestration
 */
export const useAuth = create()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      // ALGORITHM: Hydrate Session (Check if cookie is still valid)
      checkSession: async () => {
        set({ isLoading: true });
        try {
          const res = await apiClient.get('/auth/me');
          set({ user: res.data.user, isAuthenticated: true });
        } catch (err) {
          set({ user: null, isAuthenticated: false });
        } finally {
          set({ isLoading: false });
        }
      },

      login: async (email, password) => {
        set({ isLoading: true });
        try {
          const res = await apiClient.post('/auth/login', { email, password });
          set({ user: res.data.data.user, isAuthenticated: true });
          return { success: true };
        } catch (err) {
          return { success: false, message: err.response?.data?.message || 'Login Gagal' };
        } finally {
          set({ isLoading: false });
        }
      },

      logout: async () => {
        try {
          await apiClient.post('/auth/logout');
        } finally {
          set({ user: null, isAuthenticated: false });
          window.location.href = '/';
        }
      }
    }),
    {
      name: 'bylian-auth-storage', // Persist in localStorage
    }
  )
);
