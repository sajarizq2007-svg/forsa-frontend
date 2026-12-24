<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <div class="mb-8">
      <h1 class="text-3xl font-black text-[#183153]">استكشاف جميع الفرص</h1>
      <p class="text-sm text-slate-500 mt-1">ابحث وصفّ الفرص حسب المجال أو الترتيب</p>
    </div>

    <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm mb-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div class="md:col-span-2">
          <label class="block text-xs font-bold text-slate-600 mb-2">البحث بالكلمات المفتاحية</label>
          <input
            v-model="filters.q"
            @input="onSearch"
            type="text"
            placeholder="اسم الفرصة، الوصف، أو الجهة..."
            class="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#2563EB]"
          />
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-600 mb-2">نوع الفرصة</label>
          <select
            v-model="filters.category_id"
            @change="load(1)"
            class="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#2563EB]"
          >
            <option value="all">جميع التصنيفات</option>
            <option v-for="cat in oppStore.categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
          </select>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-600 mb-2">الترتيب حسب</label>
          <select
            v-model="filters.sort"
            @change="load(1)"
            class="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#2563EB]"
          >
            <option value="newest">الأحدث نشراً</option>
            <option value="deadline">الأقرب انتهاءً</option>
          </select>
        </div>
      </div>
    </div>

    <div class="flex items-center justify-between mb-6">
      <span class="text-sm font-bold text-slate-600">إجمالي النتائج: ({{ oppStore.pagination.total }}) فرصة</span>
      <button v-if="filters.q || filters.category_id !== 'all'" @click="resetFilters" class="text-xs text-rose-500 font-bold hover:underline">
        إعادة تعيين الفلاتر ✕
      </button>
    </div>

    <div v-if="oppStore.loading" class="text-center py-16 text-slate-400 font-bold">جاري تحميل الفرص...</div>

    <div v-else-if="oppStore.opportunities.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <OpportunityCard v-for="opp in oppStore.opportunities" :key="opp.id" :opportunity="opp" />
    </div>

    <div v-else class="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300 p-8">
      <h3 class="text-lg font-bold text-slate-700 mb-2">لم نجد أي فرص تطابق هذا البحث</h3>
      <button @click="resetFilters" class="bg-[#2563EB] text-white px-5 py-2.5 rounded-xl font-bold text-xs">
        عرض جميع الفرص
      </button>
    </div>

    <!-- Pagination -->
    <div v-if="oppStore.pagination.last_page > 1" class="flex justify-center gap-2 mt-10">
      <button
        @click="load(oppStore.pagination.current_page - 1)"
        :disabled="oppStore.pagination.current_page === 1"
        class="px-4 py-2 border bg-white rounded-xl text-xs font-bold disabled:opacity-40"
      >
        السابق
      </button>
      <span class="px-4 py-2 text-xs font-bold text-slate-600">
        صفحة {{ oppStore.pagination.current_page }} من {{ oppStore.pagination.last_page }}
      </span>
      <button
        @click="load(oppStore.pagination.current_page + 1)"
        :disabled="oppStore.pagination.current_page === oppStore.pagination.last_page"
        class="px-4 py-2 border bg-white rounded-xl text-xs font-bold disabled:opacity-40"
      >
        التالي
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useOpportunityStore } from '../stores/opportunities';
import OpportunityCard from '../components/opportunities/OpportunityCard.vue';

const route = useRoute();
const oppStore = useOpportunityStore();
const filters = ref({ q: '', category_id: 'all', sort: 'newest' });
let timer = null;

const load = (page = 1) => {
  oppStore.fetchOpportunities({ ...filters.value, page });
};

const onSearch = () => {
  clearTimeout(timer);
  timer = setTimeout(() => load(1), 400);
};

const resetFilters = () => {
  filters.value = { q: '', category_id: 'all', sort: 'newest' };
  load(1);
};

onMounted(async () => {
  if (route.query.q) filters.value.q = route.query.q;
  if (route.query.category_id) filters.value.category_id = route.query.category_id;
  await oppStore.fetchCategories();
  load(1);
});
</script>