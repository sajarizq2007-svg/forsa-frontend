<template>
  <section class="py-2">
    <div class="flex items-center justify-between mb-6">
      <div>
        <h2 class="text-2xl font-black text-[#183153]">إحصائيات المنصة</h2>
        <p class="text-xs text-slate-500 mt-1">أرقام حية ومباشرة من قاعدة البيانات</p>
      </div>
      <button
        @click="fetchStats"
        class="px-3.5 py-2 text-xs font-bold bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl transition"
      >
        تحديث الإحصائيات
      </button>
    </div>

    <div v-if="loading" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="n in 4" :key="n" class="h-28 bg-slate-200/70 animate-pulse rounded-2xl"></div>
    </div>

    <div v-else class="space-y-6">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <p class="text-xs font-bold text-slate-500">الفرص المعتمدة</p>
          <p class="text-3xl font-black text-[#2563EB] mt-2">{{ stats.approved_opportunities ?? 0 }}</p>
          <span v-if="isAdmin" class="text-[11px] font-bold text-amber-600 mt-1 inline-block">
            معلقة للمراجعة: {{ stats.pending_opportunities ?? 0 }}
          </span>
        </div>

        <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <p class="text-xs font-bold text-slate-500">الباحثون عن الفرص</p>
          <p class="text-3xl font-black text-emerald-600 mt-2">{{ stats.total_users ?? 0 }}</p>
          <span v-if="isAdmin" class="text-[11px] text-slate-400 mt-1 inline-block">
            إجمالي الحسابات: {{ stats.total_accounts ?? 0 }}
          </span>
        </div>

        <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <p class="text-xs font-bold text-slate-500">مقدمو الفرص والجهات</p>
          <p class="text-3xl font-black text-[#183153] mt-2">{{ stats.total_providers ?? 0 }}</p>
          <span class="text-[11px] text-slate-400 mt-1 inline-block">جهات مسجلة بالمنصة</span>
        </div>

        <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <p class="text-xs font-bold text-slate-500">
            {{ isAdmin ? 'إجمالي طلبات التقديم' : 'التصنيفات المتاحة' }}
          </p>
          <p class="text-3xl font-black text-purple-600 mt-2">
            {{ isAdmin ? (stats.total_applications ?? 0) : (stats.total_categories ?? 0) }}
          </p>
          <span v-if="isAdmin" class="text-[11px] font-bold text-rose-600 mt-1 inline-block">
            بلاغات قيد الانتظار: {{ stats.pending_reports ?? 0 }}
          </span>
        </div>
      </div>

      <!-- توزيع الفرص حسب التصنيف (للمدراء) -->
      <div
        v-if="isAdmin && stats.opportunities_by_category?.length"
        class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm"
      >
        <h3 class="text-sm font-black text-[#183153] mb-4">توزيع الفرص حسب التصنيف</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div v-for="cat in stats.opportunities_by_category" :key="cat.id" class="space-y-1.5">
            <div class="flex justify-between text-xs">
              <span class="text-slate-700 font-bold">{{ cat.name }}</span>
              <span class="text-slate-500 font-black">{{ cat.total }}</span>
            </div>
            <div class="w-full bg-slate-100 rounded-full h-2">
              <div
                class="bg-[#2563EB] h-2 rounded-full transition-all duration-500"
                :style="{ width: calcPercentage(cat.total) + '%' }"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../../services/api';

const props = defineProps({
  isAdmin: { type: Boolean, default: true },
});

const stats = ref({});
const loading = ref(false);

const fetchStats = async () => {
  loading.value = true;
  try {
    const endpoint = props.isAdmin ? '/admin/stats' : '/public-stats';
    const { data } = await api.get(endpoint);
    stats.value = data;
  } catch (err) {
    console.error('فشل جلب الإحصائيات:', err);
  } finally {
    loading.value = false;
  }
};

const calcPercentage = (count) => {
  const total = stats.value.total_opportunities || 1;
  return Math.min(Math.round((count / total) * 100), 100);
};

onMounted(fetchStats);
</script>