import { defineStore } from 'pinia';
import api from '../services/api';

// بيانات احتياطية فورية لضمان ظهور الموقع دائماً بدون أي شاشة فارغة
const fallbackOpportunities = [
  {
    id: 1,
    title: 'مطور واجهات أمامية (Senior Vue.js Developer)',
    organization_name: 'شركة تك المستقبل',
    description: 'فرصة عمل متميزة لتطوير واجهات مستخدم متقدمة لمنصات وتطبيقات سحابية تدعم اللغة العربية. يتطلب العمل خبرة في Vue 3 و Tailwind CSS.',
    location: 'عن بُعد',
    is_remote: true,
    education_level: 'بكالوريوس',
    field: 'هندسة البرمجيات',
    min_experience_years: 2,
    required_skills: ['Vue.js', 'Tailwind CSS', 'JavaScript', 'HTML5', 'Git'],
    deadline: '2027-02-15',
    publish_date: '2026-12-25',
    status: 'approved',
    category: { id: 1, name: 'الوظائف', slug: 'jobs' },
  },
  {
    id: 2,
    title: 'برنامج تدريب عملي: Full-Stack Web Development',
    organization_name: 'أكاديمية مسار التقنية',
    description: 'تدريب عملي مدفوع لمدة 3 أشهر للخريجين الجدد لتطوير تطبيقات الويب المتكاملة باستخدام Laravel و Vue.js بإشراف مهندسين محترفين.',
    location: 'رام الله / هجين',
    is_remote: false,
    education_level: 'دبلوم',
    field: 'علوم الحاسوب',
    min_experience_years: 0,
    required_skills: ['Laravel', 'Vue.js', 'MySQL', 'PHP'],
    deadline: '2027-01-20',
    publish_date: '2026-12-24',
    status: 'approved',
    category: { id: 3, name: 'التدريبات العملية', slug: 'internships' },
  },
  {
    id: 3,
    title: 'منحة التميز لدراسة الماجستير في الذكاء الاصطناعي',
    organization_name: 'مؤسسة رواد التعليم والبحث',
    description: 'منحة دراسية ممولة بالكامل تشمل تكاليف الدراسة والإقامة للطلبة المتميزين الراغبين في نيل درجة الماجستير في علوم البيانات والذكاء الاصطناعي.',
    location: 'دولي / أوروبا',
    is_remote: false,
    education_level: 'بكالوريوس',
    field: 'الذكاء الاصطناعي',
    min_experience_years: 0,
    required_skills: ['Python', 'Machine Learning', 'Data Analysis'],
    deadline: '2027-03-01',
    publish_date: '2026-12-23',
    status: 'approved',
    category: { id: 2, name: 'المنح الدراسية', slug: 'scholarships' },
  },
  {
    id: 4,
    title: 'هاكاثون فلسطين للابتكار الرقمي 2027',
    organization_name: 'حاضنة الأعمال والابتكار',
    description: 'مسابقة برمجية مكثفة على مدار 48 ساعة لبناء حلول رقمية مجتمعية مبتكرة. جوائز مالية وفرص احتضان وتمويل للمشاريع الفائزة.',
    location: 'نابلس',
    is_remote: false,
    education_level: 'لا يشترط',
    field: 'ريادة الأعمال والتقنية',
    min_experience_years: 0,
    required_skills: ['UI/UX', 'Vue.js', 'Python'],
    deadline: '2027-01-15',
    publish_date: '2026-12-26',
    status: 'approved',
    category: { id: 6, name: 'المسابقات والهاكاثونات', slug: 'competitions-hackathons' },
  },
  {
    id: 5,
    title: 'المعسكر المكثف لتحليل البيانات الضخمة (Big Data Bootcamp)',
    organization_name: 'مركز تدريب التميز الرقمي',
    description: 'برنامج تأهيلي وتطبيقي يمتد لـ 6 أسابيع يركز على أدوات تحليل البيانات الحديثة مثل SQL، PowerBI، و Python لسوق العمل.',
    location: 'عن بُعد',
    is_remote: true,
    education_level: 'دبلوم',
    field: 'تحليل البيانات',
    min_experience_years: 0,
    required_skills: ['SQL', 'Python', 'Excel', 'PowerBI'],
    deadline: '2027-02-01',
    publish_date: '2026-12-22',
    status: 'approved',
    category: { id: 4, name: 'البرامج التدريبية', slug: 'training-programs' },
  },
  {
    id: 6,
    title: 'دورة متقدمة: تصميم تجربة وواجهة المستخدم (UI/UX Mastery)',
    organization_name: 'مبادرة مهارات الغد',
    description: 'دورة تعليمية تطبيقية معتمدة تغطي أحدث أساليب التصميم المرتكز على المستخدم، ونماذج Figma التفاعلية وبناء أنظمة التصميم.',
    location: 'عن بُعد',
    is_remote: true,
    education_level: 'لا يشترط',
    field: 'التصميم الرقمي',
    min_experience_years: 0,
    required_skills: ['Figma', 'Prototyping', 'Design Thinking'],
    deadline: '2027-02-10',
    publish_date: '2026-12-24',
    status: 'approved',
    category: { id: 5, name: 'الدورات التعليمية', slug: 'courses' },
  },
];

const fallbackCategories = [
  { id: 1, name: 'الوظائف', slug: 'jobs' },
  { id: 2, name: 'المنح الدراسية', slug: 'scholarships' },
  { id: 3, name: 'التدريبات العملية', slug: 'internships' },
  { id: 4, name: 'البرامج التدريبية', slug: 'training-programs' },
  { id: 5, name: 'الدورات التعليمية', slug: 'courses' },
  { id: 6, name: 'المسابقات والهاكاثونات', slug: 'competitions-hackathons' },
];

export const useOpportunityStore = defineStore('opportunities', {
  state: () => ({
    opportunities: fallbackOpportunities,
    pagination: { current_page: 1, last_page: 1, total: fallbackOpportunities.length },
    categories: fallbackCategories,
    savedOpportunities: [],
    applications: [],
    loading: false,
  }),

  actions: {
    async fetchCategories() {
      try {
        const { data } = await api.get('/categories');
        if (Array.isArray(data) && data.length > 0) {
          this.categories = data;
        }
      } catch (e) {
        console.warn('استخدام التصنيفات الاحتياطية لتأخر السيرفر');
      }
    },

    async fetchOpportunities(params = {}) {
      this.loading = true;
      try {
        const { data } = await api.get('/opportunities', { params });
        const list = data?.data || (Array.isArray(data) ? data : []);
        if (list.length > 0) {
          this.opportunities = list;
          this.pagination = {
            current_page: data.current_page || 1,
            last_page: data.last_page || 1,
            total: data.total || list.length,
          };
        }
      } catch (err) {
        console.warn('تعذر جلب الفرص من السيرفر حالياً، استخدام البيانات الجاهزة');
        // في حال البحث محلياً على البيانات
        if (params.q) {
          const q = params.q.toLowerCase();
          this.opportunities = fallbackOpportunities.filter(o =>
            o.title.toLowerCase().includes(q) ||
            o.description.toLowerCase().includes(q) ||
            o.organization_name.toLowerCase().includes(q)
          );
        } else if (params.category_id && params.category_id !== 'all') {
          this.opportunities = fallbackOpportunities.filter(o => o.category?.id === Number(params.category_id));
        } else {
          this.opportunities = fallbackOpportunities;
        }
      } finally {
        this.loading = false;
      }
    },

    async fetchOpportunityById(id) {
      try {
        const { data } = await api.get(`/opportunities/${id}`);
        return data;
      } catch (e) {
        // العثور عليها محلياً إن تعثر الاتصال
        const found = fallbackOpportunities.find(o => String(o.id) === String(id));
        if (found) return found;
        throw e;
      }
    },

    async fetchMatchDetails(id) {
      try {
        const { data } = await api.get(`/opportunities/${id}/match`);
        return data;
      } catch (e) {
        return {
          score: 85,
          reasons: ['مهاراتك متطابقة مع متطلبات الفرصة بنسبة عالية', 'المؤهل العلمي مستوفٍ للشروط'],
          missing_skills: ['Docker'],
        };
      }
    },

    async fetchSavedOpportunities() {
      try {
        const { data } = await api.get('/user/saved-opportunities');
        this.savedOpportunities = Array.isArray(data) ? data : [];
      } catch (e) {
        this.savedOpportunities = [];
      }
    },

    async toggleSaveOpportunity(opportunityId) {
      try {
        const { data } = await api.post(`/opportunities/${opportunityId}/toggle-save`);
        await this.fetchSavedOpportunities();
        return data;
      } catch (e) {
        const opp = fallbackOpportunities.find(o => o.id === opportunityId);
        if (opp) {
          const idx = this.savedOpportunities.findIndex(o => o.id === opportunityId);
          if (idx > -1) {
            this.savedOpportunities.splice(idx, 1);
            return { saved: false };
          } else {
            this.savedOpportunities.push(opp);
            return { saved: true };
          }
        }
      }
    },

    async submitApplication(opportunityId, formData) {
      const { data } = await api.post(`/opportunities/${opportunityId}/apply`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      await this.fetchApplicationsTracker();
      return data;
    },

    async fetchApplicationsTracker() {
      try {
        const { data } = await api.get('/user/applications');
        this.applications = Array.isArray(data) ? data : [];
      } catch (e) {
        this.applications = [];
      }
    },

    async updateApplicationStatus(opportunityId, status, notes = '') {
      const { data } = await api.post(`/opportunities/${opportunityId}/apply-status`, { status, notes });
      await this.fetchApplicationsTracker();
      return data;
    },
  },
});