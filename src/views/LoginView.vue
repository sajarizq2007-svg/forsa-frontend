<template>
  <div class="min-h-[80vh] flex items-center justify-center py-12 px-4">
    <div class="max-w-md w-full bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xl">
      <div class="text-center mb-8">
        <div class="w-12 h-12 bg-[#183153] text-white rounded-2xl flex items-center justify-center font-black text-2xl mx-auto mb-3">فُ</div>
        <h2 class="text-2xl font-black text-[#183153]">تسجيل الدخول إلى فُرصة</h2>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">البريد الإلكتروني</label>
          <input v-model="email" type="email" required class="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">كلمة المرور</label>
          <input v-model="password" type="password" required class="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl" />
        </div>
        <p v-if="error" class="text-xs font-bold text-rose-600">{{ error }}</p>
        <button type="submit" :disabled="loading" class="w-full bg-[#183153] hover:bg-[#2563EB] text-white py-3.5 rounded-xl font-bold text-sm transition">
          {{ loading ? 'جاري الدخول...' : 'تسجيل الدخول' }}
        </button>
      </form>

      <div class="mt-8 pt-6 border-t border-slate-100">
        <span class="block text-center text-xs font-bold text-slate-400 mb-3">دخول سريع لحسابات الـ Seeder:</span>
        <div class="grid grid-cols-2 gap-2">
          <button @click="quickLogin('ahmad@example.com')" class="p-2 text-xs font-bold bg-blue-50 text-[#2563EB] rounded-xl">باحث (أحمد)</button>
          <button @click="quickLogin('provider@masar.com')" class="p-2 text-xs font-bold bg-slate-100 text-slate-700 rounded-xl">مقدم فرص</button>
          <button @click="quickLogin('admin@forsa.com')" class="p-2 text-xs font-bold bg-emerald-50 text-emerald-700 rounded-xl">مدير نظام</button>
          <button @click="quickLogin('superadmin@forsa.com')" class="p-2 text-xs font-bold bg-purple-50 text-purple-700 rounded-xl">المدير الأعلى</button>
        </div>
      </div>
    </div>
    <div class="mt-8 pt-6 border-t border-slate-100">
        <span class="block text-center text-xs font-bold text-slate-400 mb-3">دخول سريع لحسابات الـ Seeder:</span>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" @click="quickLogin('user@forsa.com')" class="p-2 text-xs font-bold bg-blue-50 text-[#2563EB] rounded-xl hover:bg-blue-100 transition">باحث (سارة)</button>
          <button type="button" @click="quickLogin('provider1@forsa.com')" class="p-2 text-xs font-bold bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition">مقدم فرص</button>
          <button type="button" @click="quickLogin('admin@forsa.com')" class="p-2 text-xs font-bold bg-emerald-50 text-emerald-700 rounded-xl hover:bg-emerald-100 transition">مدير نظام</button>
          <button type="button" @click="quickLogin('superadmin@forsa.com')" class="p-2 text-xs font-bold bg-purple-50 text-purple-700 rounded-xl hover:bg-purple-100 transition">المدير الأعلى</button>
        </div>
      </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

const email = ref('');
const password = ref('');
const error = ref('');
const loading = ref(false);

const submit = async (mail, pass) => {
  loading.value = true;
  error.value = '';
  try {
    await authStore.login(mail, pass);
    router.push(route.query.redirect || '/dashboard');
  } catch (err) {
    if (!err.response) {
      error.value = 'تعذر الاتصال بالسيرفر! تأكد أن php artisan serve يعمل على المنفذ 8000.';
    } else if (err.response.data?.errors) {
      error.value = Object.values(err.response.data.errors).flat()[0];
    } else {
      error.value = err.response.data?.message || `خطأ (${err.response.status})`;
    }
  } finally {
    loading.value = false;
  }
};

const handleLogin = () => submit(email.value, password.value);
const quickLogin = (mail) => submit(mail, 'password123');
</script>