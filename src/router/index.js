import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import { useAuthStore } from '../stores/auth';

const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/explore', name: 'Explore', component: () => import('../views/ExploreView.vue') },
  {
    path: '/opportunity/:id',
    name: 'OpportunityDetails',
    component: () => import('../views/OpportunityDetailsView.vue'),
    props: true,
  },
  {
    path: '/opportunity/:id/apply',
    name: 'ApplyOpportunity',
    component: () => import('../views/ApplyOpportunityView.vue'),
    meta: { requiresAuth: true },
    props: true,
  },
  { path: '/ai-assistant', name: 'AIAssistant', component: () => import('../views/AIAssistantView.vue') },
  { path: '/login', name: 'Login', component: () => import('../views/LoginView.vue') },
  { path: '/register', name: 'Register', component: () => import('../views/RegisterView.vue') },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../views/DashboardView.vue'),
    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
});

router.beforeEach((to) => {
  const authStore = useAuthStore();
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return { path: '/login', query: { redirect: to.fullPath } };
  }
});

export default router;