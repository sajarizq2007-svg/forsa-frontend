<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
    <!-- بطاقة الترحيب العلوية -->
    <div class="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
      <div class="flex items-center gap-4">
        <div class="w-14 h-14 rounded-2xl bg-[#183153] text-white flex items-center justify-center text-2xl font-black">
          {{ authStore.currentUser?.name?.charAt(0) || 'م' }}
        </div>
        <div>
          <h1 class="text-xl sm:text-2xl font-black text-[#183153]">{{ authStore.currentUser?.name }}</h1>
          <p class="text-xs text-slate-500 mt-1">
            نوع الحساب: <span class="font-bold text-[#2563EB] uppercase">{{ authStore.currentUser?.role }}</span>
            <span class="mx-2">•</span>
            {{ authStore.currentUser?.email }}
          </p>
        </div>
      </div>
      <button @click="handleLogout" class="text-xs font-bold bg-rose-50 hover:bg-rose-100 text-rose-600 px-4 py-2.5 rounded-xl transition">
        تسجيل الخروج ✕
      </button>
    </div>

    <!-- ================== واجهة المدير (Admin & Super Admin) ================== -->
    <div v-if="authStore.isAdmin" class="space-y-8">
      
      <!-- شريط الإحصائيات السريعة -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <span class="text-xs font-bold text-slate-400">إجمالي الفرص</span>
          <p class="text-2xl font-black text-[#183153] mt-1">{{ stats.total_opportunities || 0 }}</p>
        </div>
        <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <span class="text-xs font-bold text-slate-400">الفرص المعتمدة</span>
          <p class="text-2xl font-black text-emerald-600 mt-1">{{ stats.approved_opportunities || 0 }}</p>
        </div>
        <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <span class="text-xs font-bold text-slate-400">إجمالي الحسابات</span>
          <p class="text-2xl font-black text-[#2563EB] mt-1">{{ stats.total_accounts || 0 }}</p>
        </div>
        <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <span class="text-xs font-bold text-slate-400">طلبات التقديم</span>
          <p class="text-2xl font-black text-purple-600 mt-1">{{ stats.total_applications || 0 }}</p>
        </div>
      </div>

      <!-- تبويبات لوحة التحكم -->
      <div class="flex border-b border-slate-200 gap-6 font-bold text-sm">
        <button
          @click="adminTab = 'opportunities'"
          :class="adminTab === 'opportunities' ? 'border-b-2 border-[#2563EB] text-[#2563EB] pb-3' : 'text-slate-500 pb-3'"
        >
          إدارة الفرص المتاحة ({{ opportunities.length }})
        </button>
        <button
          @click="adminTab = 'users'"
          :class="adminTab === 'users' ? 'border-b-2 border-[#2563EB] text-[#2563EB] pb-3' : 'text-slate-500 pb-3'"
        >
          إدارة المستخدمين والصلاحيات ({{ users.length }})
        </button>
      </div>

      <!-- 1. قسم إدارة الفرص للمدير -->
      <div v-if="adminTab === 'opportunities'" class="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 class="text-lg font-black text-[#183153]">الفرص المنشورة في المنصة</h2>
            <p class="text-xs text-slate-500 mt-0.5">يمكنك إضافة فرصة جديدة، تعديل بياناتها، أو حذفها مباشرة</p>
          </div>
          <button
            @click="openAddModal"
            class="bg-[#2563EB] hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-md transition w-fit"
          >
            + إضافة فرصة جديدة
          </button>
        </div>

        <!-- جدول الفرص -->
        <div class="overflow-x-auto">
          <table class="w-full text-right text-xs">
            <thead class="bg-slate-50 text-slate-600 font-bold border-y border-slate-100">
              <tr>
                <th class="py-3 px-4">العنوان</th>
                <th class="py-3 px-4">الجهة</th>
                <th class="py-3 px-4">الموقع</th>
                <th class="py-3 px-4">آخر موعد</th>
                <th class="py-3 px-4">الحالة</th>
                <th class="py-3 px-4 text-center">الإجراء</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="opp in opportunities" :key="opp.id" class="hover:bg-slate-50/60">
                <td class="py-3 px-4 font-bold text-[#183153]">{{ opp.title }}</td>
                <td class="py-3 px-4 text-slate-600">{{ opp.organization_name }}</td>
                <td class="py-3 px-4 text-slate-600">{{ opp.location }}</td>
                <td class="py-3 px-4 text-slate-500">{{ opp.deadline }}</td>
                <td class="py-3 px-4">
                  <span
                    :class="opp.status === 'approved' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'"
                    class="px-2 py-0.5 rounded-md font-bold text-[11px]"
                  >
                    {{ opp.status }}
                  </span>
                </td>
                <td class="py-3 px-4 text-center">
                  <div class="flex items-center justify-center gap-2">
                    <button @click="openEditModal(opp)" class="bg-blue-50 text-[#2563EB] px-2.5 py-1 rounded-lg font-bold">تعديل</button>
                    <button @click="deleteOpp(opp.id)" class="bg-rose-50 text-rose-600 px-2.5 py-1 rounded-lg font-bold">حذف</button>
                  </div>
                </td>
              </tr>
              <tr v-if="opportunities.length === 0">
                <td colspan="6" class="text-center py-6 text-slate-400 font-bold">لا توجد فرص مسجلة حالياً.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 2. قسم إدارة المستخدمين -->
      <div v-if="adminTab === 'users'" class="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
        <h2 class="text-lg font-black text-[#183153]">المستخدمون المسجلون</h2>
        <div class="overflow-x-auto">
          <table class="w-full text-right text-xs">
            <thead class="bg-slate-50 text-slate-600 font-bold border-y border-slate-100">
              <tr>
                <th class="py-3 px-4">الاسم</th>
                <th class="py-3 px-4">البريد</th>
                <th class="py-3 px-4">الصلاحية</th>
                <th class="py-3 px-4 text-center">الإجراء</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="u in users" :key="u.id" class="hover:bg-slate-50/60">
                <td class="py-3 px-4 font-bold text-[#183153]">{{ u.name }}</td>
                <td class="py-3 px-4 text-slate-600">{{ u.email }}</td>
                <td class="py-3 px-4">
                  <span class="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-bold uppercase">{{ u.role }}</span>
                </td>
                <td class="py-3 px-4 text-center">
                  <button
                    v-if="u.id !== authStore.currentUser?.id"
                    @click="deleteUser(u.id)"
                    class="bg-rose-50 text-rose-600 px-2.5 py-1 rounded-lg font-bold"
                  >
                    حذف الحساب
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>

    <!-- ================== واجهة المستخدم العادي ================== -->
    <div v-else class="space-y-6">
      <div class="flex border-b border-slate-200 gap-6 font-bold text-sm">
        <button
          @click="userTab = 'tracker'"
          :class="userTab === 'tracker' ? 'border-b-2 border-[#2563EB] text-[#2563EB] pb-3' : 'text-slate-500 pb-3'"
        >
          متابعة طلبات التقديم ({{ oppStore.applications.length }})
        </button>
        <button
          @click="userTab = 'saved'"
          :class="userTab === 'saved' ? 'border-b-2 border-[#2563EB] text-[#2563EB] pb-3' : 'text-slate-500 pb-3'"
        >
          الفرص المحفوظة ({{ oppStore.savedOpportunities.length }})
        </button>
      </div>

      <div v-if="userTab === 'tracker'" class="space-y-3">
        <div v-for="app in oppStore.applications" :key="app.id" class="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h4 class="font-bold text-[#183153]">{{ app.opportunity?.title || 'فرصة' }}</h4>
            <p class="text-xs text-slate-500 mt-1">تاريخ التقديم: {{ String(app.created_at).slice(0, 10) }}</p>
          </div>
          <span class="px-3 py-1 bg-blue-50 text-[#2563EB] text-xs font-bold rounded-xl">{{ app.status }}</span>
        </div>
        <div v-if="oppStore.applications.length === 0" class="text-center py-12 bg-white rounded-3xl border border-dashed border-slate-200 text-slate-500 text-sm">
          لا توجد طلبات تقديم حتى الآن.
        </div>
      </div>

      <div v-if="userTab === 'saved'">
        <div v-if="oppStore.savedOpportunities.length > 0" class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <OpportunityCard v-for="opp in oppStore.savedOpportunities" :key="opp.id" :opportunity="opp" />
        </div>
        <div v-else class="text-center py-12 bg-white rounded-3xl border border-dashed border-slate-200 text-slate-500 text-sm">
          لم تقم بحفظ أي فرص بعد.
        </div>
      </div>
    </div>

    <!-- نافذة المودال لإضافة وتعديل فرصة -->
    <div v-if="showModal" class="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div class="bg-white rounded-3xl max-w-xl w-full p-6 space-y-4 shadow-2xl my-6">
        <div class="flex items-center justify-between border-b pb-3">
          <h3 class="font-black text-[#183153] text-base">{{ isEditing ? 'تعديل الفرصة' : 'إضافة فرصة جديدة' }}</h3>
          <button @click="showModal = false" class="text-slate-400 font-bold">✕</button>
        </div>

        <form @submit.prevent="saveOpp" class="space-y-3 text-xs">
          <div>
            <label class="block font-bold mb-1">عنوان الفرصة *</label>
            <input v-model="form.title" required type="text" class="w-full bg-slate-50 border rounded-xl p-2.5" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-bold mb-1">التصنيف *</label>
              <select v-model="form.category_id" required class="w-full bg-slate-50 border rounded-xl p-2.5">
                <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
              </select>
            </div>
            <div>
              <label class="block font-bold mb-1">اسم المؤسسة *</label>
              <input v-model="form.organization_name" required type="text" class="w-full bg-slate-50 border rounded-xl p-2.5" />
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-bold mb-1">الموقع أو المدينة *</label>
              <input v-model="form.location" required type="text" class="w-full bg-slate-50 border rounded-xl p-2.5" />
            </div>
            <div>
              <label class="block font-bold mb-1">آخر موعد للتقديم *</label>
              <input v-model="form.deadline" required type="date" class="w-full bg-slate-50 border rounded-xl p-2.5" />
            </div>
          </div>
          <div>
            <label class="block font-bold mb-1">المهارات المطلوبة (مفصولة بفاصلة) *</label>
            <input v-model="skillsInput" required type="text" placeholder="Vue.js, Tailwind, JavaScript" class="w-full bg-slate-50 border rounded-xl p-2.5" />
          </div>
          <div>
            <label class="block font-bold mb-1">الوصف *</label>
            <textarea v-model="form.description" required rows="3" class="w-full bg-slate-50 border rounded-xl p-2.5"></textarea>
          </div>
          <div class="flex justify-end gap-2 pt-2 border-t">
            <button type="button" @click="showModal = false" class="px-4 py-2 bg-slate-100 rounded-xl font-bold">إلغاء</button>
            <button type="submit" class="px-5 py-2 bg-[#2563EB] text-white rounded-xl font-bold">حفظ</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { useOpportunityStore } from '../stores/opportunities';
import OpportunityCard from '../components/opportunities/OpportunityCard.vue';
import api from '../services/api';

const router = useRouter();
const authStore = useAuthStore();
const oppStore = useOpportunityStore();

const adminTab = ref('opportunities');
const userTab = ref('tracker');
const stats = ref({});
const opportunities = ref([]);
const users = ref([]);
const categories = ref([]);

const showModal = ref(false);
const isEditing = ref(false);
const currentId = ref(null);
const skillsInput = ref('');

const form = ref({
  title: '',
  category_id: '',
  organization_name: '',
  location: '',
  education_level: 'بكالوريوس',
  deadline: '',
  description: '',
  status: 'approved',
});

const loadAdminData = async () => {
  try {
    const [statsRes, oppsRes, usersRes, catsRes] = await Promise.all([
      api.get('/admin/stats'),
      api.get('/admin/opportunities'),
      api.get('/admin/users'),
      api.get('/categories')
    ]);
    stats.value = statsRes.data;
    opportunities.value = oppsRes.data.data || [];
    users.value = usersRes.data.data || [];
    categories.value = catsRes.data || [];
  } catch (err) {
    console.error('خطأ في جلب بيانات الإدارة:', err);
  }
};

const openAddModal = () => {
  isEditing.value = false;
  currentId.value = null;
  form.value = {
    title: '',
    category_id: categories.value[0]?.id || '',
    organization_name: '',
    location: '',
    education_level: 'بكالوريوس',
    deadline: '',
    description: '',
    status: 'approved',
  };
  skillsInput.value = '';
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
    education_level: opp.education_level || 'بكالوريوس',
    deadline: opp.deadline,
    description: opp.description,
    status: opp.status,
  };
  skillsInput.value = Array.isArray(opp.required_skills) ? opp.required_skills.join(', ') : '';
  showModal.value = true;
};

const saveOpp = async () => {
  const skills = skillsInput.value.split(',').map(s => s.trim()).filter(Boolean);
  const payload = { ...form.value, required_skills: skills };

  try {
    if (isEditing.value) {
      await api.put(`/admin/opportunities/${currentId.value}`, payload);
    } else {
      await api.post('/admin/opportunities', payload);
    }
    showModal.value = false;
    await loadAdminData();
  } catch (e) {
    alert(e.response?.data?.message || 'فشل في حفظ الفرصة');
  }
};

const deleteOpp = async (id) => {
  if (!confirm('هل تريد حذف هذه الفرصة؟')) return;
  try {
    await api.delete(`/admin/opportunities/${id}`);
    await loadAdminData();
  } catch (e) {
    alert('فشل في حذف الفرصة');
  }
};

const deleteUser = async (id) => {
  if (!confirm('هل تريد حذف هذا المستخدم؟')) return;
  try {
    await api.delete(`/admin/users/${id}`);
    await loadAdminData();
  } catch (e) {
    alert('فشل في حذف المستخدم');
  }
};

const handleLogout = async () => {
  await authStore.logout();
  router.push('/login');
};

onMounted(async () => {
  if (authStore.isAdmin) {
    await loadAdminData();
  } else {
    await Promise.all([oppStore.fetchApplicationsTracker(), oppStore.fetchSavedOpportunities()]);
  }
});
</script>