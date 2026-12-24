export const OPPORTUNITY_CATEGORIES = [
  { id: 'jobs', name: 'الوظائف', icon: 'BriefcaseIcon' },
  { id: 'scholarships', name: 'المنح الدراسية', icon: 'AcademicCapIcon' },
  { id: 'internships', name: 'التدريبات العملية', icon: 'UserGroupIcon' },
  { id: 'training', name: 'البرامج التدريبية', icon: 'PresentationChartLineIcon' },
  { id: 'courses', name: 'الدورات التعليمية', icon: 'BookOpenIcon' },
  { id: 'hackathons', name: 'المسابقات والهاكاثونات', icon: 'TrophyIcon' },
  { id: 'volunteering', name: 'فرص التطوع', icon: 'HeartIcon' },
  { id: 'professional', name: 'البرامج والمبادرات المهنية', icon: 'SparklesIcon' }
];

export const INITIAL_OPPORTUNITIES = [
  {
    id: 1,
    title: 'مطور واجهات أمامية (Vue.js / Tailwind)',
    category: 'jobs',
    providerName: 'شركة مسار للحلول الرقمية',
    providerId: 101,
    location: 'فلسطين - عمل عن بُعد',
    educationLevel: 'بكالوريوس',
    field: 'علوم الحاسوب وتكنولوجيا المعلومات',
    requiredSkills: ['Vue.js', 'JavaScript', 'Tailwind CSS', 'Git', 'HTML5'],
    minExperienceYears: 2,
    publishDate: '2025-05-10',
    deadline: '2025-06-30',
    applyUrl: 'https://example.com/apply/1',
    status: 'approved', // approved, pending, rejected, closed
    description: 'نبحث عن مطور واجهات أمامية مبدع للانضمام لفريقنا، للعمل على منصات تفاعلية حديثة.',
    interests: ['تطوير الويب', 'برمجة الواجهات', 'العمل الحر']
  },
  {
    id: 2,
    title: 'منحة التميز لدراسة الماجستير في الذكاء الاصطناعي',
    category: 'scholarships',
    providerName: 'مؤسسة التعليم العالي الدولية',
    providerId: 102,
    location: 'بريطانيا',
    educationLevel: 'بكالوريوس',
    field: 'علوم الحاسوب وتكنولوجيا المعلومات',
    requiredSkills: ['Python', 'الرياضيات المتقدمة', 'اللغة الإنجليزية', 'Machine Learning'],
    minExperienceYears: 0,
    publishDate: '2025-05-01',
    deadline: '2025-07-15',
    applyUrl: 'https://example.com/scholarship/2',
    status: 'approved',
    description: 'منحة دراسية ممولة بالكامل تشمل تكاليف الدراسة والإقامة للطلاب المتميزين أكاديمياً.',
    interests: ['الذكاء الاصطناعي', 'البحث العلمي', 'الدراسات العليا']
  },
  {
    id: 3,
    title: 'تدريب عملي مكثف في الأمن السيبراني',
    category: 'internships',
    providerName: 'أكاديمية الحماية الرقمية',
    providerId: 103,
    location: 'السعودية - الرياض',
    educationLevel: 'دبلوم فأعلى',
    field: 'أمن المعلومات وشبكات الحاسوب',
    requiredSkills: ['Network Basics', 'Linux', 'Security Fundamentals'],
    minExperienceYears: 0,
    publishDate: '2025-05-12',
    deadline: '2025-06-15',
    applyUrl: 'https://example.com/intern/3',
    status: 'approved',
    description: 'برنامج تدريب عملي صيفي لمدة 3 أشهر مع فرصة توظيف للمتفوقين بعد انتهاء التدريب.',
    interests: ['الأمن السيبراني', 'إدارة الأنظمة']
  },
  {
    id: 4,
    title: 'هاكاثون الابتكار في التقنيات الخضراء',
    category: 'hackathons',
    providerName: 'حاضنة الابتكار العربي',
    providerId: 104,
    location: 'عالمي - عبر الإنترنت',
    educationLevel: 'أي مؤهل',
    field: 'تخصصات متعددة',
    requiredSkills: ['ريادة الأعمال', 'حل المشكلات', 'العمل الجماعي', 'تطوير البرمجيات'],
    minExperienceYears: 0,
    publishDate: '2025-05-14',
    deadline: '2025-06-20',
    applyUrl: 'https://example.com/hackathon/4',
    status: 'pending', // معلقة للمراجعة من قبل الإدارة
    description: 'تحدي عالمي لتطوير حلول برمجية مستدامة للطاقة النظيفة مع جوائز مالية تفوق 50 ألف دولار.',
    interests: ['الابتكار', 'البيئة', 'التقنية']
  }
];

export const INITIAL_USERS = [
  {
    id: 1,
    name: 'أحمد محمود',
    email: 'ahmad@example.com',
    role: 'user', // user, provider, admin
    educationLevel: 'بكالوريوس',
    major: 'علوم الحاسوب وتكنولوجيا المعلومات',
    skills: ['Vue.js', 'JavaScript', 'Tailwind CSS', 'HTML5', 'Git', 'UI/UX'],
    experienceYears: 2,
    interests: ['تطوير الويب', 'برمجة الواجهات', 'الذكاء الاصطناعي'],
    location: 'فلسطين',
    savedOpportunities: [1],
    applications: [
      { opportunityId: 1, status: 'تم التقديم', updatedAt: '2025-05-15', notes: 'تم إرسال معرض الأعمال' }
    ]
  },
  {
    id: 2,
    name: 'شركة مسار للحلول',
    email: 'provider@masar.com',
    role: 'provider',
    companyName: 'شركة مسار للحلول الرقمية',
    location: 'فلسطين',
    bio: 'شركة رائدة في تقديم الحلول البرمجية وتطوير الأنظمة السحابية.'
  },
  {
    id: 3,
    name: 'مدير النظام العام',
    email: 'admin@forsa.com',
    role: 'admin'
  }
];