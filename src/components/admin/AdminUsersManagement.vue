<template>
  <div class="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 mt-8">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div>
        <h2 class="text-xl font-black text-[#183153]">إدارة المستخدمين والصلاحيات</h2>
        <p class="text-xs text-slate-500 mt-1">إجمالي النتائج: {{ pagination.total }} مستخدم</p>
      </div>
      <button
        @click="openCreateModal"
        class="bg-[#2563EB] hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition shadow-sm"
      >
        + إضافة مستخدم جديد
      </button>
    </div>

    <!-- شريط البحث والفلترة -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-3 mb-5">
      <input
        v-model="filters.q"
        @input="onSearchInput"
        type="text"
        placeholder="ابحث بالاسم، البريد، الشركة، أو الموقع..."
        class="md:col-span-2 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#2563EB]"
      />

      <select
        v-model="filters.role"
        @change="fetchUsers(1)"
        class="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#2563EB]"
      >
        <option value="all">جميع الصلاحيات</option>
        <option value="user">باحث عن فرص</option>
        <option value="provider">مقدم فرص</option>
        <option value="admin">مدير نظام</option>
        <option value="super_admin">مدير أعلى</option>
      </select>

      <select
        v-model="filters.sort"
        @change="fetchUsers(1)"
        class="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#2563EB]"
      >
        <option value="newest">الأحدث تسجيلاً</option>
        <option value="oldest">الأقدم تسجيلاً</option>
        <option value="name">ترتيب أبجدي</option>
      </select>
    </div>

    <div
      v-if="alertMessage"
      :class="alertType === 'error' ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'"
      class="border px-4 py-2.5 rounded-xl mb-4 text-xs font-bold"
    >
      {{ alertMessage }}
    </div>

    <!-- جدول المستخدمين -->
    <div class="overflow-x-auto">
      <table class="w-full text-right border-collapse">
        <thead>
          <tr class="bg-slate-50 text-slate-600 text-xs border-b border-slate-200">
            <th class="py-3 px-4 font-bold">الاسم</th>
            <th class="py-3 px-4 font-bold">البريد الإلكتروني</th>
            <th class="py-3 px-4 font-bold">الجهة / الموقع</th>
            <th class="py-3 px-4 font-bold">الصلاحية</th>
            <th class="py-3 px-4 font-bold text-center">إجراء</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100 text-sm">
          <tr v-if="loading">
            <td colspan="5" class="py-8 text-center text-slate-400">جاري تحميل المستخدمين...</td>
          </tr>
          <tr v-else-if="users.length === 0">
            <td colspan="5" class="py-8 text-center text-slate-400">لا يوجد مستخدمون مطابقون للبحث.</td>
          </tr>
          <tr v-else v-for="user in users" :key="user.id" class="hover:bg-slate-50/70 transition">
            <td class="py-3 px-4 font-bold text-slate-800">{{ user.name }}</td>
            <td class="py-3 px-4 text-slate-600 text-xs">{{ user.email }}</td>
            <td class="py-3 px-4 text-slate-500 text-xs">{{ user.company_name || user.location || '—' }}</td>
            <td class="py-3 px-4">
              <select
                :value="user.role"
                :disabled="!authStore.isSuperAdmin || user.id === authStore.currentUser?.id"
                @change="changeUserRole(user, $event.target.value)"
                class="border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-bold bg-white disabled:bg-slate-100 disabled:cursor-not-allowed"
              >
                <option value="user">باحث عن فرص</option>
                <option value="provider">مقدم فرص</option>
                <option value="admin">مدير نظام</option>
                <option value="super_admin">مدير أعلى</option>
              </select>
            </td>
            <td class="py-3 px-4 text-center">
              <button
                @click="deleteUser(user)"
                :disabled="user.id === authStore.currentUser?.id"
                class="text-rose-600 hover:bg-rose-50 disabled:text-slate-300 text-xs font-bold px-3 py-1 rounded-lg transition"
              >
                حذف
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div v-if="pagination.last_page > 1" class="flex flex-col sm:flex-row items-center justify-between gap-3 mt-6 pt-4 border-t border-slate-100 text-xs">
      <span class="text-slate-500 font-bold">
        صفحة {{ pagination.current_page }} من {{ pagination.last_page }}
      </span>
      <div class="flex items-center gap-1.5">
        <button
          @click="fetchUsers(pagination.current_page - 1)"
          :disabled="pagination.current_page === 1"
          class="px-3 py-1.5 border border-slate-200 rounded-lg font-bold disabled:opacity-40 hover:bg-slate-50"
        >
          السابق
        </button>

        <button
          v-for="page in visiblePages"
          :key="page"
          @click="fetchUsers(page)"
          :class="page === pagination.current_page ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'"
          class="px-3 py-1.5 border rounded-lg font-bold transition"
        >
          {{ page }}
        </button>

        <button
          @click="fetchUsers(pagination.current_page + 1)"
          :disabled="pagination.current_page === pagination.last_page"
          class="px-3 py-1.5 border border-slate-200 rounded-lg font-bold disabled:opacity-40 hover:bg-slate-50"
        >
          التالي
        </button>
      </div>
    </div>

    <!-- Modal إضافة مستخدم -->
    <div v-if="showModal" class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
      <div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl">
        <h3 class="text-lg font-black text-[#183153] mb-4">إضافة مستخدم جديد</h3>
        <form @submit.prevent="createUser" class="space-y-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">الاسم الكامل *</label>
            <input v-model="form.name" required type="text" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">البريد الإلكتروني *</label>
            <input v-model="form.email" required type="email" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">كلمة المرور *</label>
            <input v-model="form.password" required minlength="6" type="password" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">الصلاحية *</label>
              <select v-model="form.role" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm">
                <option value="user">باحث عن فرص</option>
                <option value="provider">مقدم فرص</option>
                <option v-if="authStore.isSuperAdmin" value="admin">مدير نظام</option>
                <option v-if="authStore.isSuperAdmin" value="super_admin">مدير أعلى</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">رقم الهاتف</label>
              <input v-model="form.phone" type="text" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm" />
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">الموقع</label>
              <input v-model="form.location" type="text" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">اسم الشركة</label>
              <input v-model="form.company_name" type="text" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm" />
            </div>
          </div>
          <p v-if="formError" class="text-xs font-bold text-rose-600">{{ formError }}</p>
          <div class="flex justify-end gap-2 pt-3">
            <button type="button" @click="showModal = false" class="px-4 py-2 text-xs font-bold border border-slate-200 rounded-xl hover:bg-slate-50">
              إلغاء
            </button>
            <button type="submit" :disabled="submitting" class="px-5 py-2 text-xs font-bold bg-[#2563EB] text-white rounded-xl hover:bg-blue-700 disabled:opacity-50">
              {{ submitting ? 'جاري الحفظ...' : 'حفظ المستخدم' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import api from '../../services/api';
import { useAuthStore } from '../../stores/auth';

const authStore = useAuthStore();
const users = ref([]);
const loading = ref(false);
const alertMessage = ref('');
const alertType = ref('success');

const filters = ref({ q: '', role: 'all', sort: 'newest', per_page: 10 });
const pagination = ref({ current_page: 1, last_page: 1, total: 0 });

const showModal = ref(false);
const submitting = ref(false);
const formError = ref('');
const form = ref({ name: '', email: '', password: '', role: 'user', phone: '', location: '', company_name: '' });

let searchTimer = null;
const onSearchInput = () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => fetchUsers(1), 400);
};

const showAlert = (msg, type = 'success') => {
  alertMessage.value = msg;
  alertType.value = type;
  setTimeout(() => (alertMessage.value = ''), 4000);
};

const fetchUsers = async (page = 1) => {
  loading.value = true;
  try {
    const { data } = await api.get('/admin/users', { params: { ...filters.value, page } });
    users.value = data.data;
    pagination.value = { current_page: data.current_page, last_page: data.last_page, total: data.total };
  } catch (err) {
    showAlert(err.response?.data?.message || 'حدث خطأ أثناء جلب المستخدمين', 'error');
  } finally {
    loading.value = false;
  }
};

const visiblePages = computed(() => {
  const pages = [];
  for (let i = Math.max(1, pagination.value.current_page - 2); i <= Math.min(pagination.value.last_page, pagination.value.current_page + 2); i++) {
    pages.push(i);
  }
  return pages;
});

const openCreateModal = () => {
  form.value = { name: '', email: '', password: '', role: 'user', phone: '', location: '', company_name: '' };
  formError.value = '';
  showModal.value = true;
};

const createUser = async () => {
  submitting.value = true;
  formError.value = '';
  try {
    const { data } = await api.post('/admin/users', form.value);
    showModal.value = false;
    showAlert(data.message);
    fetchUsers(1);
  } catch (err) {
    formError.value = err.response?.data?.message || 'تحقق من صحة البيانات المدخلة.';
  } finally {
    submitting.value = false;
  }
};

const changeUserRole = async (user, newRole) => {
  try {
    const { data } = await api.put(`/admin/users/${user.id}/role`, { role: newRole });
    user.role = newRole;
    showAlert(data.message);
  } catch (err) {
    showAlert(err.response?.data?.message || 'غير مصرح بتغيير الصلاحية', 'error');
    fetchUsers(pagination.value.current_page);
  }
};

const deleteUser = async (user) => {
  if (!confirm(`هل أنت متأكد من حذف "${user.name}"؟`)) return;
  try {
    const { data } = await api.delete(`/admin/users/${user.id}`);
    showAlert(data.message);
    fetchUsers(pagination.value.current_page);
  } catch (err) {
    showAlert(err.response?.data?.message || 'فشل حذف المستخدم', 'error');
  }
};

onMounted(() => fetchUsers(1));
</script>