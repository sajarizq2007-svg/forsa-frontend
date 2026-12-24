<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <!-- زر العودة -->
    <div class="mb-6">
      <router-link to="/explore" class="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-[#2563EB] transition">
        <span>→</span> العودة إلى استكشاف الفرص
      </router-link>
    </div>

    <!-- حالة التحميل -->
    <div v-if="loading" class="text-center py-20 bg-white rounded-3xl border border-slate-200">
      <div class="text-[#2563EB] font-bold animate-pulse text-lg">جاري تحميل تفاصيل الفرصة...</div>
    </div>

    <!-- حالة الخطأ -->
    <div v-else-if="error" class="text-center py-16 bg-white rounded-3xl border border-rose-200 p-8">
      <div class="text-4xl mb-3">⚠️</div>
      <h2 class="text-lg font-bold text-rose-600 mb-2">{{ error }}</h2>
      <router-link to="/explore" class="bg-[#2563EB] text-white px-5 py-2.5 rounded-xl font-bold text-xs inline-block mt-3">
        تصفح الفرص الأخرى
      </router-link>
    </div>

    <!-- عرض تفاصيل الفرصة -->
    <div v-else-if="opportunity" class="space-y-6">
      <!-- البطاقة الرئيسية العلوية -->
      <div class="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6 mb-6">
          <div>
            <div class="flex items-center gap-2 mb-3">
              <span class="bg-blue-50 text-[#2563EB] text-xs font-black px-3 py-1 rounded-lg">
                {{ opportunity.category?.name || 'فرصة' }}
              </span>
              <span v-if="opportunity.is_remote" class="bg-emerald-50 text-emerald-700 text-xs font-bold px-2.5 py-1 rounded-lg">
                عن بُعد
              </span>
            </div>
            <h1 class="text-2xl sm:text-3xl font-black text-[#183153] leading-snug">
              {{ opportunity.title }}
            </h1>
            <p class="text-sm font-semibold text-slate-500 mt-2">
              الجهة المعلنة: <span class="text-slate-800 font-bold">{{ opportunity.organization_name }}</span>
              <span class="mx-2">•</span>
              الموقع: <span class="text-slate-800 font-bold">{{ opportunity.location }}</span>
            </p>
          </div>

          <!-- أزرار الإجراءات -->
          <div class="flex sm:flex-col gap-2 shrink-0">
            <router-link
              :to="`/opportunity/${opportunity.id}/apply`"
              class="flex-1 sm:flex-none text-center bg-[#2563EB] hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-black text-sm transition shadow-md"
            >
              التقديم الآن
            </router-link>
            <button
              @click="toggleSave"
              :class="isSaved ? 'bg-amber-50 text-amber-600 border border-amber-200' : 'bg-slate-100 text-slate-700'"
              class="px-4 py-3 rounded-2xl font-bold text-xs transition"
            >
              {{ isSaved ? '★ محفوظة' : '☆ حفظ الفرصة' }}
            </button>
          </div>
        </div>

        <!-- ملخص المعلومات السريعة -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50/70 p-4 rounded-2xl text-xs">
          <div>
            <span class="text-slate-400 block mb-1">المؤهل المطلوب</span>
            <span class="font-bold text-slate-800">{{ opportunity.education_level || 'غير محدد' }}</span>
          </div>
          <div>
            <span class="text-slate-400 block mb-1">سنوات الخبرة</span>
            <span class="font-bold text-slate-800">{{ opportunity.min_experience_years ? opportunity.min_experience_years + ' سنوات' : 'بدون خبرة' }}</span>
          </div>
          <div>
            <span class="text-slate-400 block mb-1">تاريخ النشر</span>
            <span class="font-bold text-slate-800">{{ opportunity.publish_date || 'متاح' }}</span>
          </div>
          <div>
            <span class="text-slate-400 block mb-1">آخر موعد للتقديم</span>
            <span class="font-bold text-rose-600">{{ opportunity.deadline }}</span>
          </div>
        </div>
      </div>

      <!-- بطاقة المطابقة الذكية للمستخدم المسجل -->
      <div v-if="matchResult" class="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-3xl p-6">
        <div class="flex items-center justify-between mb-3">
          <h3 class="font-black text-[#183153] text-sm sm:text-base flex items-center gap-2">
            <span>🎯</span> توافقك مع هذه الفرصة
          </h3>
          <span class="text-lg font-black text-[#2563EB] bg-white px-3 py-1 rounded-xl border border-blue-100">
            {{ matchResult.score }}%
          </span>
        </div>
        <div class="space-y-1.5 text-xs text-slate-600">
          <p v-for="(reason, idx) in matchResult.reasons" :key="idx">• {{ reason }}</p>
        </div>
        <div v-if="matchResult.missing_skills?.length" class="mt-3 pt-3 border-t border-blue-200/60">
          <span class="text-xs font-bold text-slate-700 block mb-1.5">مهارات ينصح باكتسابها:</span>
          <div class="flex flex-wrap gap-1.5">
            <span v-for="sk in matchResult.missing_skills" :key="sk" class="bg-rose-50 border border-rose-200 text-rose-700 px-2.5 py-0.5 rounded-lg text-[11px] font-bold">
              {{ sk }}
            </span>
          </div>
        </div>
      </div>

      <!-- تفاصيل الوصف والمهارات -->
      <div class="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 space-y-6">
        <div>
          <h3 class="text-base font-black text-[#183153] mb-3">تفاصيل ووصف الفرصة</h3>
          <p class="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
            {{ opportunity.description }}
          </p>
        </div>

        <div v-if="opportunity.required_skills && opportunity.required_skills.length">
          <h3 class="text-base font-black text-[#183153] mb-3">المهارات المطلوبة</h3>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="skill in opportunity.required_skills"
              :key="skill"
              class="bg-slate-100 text-[#183153] px-3 py-1.5 rounded-xl text-xs font-bold"
            >
              # {{ skill }}
            </span>
          </div>
        </div>

        <!-- رابط خارجي إن وُجد -->
        <div v-if="opportunity.apply_url" class="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>الرابط الأصلي للجهة:</span>
          <a :href="opportunity.apply_url" target="_blank" rel="noopener" class="text-[#2563EB] font-bold hover:underline">
            زيارة موقع الإعلان الرسمي ↗
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useOpportunityStore } from '../stores/opportunities';
import { useAuthStore } from '../stores/auth';

const route = useRoute();
const oppStore = useOpportunityStore();
const authStore = useAuthStore();

const opportunity = ref(null);
const matchResult = ref(null);
const loading = ref(true);
const error = ref('');

const isSaved = computed(() => {
  return oppStore.savedOpportunities.some(o => o.id === opportunity.value?.id);
});

const loadOpportunity = async () => {
  loading.value = true;
  error.value = '';
  try {
    const oppId = route.params.id;
    opportunity.value = await oppStore.fetchOpportunityById(oppId);

    // قياس المطابقة الذكية إن كان المستخدم مسجلاً
    if (authStore.isAuthenticated) {
      try {
        matchResult.value = await oppStore.fetchMatchDetails(oppId);
      } catch (e) {
        // تجاهل في حال تعثر المطابقة
      }
    }
  } catch (err) {
    error.value = err.response?.data?.message || 'تعذر العثور على الفرصة المطلوبة.';
  } finally {
    loading.value = false;
  }
};

const toggleSave = async () => {
  if (!authStore.isAuthenticated) {
    alert('يرجى تسجيل الدخول أولاً لحفظ الفرصة.');
    return;
  }
  if (opportunity.value) {
    await oppStore.toggleSaveOpportunity(opportunity.value.id);
  }
};

onMounted(async () => {
  await loadOpportunity();
  if (authStore.isAuthenticated) {
    await oppStore.fetchSavedOpportunities();
  }
});
</script>