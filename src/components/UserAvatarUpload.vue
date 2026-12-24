<template>
  <div class="flex items-center gap-5 p-5 bg-white rounded-2xl border border-slate-200">
    <div class="relative group w-20 h-20 rounded-full overflow-hidden border-2 border-blue-500 bg-slate-100 flex items-center justify-center shadow-inner">
      <img
        v-if="avatarPreview || authStore.currentUser?.avatar_url"
        :src="avatarPreview || authStore.currentUser?.avatar_url"
        alt="صورة المستخدم"
        class="w-full h-full object-cover"
      />
      <span v-else class="text-2xl font-black text-slate-400">
        {{ authStore.currentUser?.name?.charAt(0) || '👤' }}
      </span>

      <!-- مؤشر التحميل -->
      <div v-if="uploading" class="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-xs font-bold">
        جاري الرفع...
      </div>
    </div>

    <div class="space-y-2">
      <label class="inline-block bg-[#183153] hover:bg-[#2563EB] text-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition shadow-sm">
        <span>تغيير الصورة الشخصية</span>
        <input 
          type="file" 
          accept="image/png, image/jpeg, image/jpg, image/webp" 
          class="hidden" 
          @change="onFileSelected"
        />
      </label>
      <p class="text-[11px] text-slate-400">الصيغ المدعومة: PNG, JPG, WEBP (حد أقصى 2MB)</p>
      <p v-if="errorMsg" class="text-xs text-rose-500 font-bold">{{ errorMsg }}</p>
      <p v-if="successMsg" class="text-xs text-emerald-600 font-bold">{{ successMsg }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';
import api from '../services/api';

const authStore = useAuthStore();
const avatarPreview = ref(null);
const uploading = ref(false);
const errorMsg = ref('');
const successMsg = ref('');

const onFileSelected = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  errorMsg.value = '';
  successMsg.value = '';

  // التحقق من الحجم (2MB)
  if (file.size > 2 * 1024 * 1024) {
    errorMsg.value = 'حجم الصورة يجب ألا يتجاوز 2 ميجابايت.';
    return;
  }

  // عرض معاينة فورية
  avatarPreview.value = URL.createObjectURL(file);

  // إرسال الصورة عبر multipart/form-data
  const formData = new FormData();
  formData.append('avatar', file);

  uploading.value = true;
  try {
    const { data } = await api.post('/user/avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    // تحديث بيانات المستخدم في الـ Store
    authStore.currentUser = data.user;
    localStorage.setItem('forsa_user', JSON.stringify(data.user));
    successMsg.value = 'تم تحديث الصورة الشخصية بنجاح!';
  } catch (err) {
    errorMsg.value = err.response?.data?.message || 'فشل في رفع الصورة.';
    avatarPreview.value = null;
  } finally {
    uploading.value = false;
  }
};
</script>