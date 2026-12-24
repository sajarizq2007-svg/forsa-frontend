import { defineStore } from 'pinia';
import api from '../services/api';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    currentUser: JSON.parse(localStorage.getItem('forsa_user')) || null,
    token: localStorage.getItem('forsa_token') || null,
  }),

  getters: {
    isAuthenticated: (state) => Boolean(state.token && state.currentUser),
    userRole: (state) => state.currentUser?.role || 'visitor',
    isRegisteredUser: (state) => state.currentUser?.role === 'user',
    isProvider: (state) => state.currentUser?.role === 'provider',
    isAdmin: (state) => ['admin', 'super_admin'].includes(state.currentUser?.role),
    isSuperAdmin: (state) => state.currentUser?.role === 'super_admin',
  },

  actions: {
    async login(email, password) {
      const { data } = await api.post('/login', { email, password });
      this.setSession(data.user, data.token);
      return data;
    },

    async register(userData) {
      const { data } = await api.post('/register', userData);
      this.setSession(data.user, data.token);
      return data;
    },

    async fetchProfile() {
      if (!this.token) return;
      const { data } = await api.get('/user/profile');
      this.currentUser = data;
      localStorage.setItem('forsa_user', JSON.stringify(data));
    },

    async updateProfile(updatedData) {
      const { data } = await api.put('/user/profile', updatedData);
      this.currentUser = data.user;
      localStorage.setItem('forsa_user', JSON.stringify(data.user));
      return data;
    },

    async logout() {
      try {
        if (this.token) await api.post('/logout');
      } catch (e) {
        // تجاهل الخطأ إن انتهت الجلسة
      } finally {
        this.currentUser = null;
        this.token = null;
        localStorage.removeItem('forsa_user');
        localStorage.removeItem('forsa_token');
      }
    },

    setSession(user, token) {
      this.currentUser = user;
      this.token = token;
      localStorage.setItem('forsa_user', JSON.stringify(user));
      localStorage.setItem('forsa_token', token);
    },
  },
});