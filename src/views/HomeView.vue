<template>
  <div class="space-y-16 pb-16">
    <!-- Hero Section -->
    <section class="bg-gradient-to-b from-blue-50/60 via-white to-[#F8FAFC] pt-14 pb-16 border-b border-slate-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="inline-flex items-center gap-2 bg-blue-100/80 text-[#2563EB] px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold mb-6">
          <span class="w-2 h-2 rounded-full bg-[#2563EB]"></span>
          منصة اكتشاف الفرص والمطابقة الذكية الشاملة
        </div>

        <h1 class="text-4xl sm:text-5xl font-black text-[#183153] leading-tight mb-5">
          ابحث عن فرصتك القادمة بناءً على <span class="text-[#2563EB]">مهاراتك ومؤهلاتك</span>
        </h1>

        <p class="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base mb-8 leading-relaxed">
          تجمع لك منصة «فُرصة» أفضل الوظائف، المنح الدراسية، والتدريبات العملية في مكان واحد مع مساعد ذكي يقيس مدى توافقك.
        </p>

        <div class="max-w-3xl mx-auto bg-white p-2.5 rounded-2xl shadow-xl border border-slate-200 flex flex-col sm:flex-row gap-2 mb-12">
          <input
            v-model="quickSearch"
            type="text"
            placeholder="ابحث بالاسم، المسمى، أو المهارة..."
            class="flex-1 px-4 py-3 text-sm focus:outline-none bg-transparent"
            @keyup.enter="handleSearch"
          />
          <button
            @click="handleSearch"
            class="bg-[#2563EB] hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl font-bold text-sm transition shadow-md"
          >
            بحث سريع
          </button>
        </div>

        <!-- واجهة الإحصائيات الحية في الصفحة الرئيسية -->
        <div class="text-right max-w-6xl mx-auto">
          <AdminStatsSection :is-admin="false" />
        </div>
      </div>
    </section>

    <!-- التصنيفات -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h2 class="text-2xl font-black text-[#183153]">تصنيفات الفرص المتاحة</h2>
          <p class="text-xs text-slate-500 mt-1">استعرض الفرص حسب المجال الذي يهمك</p>
        </div>
        <router-link to="/explore" class="text-sm font-bold text-[#2563EB] hover:underline">
          عرض الكل ←
        </router-link>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <router-link
          v-for="cat in oppStore.categories"
          :key="cat.id"
          :to="`/explore?category_id=${cat.id}`"
          class="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-[#2563EB] hover:shadow-lg transition group text-right"
        >
          <div class="w-10 h-10 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center font-bold mb-3 group-hover:bg-[#2563EB] group-hover:text-white transition">
            ★
          </div>
          <span class="font-bold text-slate-800 text-sm group-hover:text-[#2563EB] transition">{{ cat.name }}</span>
        </router-link>
      </div>
    </section>

    <!-- أحدث الفرص -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h2 class="text-2xl font-black text-[#183153]">أحدث الفرص المنشورة</h2>
          <p class="text-xs text-slate-500 mt-1">فرص معتمدة محدثة مباشرة من قاعدة البيانات</p>
        </div>
        <router-link to="/explore" class="bg-[#183153] hover:bg-[#2563EB] text-white px-5 py-2.5 rounded-xl font-bold text-xs transition">
          تصفح جميع الفرص
        </router-link>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <OpportunityCard v-for="opp in latestOpportunities" :key="opp.id" :opportunity="opp" />
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useOpportunityStore } from '../stores/opportunities';
import OpportunityCard from '../components/opportunities/OpportunityCard.vue';
import AdminStatsSection from '../components/admin/AdminStatsSection.vue';

const router = useRouter();
const oppStore = useOpportunityStore();
const quickSearch = ref('');

const latestOpportunities = computed(() => oppStore.opportunities.slice(0, 3));

const handleSearch = () => {
  router.push(quickSearch.value.trim() ? { path: '/explore', query: { q: quickSearch.value.trim() } } : '/explore');
};

onMounted(async () => {
  await Promise.all([oppStore.fetchCategories(), oppStore.fetchOpportunities()]);
});
</script>