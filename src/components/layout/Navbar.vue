<template>
  <header class="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
      
      <!-- شعار المنصة -->
      <router-link to="/" class="flex items-center gap-3 group">
        <div class="w-11 h-11 rounded-xl bg-[#183153] flex items-center justify-center text-white font-extrabold text-xl shadow-md group-hover:bg-[#2563EB] transition">
          فُ
        </div>
        <div>
          <span class="text-2xl font-black text-[#183153] tracking-tight block">فُرصة</span>
          <span class="text-[10px] text-slate-500 uppercase tracking-widest block font-medium">Smart Match Platform</span>
        </div>
      </router-link>

      <!-- روابط التنقل الأساسية -->
      <nav class="hidden md:flex items-center gap-8 font-semibold text-slate-600">
        <router-link to="/" active-class="text-[#2563EB]" class="hover:text-[#2563EB] transition">الرئيسية</router-link>
        <router-link to="/explore" active-class="text-[#2563EB]" class="hover:text-[#2563EB] transition">استكشف الفرص</router-link>
        <router-link to="/ai-assistant" active-class="text-[#2563EB]" class="flex items-center gap-1.5 hover:text-[#2563EB] transition">
          <span class="relative flex h-2 w-2">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-[#2563EB]"></span>
          </span>
          المساعد الذكي (AI)
        </router-link>
      </nav>

      <!-- الجزء الخاص بالمستخدم ومبدل الأدوار التجريبية -->
      <div class="flex items-center gap-4">
        <!-- محاكي تبديل الأدوار لاختبار الـ SRS -->
        <div class="hidden lg:flex items-center gap-2 bg-slate-100 p-1 rounded-xl text-xs font-bold border border-slate-200">
          <span class="text-slate-500 px-2">الدور التجريبي:</span>
          <button 
            @click="authStore.switchDemoRole('user')"
            :class="authStore.currentUser?.role === 'user' ? 'bg-[#2563EB] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'"
            class="px-2.5 py-1 rounded-lg transition"
          >
            مستخدم
          </button>
          <button 
            @click="authStore.switchDemoRole('provider')"
            :class="authStore.currentUser?.role === 'provider' ? 'bg-[#2563EB] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'"
            class="px-2.5 py-1 rounded-lg transition"
          >
            مقدم فرص
          </button>
          <button 
            @click="authStore.switchDemoRole('admin')"
            :class="authStore.currentUser?.role === 'admin' ? 'bg-[#2563EB] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'"
            class="px-2.5 py-1 rounded-lg transition"
          >
            إدارة
          </button>
        </div>

        <!-- أزرار الدخول أو التوجه للوحة التحكم -->
        <div v-if="authStore.isAuthenticated" class="flex items-center gap-3">
          <router-link 
            to="/dashboard"
            class="bg-[#183153] hover:bg-[#2563EB] text-white px-4 py-2.5 rounded-xl font-bold text-sm transition shadow-sm flex items-center gap-2"
          >
            <span>لوحة التحكم</span>
            <span class="text-xs bg-white/20 px-2 py-0.5 rounded-md">{{ authStore.currentUser?.name }}</span>
          </router-link>
        </div>

        <div v-else class="flex items-center gap-2">
          <router-link to="/login" class="text-slate-700 hover:text-[#2563EB] px-3 py-2 font-bold text-sm transition">
            دخول
          </router-link>
          <router-link to="/register" class="bg-[#2563EB] hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-bold text-sm transition shadow-sm">
            حساب جديد
          </router-link>
        </div>
      </div>

    </div>
  </header>
</template>

<script setup>
import { useAuthStore } from '../../stores/auth';
const authStore = useAuthStore();
</script>   