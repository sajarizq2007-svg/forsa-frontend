<template>
  <div class="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-6">
    <!-- شريط الرأس والأزرار -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
      <div>
        <h2 class="text-xl font-black text-[#183153]">إدارة الفرص (صلاحيات المدير)</h2>
        <p class="text-xs text-slate-500 mt-1">إضافة، تعديل، أو حذف أي فرصة في المنصة مباشرة</p>
      </div>
      <button
        @click="openAddModal"
        class="bg-[#2563EB] hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition shadow-sm w-fit"
      >
        <span>+</span> إضافة فرصة جديدة
      </button>
    </div>

    <!-- شريط الفلاتر والبحث -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <input
        v-model="filters.q"
        @input="onSearch"
        type="text"
        placeholder="ابحث بالعنوان أو اسم الجهة..."
        class="px-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#2563EB]"
      />
      <select
        v-model="filters.status"
        @change="loadOpportunities(1)"
        class="px-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
      >
        <option value="all">جميع الحالات</option>
        <option value="approved">معتمدة (Approved)</option>
        <option value="pending">بانتظار المراجعة (Pending)</option>
        <option value="closed">مغلقة (Closed)</option>
        <option value="rejected">مرفوضة (Rejected)</option>
      </select>
    </div>

    <!-- جدول عرض الفرص -->
    <div class="overflow-x-auto">
      <table class="w-full text-right text-xs">
        <thead class="bg-slate-50 text-slate-600 font-bold border-y border-slate-100">
          <tr>
            <th class="py-3 px-4">عنوان الفرصة</th>
            <th class="py-3 px-4">التصنيف</th>
            <th class="py-3 px-4">الجهة</th>
            <th class="py-3 px-4">آخر موعد</th>
            <th class="py-3 px-4">الحالة</th>
            <th class="py-3 px-4 text-center">الإجراءات</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr v-for="opp in opportunities" :key="opp.id" class="hover:bg-slate-50/50 transition">
            <td class="py-3.5 px-4 font-bold text-[#183153]">{{ opp.title }}</td>
            <td class="py-3.5 px-4 text-slate-600">{{ opp.category?.name || '-' }}</td>
            <td class="py-3.5 px-4 text-slate-600">{{ opp.organization_name }}</td>
            <td class="py-3.5 px-4 text-slate-500">{{ opp.deadline }}</td>
            <td class="py-3.5 px-4">
              <span
                :class="{
                  'bg-emerald-50 text-emerald-700': opp.status === 'approved',
                  'bg-amber-50 text-amber-700': opp.status === 'pending',
                  'bg-slate-100 text-slate-700': opp.status === 'closed',
                  'bg-rose-50 text-rose-700': opp.status === 'rejected'
                }"
                class="px-2.5 py-1 rounded-lg font-bold text-[11px]"
              >
                {{ opp.status }}
              </span>
            </td>
            <td class="py-3.5 px-4 text-center">
              <div class="flex items-center justify-center gap-2">
                <button
                  @click="openEditModal(opp)"
                  class="bg-blue-50 text-[#2563EB] hover:bg-blue-100 px-3 py-1.5 rounded-lg font-bold text-[11px] transition"
                >
                  تعديل
                </button>
                <button
                  @click="deleteOpportunity(opp.id)"
                  class="bg-rose-50 text-rose-600 hover:bg-rose-100 px-3 py-1.5 rounded-lg font-bold text-[11px] transition"
                >
                  حذف
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="opportunities.length === 0">
            <td colspan="6" class="text-center py-8 text-slate-400 font-bold">لا توجد فرص مطابقة للبحث.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- نافذة المودال (إضافة / تعديل فرصة) -->
    <div
      v-if="showModal"
      class="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div class="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-4 shadow-2xl my-8">
        <div class="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 class="font-black text-lg text-[#183153]">
            {{ isEditing ? 'تعديل الفرصة' : 'إضافة فرصة جديدة للإدارة' }}
          </h3>
          <button @click="showModal = false" class="text-slate-400 hover:text-slate-600 font-bold text-lg">✕</button>
        </div>

        <form @submit.prevent="saveOpportunity" class="space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">عنوان الفرصة *</label>
              <input v-model="form.title" required type="text" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-[#2563EB]" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">التصنيف *</label>
              <select v-model="form.category_id" required class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-[#2563EB]">
                <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">اسم المؤسسة / الشركة *</label>
              <input v-model="form.organization_name" required type="text" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-[#2563EB]" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">الموقع أو المدينة *</label>
              <input v-model="form.location" required type="text" placeholder="مثال: رام الله أو عن بُعد" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-[#2563EB]" />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">المؤهل العلمي المطلوب</label>
              <select v-model="form.education_level" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none">
                <option value="لا يشترط">لا يشترط</option>
                <option value="دبلوم">دبلوم</option>
                <option value="بكالوريوس">بكالوريوس</option>
                <option value="ماجستير">ماجستير</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">الحد الأدنى لسنوات الخبرة</label>
              <input v-model.number="form.min_experience_years" min="0" type="number" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">آخر موعد للتقديم *</label>
              <input v-model="form.deadline" required type="date" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none" />
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">المهارات المطلوبة (مفصولة بفاصلة ,) *</label>
            <input
              v-model="skillsInput"
              required
              type="text"
              placeholder="مثال: Vue.js, Tailwind, Git, JavaScript"
              class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none"
            />
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">وصف الفرصة بالتفصيل *</label>
            <textarea
              v-model="form.description"
              required
              rows="3"
              class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none"
            ></textarea>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">رابط التقديم الخارجي (اختياري)</label>
              <input v-model="form.apply_url" type="url" placeholder="https://..." class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">حالة الفرصة</label>
              <select v-model="form.status" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none">
                <option value="approved">معتمدة ومنشورة (Approved)</option>
                <option value="pending">معلقة (Pending)</option>
                <option value="closed">مغلقة (Closed)</option>
              </select>
            </div>
          </div>

          <div class="flex items-center gap-2 pt-2">
            <input v-model="form.is_remote" type="checkbox" id="remoteCheckbox" class="rounded" />
            <label for="remoteCheckbox" class="text-xs font-bold text-slate-700 cursor-pointer">الفرصة متاحة للعمل عن بُعد بالكامل</label>
          </div>

          <div v-if="modalError" class="text-xs font-bold text-rose-600 bg-rose-50 p-2.5 rounded-xl">
            {{ modalError }}
          </div>

          <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              @click="showModal = false"
              class="px-5 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-600 hover:bg-slate-200"
            >
              إلغاء
            </button>
            <button
              type="submit"
              :disabled="saving"
              class="bg-[#2563EB] hover:bg-blue-700 text-white px-6 py-2 rounded-xl text-xs font-bold transition shadow-md disabled:opacity-50"
            >
              {{ saving ? 'جاري الحفظ...' : (isEditing ? 'حفظ التعديلات' : 'إضافة ونشر') }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../../services/api';

const opportunities = ref([]);
const categories = ref([]);
const showModal = ref(false);
const isEditing = ref(false);
const currentId = ref(null);
const saving = ref(false);
const modalError = ref('');
const skillsInput = ref('');

const filters = ref({ q: '', status: 'all' });
let searchTimer = null;

const initialForm = {
  title: '',
  category_id: '',
  organization_name: '',
  location: '',
  education_level: 'بكالوريوس',
  min_experience_years: 0,
  deadline: '',
  description: '',
  apply_url: '',
  status: 'approved',
  is_remote: false,
};

const form = ref({ ...initialForm });

const loadOpportunities = async (page = 1) => {
  try {
    const { data } = await api.get('/admin/opportunities', {
      params: { ...filters.value, page },
    });
    opportunities.value = data.data || [];
  } catch (err) {
    console.error('Failed to load admin opportunities', err);
  }
};

const onSearch = () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => loadOpportunities(1), 400);
};

const loadCategories = async () => {
  try {
    const { data } = await api.get('/categories');
    categories.value = data;
    if (categories.value.length > 0 && !form.value.category_id) {
      form.value.category_id = categories.value[0].id;
    }
  } catch (err) {
    console.error(err);
  }
};

const openAddModal = () => {
  isEditing.value = false;
  currentId.value = null;
  form.value = { ...initialForm, category_id: categories.value[0]?.id || '' };
  skillsInput.value = '';
  modalError.value = '';
  showModal.value = true;
};

const openEditModal = (opp) => {
  isEditing.value = true;
  currentId.value = opp.id;
  form.value = {
    title: opp.title,
    category_id: opp.category_id,
    organization_name: opp.organization_name,
    location: opp.location,
    education_level: opp.education_level,
    min_experience_years: opp.min_experience_years || 0,
    deadline: opp.deadline,
    description: opp.description,
    apply_url: opp.apply_url || '',
    status: opp.status,
    is_remote: Boolean(opp.is_remote),
  };
  skillsInput.value = Array.isArray(opp.required_skills) ? opp.required_skills.join(', ') : '';
  modalError.value = '';
  showModal.value = true;
};

const saveOpportunity = async () => {
  saving.value = true;
  modalError.value = '';

  const skills = skillsInput.value
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);

  if (skills.length === 0) {
    modalError.value = 'يرجى إدخال مهارة واحدة على الأقل.';
    saving.value = false;
    return;
  }

  const payload = {
    ...form.value,
    required_skills: skills,
  };

  try {
    if (isEditing.value) {
      await api.put(`/admin/opportunities/${currentId.value}`, payload);
    } else {
      await api.post('/admin/opportunities', payload);
    }
    showModal.value = false;
    await loadOpportunities(1);
  } catch (err) {
    modalError.value = err.response?.data?.message || 'حدث خطأ أثناء حفظ الفرصة.';
  } finally {
    saving.value = false;
  }
};

const deleteOpportunity = async (id) => {
  if (!confirm('هل أنت متأكد من رغبتك بحذف هذه الفرصة نهائياً؟')) return;
  try {
    await api.delete(`/admin/opportunities/${id}`);
    await loadOpportunities(1);
  } catch (err) {
    alert(err.response?.data?.message || 'تعذر حذف الفرصة.');
  }
};

onMounted(async () => {
  await Promise.all([loadCategories(), loadOpportunities(1)]);
});
</script>