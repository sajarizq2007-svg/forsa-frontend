<template>
  <div class="max-w-3xl mx-auto px-4 sm:px-6 py-10">
    <router-link :to="`/opportunity/${id}`" class="inline-flex items-center gap-1.5 text-sm font-bold text-slate-500 hover:text-[#2563EB] mb-6">
      ← العودة لتفاصيل الفرصة
    </router-link>

    <!-- ملخص الفرصة -->
    <div v-if="opportunity" class="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm mb-6">
      <span class="bg-blue-50 text-[#2563EB] px-3 py-1 rounded-lg text-xs font-bold">
        {{ opportunity.category?.name || 'فرصة' }}
      </span>
      <h1 class="text-xl sm:text-2xl font-black text-[#183153] mt-3">{{ opportunity.title }}</h1>
      <p class="text-xs font-semibold text-slate-500 mt-1">
        الجهة: {{ opportunity.organization_name }} | الموقع: {{ opportunity.location }}
      </p>
    </div>

    <!-- رسالة النجاح -->
    <div v-if="submitted" class="bg-emerald-50 border border-emerald-200 p-8 rounded-3xl text-center space-y-4">
      <div class="text-4xl">✅</div>
      <h2 class="text-xl font-black text-emerald-800">تم إرسال طلب التقديم بنجاح!</h2>
      <p class="text-sm text-emerald-700">تم حفظ بياناتك في قاعدة البيانات ويمكنك متابعة حالة الطلب من لوحة التحكم.</p>
      <div class="flex justify-center gap-3 pt-2">
        <router-link to="/dashboard" class="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl text-sm font-bold transition">
          متابعة طلباتي
        </router-link>
        <router-link to="/explore" class="bg-white border border-slate-200 text-slate-700 px-6 py-3 rounded-xl text-sm font-bold transition">
          تصفح فرص أخرى
        </router-link>
      </div>
    </div>

    <!-- نموذج التقديم -->
    <form v-else @submit.prevent="submitForm" class="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-5">
      <h2 class="text-lg font-black text-[#183153] border-b border-slate-100 pb-3">نموذج التقديم للفرصة</h2>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1.5">الاسم الكامل *</label>
          <input v-model="form.full_name" required type="text" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#2563EB]" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1.5">البريد الإلكتروني *</label>
          <input v-model="form.email" required type="email" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#2563EB]" />
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1.5">رقم الهاتف *</label>
          <input v-model="form.phone" required type="text" placeholder="059xxxxxxx" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#2563EB]" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1.5">سنوات الخبرة</label>
          <input v-model.number="form.experience_years" min="0" type="number" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#2563EB]" />
        </div>
      </div>

      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1.5">رابط معرض الأعمال أو LinkedIn (اختياري)</label>
        <input v-model="form.portfolio_url" type="url" placeholder="https://..." class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#2563EB]" />
      </div>

      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1.5">السيرة الذاتية (PDF أو Word - حد أقصى 5MB)</label>
        <input
          @change="handleFileChange"
          type="file"
          accept=".pdf,.doc,.docx"
          class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs file:ml-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-blue-50 file:text-[#2563EB] file:font-bold"
        />
      </div>

      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1.5">رسالة التقديم (20 حرفاً على الأقل) *</label>
        <textarea
          v-model="form.cover_letter"
          required
          minlength="20"
          rows="4"
          placeholder="اشرح باختصار سبب اهتمامك بهذه الفرصة وأبرز مهاراتك المناسبة لها..."
          class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#2563EB]"
        ></textarea>
      </div>

      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1.5">ملاحظات إضافية (اختياري)</label>
        <input v-model="form.notes" type="text" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#2563EB]" />
      </div>

      <div v-if="errorMsg" class="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-xs font-bold">
        {{ errorMsg }}
      </div>

      <button
        type="submit"
        :disabled="submitting"
        class="w-full bg-[#2563EB] hover:bg-blue-700 disabled:opacity-50 text-white py-3.5 rounded-2xl font-black text-sm transition shadow-lg"
      >
        {{ submitting ? 'جاري إرسال الطلب...' : 'إرسال طلب التقديم وحفظه' }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { useOpportunityStore } from '../stores/opportunities';

const route = useRoute();
const id = route.params.id;
const authStore = useAuthStore();
const oppStore = useOpportunityStore();

const opportunity = ref(null);
const submitting = ref(false);
const submitted = ref(false);
const errorMsg = ref('');

const form = ref({
  full_name: authStore.currentUser?.name || '',
  email: authStore.currentUser?.email || '',
  phone: authStore.currentUser?.phone || '',
  experience_years: authStore.currentUser?.experience_years || 0,
  portfolio_url: '',
  cover_letter: '',
  notes: '',
  cv: null,
});

const handleFileChange = (e) => {
  form.value.cv = e.target.files[0] || null;
};

const submitForm = async () => {
  submitting.value = true;
  errorMsg.value = '';
  try {
    const fd = new FormData();
    fd.append('full_name', form.value.full_name);
    fd.append('email', form.value.email);
    fd.append('phone', form.value.phone);
    fd.append('experience_years', form.value.experience_years ?? 0);
    fd.append('cover_letter', form.value.cover_letter);
    if (form.value.portfolio_url) fd.append('portfolio_url', form.value.portfolio_url);
    if (form.value.notes) fd.append('notes', form.value.notes);
    if (form.value.cv) fd.append('cv', form.value.cv);

    await oppStore.submitApplication(id, fd);
    submitted.value = true;
  } catch (err) {
    const errors = err.response?.data?.errors;
    if (errors) {
      errorMsg.value = Object.values(errors).flat()[0];
    } else {
      errorMsg.value = err.response?.data?.message || 'حدث خطأ أثناء إرسال الطلب.';
    }
  } finally {
    submitting.value = false;
  }
};

onMounted(async () => {
  opportunity.value = await oppStore.fetchOpportunityById(id);
});
</script>