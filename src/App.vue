<template>
  <div dir="rtl" class="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-800">
    <!-- شريط التنقل العلوي -->
    <header class="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200/80 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div class="flex items-center gap-8">
          <router-link to="/" class="flex items-center gap-2.5">
            <span class="w-9 h-9 rounded-xl bg-[#183153] text-white font-black flex items-center justify-center text-lg">
              فُ
            </span>
            <span class="text-xl font-black text-[#183153]">فُرصة</span>
          </router-link>

          <nav class="hidden md:flex items-center gap-6 text-sm font-bold text-slate-600">
            <router-link to="/" active-class="text-[#2563EB]" class="hover:text-[#2563EB] transition">
              الرئيسية
            </router-link>
            <router-link to="/explore" active-class="text-[#2563EB]" class="hover:text-[#2563EB] transition">
              استكشاف الفرص
            </router-link>
            <router-link to="/ai-assistant" active-class="text-[#2563EB]" class="hover:text-[#2563EB] transition">
              المساعد الذكي
            </router-link>
            <router-link
              v-if="authStore.isAuthenticated"
              to="/dashboard"
              active-class="text-[#2563EB]"
              class="hover:text-[#2563EB] transition"
            >
              {{ authStore.isAdmin ? 'لوحة الإدارة والإحصائيات' : 'لوحة التحكم' }}
            </router-link>
          </nav>
        </div>

        <!-- أزرار الحساب -->
        <div class="flex items-center gap-3">
          <template v-if="authStore.isAuthenticated">
            <router-link
              to="/dashboard"
              class="hidden sm:inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 transition"
            >
              <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
              {{ authStore.currentUser?.name }}
            </router-link>
            <button
              @click="handleLogout"
              class="text-xs font-bold text-rose-600 hover:bg-rose-50 px-3 py-2 rounded-xl border border-rose-200 transition"
            >
              خروج
            </button>
          </template>
          <template v-else>
            <router-link to="/login" class="text-xs sm:text-sm font-bold text-slate-700 hover:text-[#2563EB] px-3 py-2">
              دخول
            </router-link>
            <router-link
              to="/register"
              class="bg-[#2563EB] hover:bg-blue-700 text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-xl shadow-sm transition"
            >
              حساب جديد
            </router-link>
          </template>
        </div>
      </div>
    </header>

    <!-- محتوى الصفحات -->
    <main class="flex-1">
      <router-view />
    </main>

    <!-- التذييل -->
    <footer class="bg-[#183153] text-slate-300 py-8 mt-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <p class="font-bold text-white">منصة فُرصة © {{ new Date().getFullYear() }} — جميع الحقوق محفوظة</p>
        <div class="flex items-center gap-5">
          <router-link to="/explore" class="hover:text-white transition">الفرص</router-link>
          <router-link to="/ai-assistant" class="hover:text-white transition">المساعد الذكي</router-link>
          <router-link to="/dashboard" class="hover:text-white transition">لوحة التحكم</router-link>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { useAuthStore } from './stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const handleLogout = async () => {
  await authStore.logout();
  router.push('/login');
};
</script>