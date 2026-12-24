<template>
  <div class="min-h-[85vh] flex items-center justify-center py-12 px-4">
    <div class="max-w-lg w-full bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xl">
            <div class="text-center mb-8">
        <h2 class="text-2xl font-black text-[#183153]">إنشاء حساب جديد في فُرصة</h2>
      </div>

      <form @submit.prevent="handleRegister" class="space-y-4">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">الاسم الكامل</label>
          <input
            v-model="form.name"
            type="text"
            required
            class="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl"
          />
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">البريد الإلكتروني</label>
          <input
            v-model="form.email"
            type="email"
            required
            class="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl"
          />
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">كلمة المرور (6 أحرف على الأقل)</label>
          <input
            v-model="form.password"
            type="password"
            required
            minlength="6"
            class="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl"
          />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">المؤهل العلمي</label>
            <select
              v-model="form.education_level"
              class="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl"
            >
              <option value="دبلوم">دبلوم</option>
              <option value="بكالوريوس">بكالوريوس</option>
              <option value="ماجستير">ماجستير</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">سنوات الخبرة</label>
            <input
              v-model.number="form.experience_years"
              type="number"
              min="0"
              class="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">التخصص</label>
          <input
            v-model="form.major"
            type="text"
            required
            class="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl"
          />
        </div>

        <p v-if="error" class="text-xs font-bold text-rose-600">{{ error }}</p>

        <button
          type="submit"
          :disabled="loading"
          class="w-full bg-[#2563EB] hover:bg-blue-700 disabled:opacity-50 text-white py-3.5 rounded-xl font-bold text-sm transition shadow-md"
        >
          {{ loading ? 'جاري التسجيل...' : 'إتمام التسجيل والدخول' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const authStore = useAuthStore();
const error = ref('');
const loading = ref(false);

const form = ref({
  name: '',
  email: '',
  password: '',
  role: 'user',
  education_level: 'بكالوريوس',
  major: 'علوم الحاسوب وتكنولوجيا المعلومات',
  experience_years: 1,
  skills: ['JavaScript', 'HTML5', 'Vue.js'],
  interests: ['تطوير الويب'],
});

const handleRegister = async () => {
  error.value = '';
  loading.value = true;
  try {
    await authStore.register(form.value);
    router.push('/dashboard');
  } catch (err) {
    if (err.response?.data?.errors) {
      error.value = Object.values(err.response.data.errors).flat()[0];
    } else {
      error.value = err.response?.data?.message || 'حدث خطأ أثناء إنشاء الحساب.';
    }
  } finally {
    loading.value = false;
  }
};
</script>