<template>
  <div class="bg-white rounded-2xl border border-slate-200/80 hover:border-blue-400 transition-all duration-300 hover:shadow-xl p-6 flex flex-col justify-between group">
    <div>
      <div class="flex items-center justify-between gap-3 mb-4">
        <span class="bg-blue-50 text-[#2563EB] px-3 py-1 rounded-lg text-xs font-bold border border-blue-100">
          {{ opportunity.category?.name || 'فرصة متنوعة' }}
        </span>

        <button
          v-if="authStore.isAuthenticated"
          @click.prevent="oppStore.toggleSaveOpportunity(opportunity.id)"
          class="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition"
          :class="{ 'text-rose-500 bg-rose-50': isSaved }"
          title="حفظ الفرصة"
        >
          <svg class="w-5 h-5" :fill="isSaved ? 'currentColor' : 'none'" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      <router-link :to="`/opportunity/${opportunity.id}`" class="block">
        <h3 class="text-lg font-bold text-[#183153] group-hover:text-[#2563EB] transition line-clamp-1 mb-2">
          {{ opportunity.title }}
        </h3>
      </router-link>

      <p class="text-sm font-semibold text-slate-500 mb-4 flex items-center gap-1.5">
        <span>🏢</span>
        <span>{{ opportunity.organization_name }}</span>
      </p>

      <div class="flex flex-wrap items-center gap-2 text-xs text-slate-600 mb-5">
        <span class="bg-slate-100 px-2.5 py-1 rounded-md">📍 {{ opportunity.location }}</span>
        <span class="bg-slate-100 px-2.5 py-1 rounded-md">🎓 {{ opportunity.education_level }}</span>
        <span class="bg-slate-100 px-2.5 py-1 rounded-md">💼 خبرة: {{ opportunity.min_experience_years }} سنوات</span>
      </div>

      <div class="flex flex-wrap gap-1.5 mb-6">
        <span
          v-for="skill in (opportunity.required_skills || []).slice(0, 3)"
          :key="skill"
          class="bg-slate-50 text-slate-700 border border-slate-200/60 px-2 py-0.5 rounded text-[11px] font-medium"
        >
          {{ skill }}
        </span>
      </div>
    </div>

    <div class="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
      <div class="text-slate-500">
        <span>ينتهي في: </span>
        <strong class="text-[#DC2626] font-bold">{{ formatDate(opportunity.deadline) }}</strong>
      </div>
      <router-link
        :to="`/opportunity/${opportunity.id}`"
        class="bg-[#183153] hover:bg-[#2563EB] text-white px-4 py-2 rounded-xl font-bold transition shadow-sm"
      >
        تفاصيل الفرصة
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useOpportunityStore } from '../../stores/opportunities';
import { useAuthStore } from '../../stores/auth';

const props = defineProps({
  opportunity: { type: Object, required: true },
});

const oppStore = useOpportunityStore();
const authStore = useAuthStore();

const isSaved = computed(() =>
  oppStore.savedOpportunities.some((s) => s.id === props.opportunity.id)
);

const formatDate = (val) => (val ? String(val).slice(0, 10) : 'غير محدد');
</script>