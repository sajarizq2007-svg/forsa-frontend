import { defineStore } from 'pinia';
import api from '../services/api';

export const useOpportunityStore = defineStore('opportunities', {
  state: () => ({
    opportunities: [],
    pagination: { current_page: 1, last_page: 1, total: 0 },
    categories: [],
    savedOpportunities: [],
    applications: [],
    loading: false,
  }),

  actions: {
    async fetchCategories() {
      const { data } = await api.get('/categories');
      this.categories = data;
    },

    async fetchOpportunities(params = {}) {
      this.loading = true;
      try {
        const { data } = await api.get('/opportunities', { params });
        this.opportunities = data.data || [];
        this.pagination = {
          current_page: data.current_page || 1,
          last_page: data.last_page || 1,
          total: data.total || 0,
        };
      } finally {
        this.loading = false;
      }
    },

    async fetchOpportunityById(id) {
      const { data } = await api.get(`/opportunities/${id}`);
      return data;
    },

    async fetchMatchDetails(id) {
      const { data } = await api.get(`/opportunities/${id}/match`);
      return data;
    },

    async fetchSavedOpportunities() {
      const { data } = await api.get('/user/saved-opportunities');
      this.savedOpportunities = data;
    },

    async toggleSaveOpportunity(opportunityId) {
      const { data } = await api.post(`/opportunities/${opportunityId}/toggle-save`);
      await this.fetchSavedOpportunities();
      return data;
    },

    async submitApplication(opportunityId, formData) {
      const { data } = await api.post(`/opportunities/${opportunityId}/apply`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      await this.fetchApplicationsTracker();
      return data;
    },

    async fetchApplicationsTracker() {
      const { data } = await api.get('/user/applications');
      this.applications = data;
    },

    async updateApplicationStatus(opportunityId, status, notes = '') {
      const { data } = await api.post(`/opportunities/${opportunityId}/apply-status`, { status, notes });
      await this.fetchApplicationsTracker();
      return data;
    },
  },
});