<template>
  <div class="space-y-16 pb-20 overflow-hidden font-sans">
    
    <!-- 1. Hero Section على غرار التصميم المرفق -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
      <div class="relative bg-gradient-to-br from-sky-100 via-blue-50/70 to-slate-100 rounded-[2.5rem] p-8 sm:p-14 border border-blue-100/80 shadow-sm overflow-hidden">
        
        <!-- زخارف خلفية خفيفة -->
        <div class="absolute -top-24 -left-24 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute -bottom-20 -right-20 w-80 h-80 bg-indigo-200/20 rounded-full blur-2xl pointer-events-none"></div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          <!-- الجانب الأيمن: العناوين والبحث -->
          <div class="lg:col-span-7 space-y-6 text-right">
            <div class="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md border border-blue-200 text-[#2563EB] px-4 py-1.5 rounded-full text-xs font-black shadow-xs">
              <span class="w-2 h-2 rounded-full bg-[#2563EB] animate-ping"></span>
              ارتقِ بمستقبلك المهني مع الذكاء الاصطناعي
            </div>

            <h1 class="text-3xl sm:text-5xl font-black text-[#183153] leading-[1.25] tracking-tight">
              اكتشف سحر الفرص الحقيقية، <br />
              <span class="text-[#2563EB]">وابدأ رحلتك الآن!</span>
            </h1>

            <p class="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
              تجمع لك منصة «فُرصة» أفضل الوظائف، المنح الدراسية الدولية، والتدريبات التقنية المعتمَدة في مكان واحد مع قياس دقيق لتوافق مهاراتك.
            </p>

            <!-- صندوق البحث التفاعلي (مثل زر الحجز والبحث في التصميم) -->
            <div class="bg-white p-2 sm:p-2.5 rounded-2xl shadow-xl border border-slate-200/80 flex flex-col sm:flex-row gap-2 max-w-lg">
              <input
                v-model="quickSearch"
                @keyup.enter="handleSearch"
                type="text"
                placeholder="ابحث بمسمى الوظيفة، المهارة، أو المنحة..."
                class="flex-1 px-4 py-3 text-sm focus:outline-none bg-transparent text-slate-800 placeholder-slate-400"
              />
              <button
                @click="handleSearch"
                class="bg-[#2563EB] hover:bg-blue-700 text-white px-7 py-3 rounded-xl font-bold text-sm transition shadow-md shrink-0 cursor-pointer"
              >
                استكشف الفرص ←
              </button>
            </div>

            <!-- أرقام سريعة مصغرة -->
            <div class="pt-2 flex items-center gap-6 text-xs text-slate-500 font-bold">
              <div class="flex items-center gap-1.5">
                <span class="text-[#2563EB] font-black text-sm">+{{ stats.total_opportunities || 4 }}</span>
                <span>فرصة نشطة</span>
              </div>
              <span class="text-slate-300">•</span>
              <div class="flex items-center gap-1.5">
                <span class="text-emerald-600 font-black text-sm">100%</span>
                <span>مطابقة ذكية</span>
              </div>
              <span class="text-slate-300">•</span>
              <div class="flex items-center gap-1.5">
                <span class="text-purple-600 font-black text-sm">+{{ stats.total_users || 6 }}</span>
                <span>باحث مسجل</span>
              </div>
            </div>
          </div>

          <!-- الجانب الأيسر: رسمة وبطاقة تفاعلية عائمة (Know More) -->
          <div class="lg:col-span-5 relative flex justify-center">
            
            <!-- خلفية دائرية مع أيقونة ضخمة -->
            <div class="w-72 h-72 sm:w-88 sm:h-88 rounded-full bg-gradient-to-tr from-blue-400/20 via-sky-200/40 to-white/70 flex items-center justify-center p-6 border border-white shadow-inner">
              <div class="text-8xl sm:text-9xl select-none animate-bounce-slow">🚀</div>
            </div>

            <!-- بطاقة المساعد الذكي العائمة (Know More Card) -->
            <div class="absolute -bottom-4 right-4 sm:-bottom-6 sm:right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3.5 max-w-xs transition hover:scale-105">
              <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2563EB] to-indigo-600 text-white flex items-center justify-center text-xl font-bold shadow-md">
                🤖
              </div>
              <div class="text-right">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-black text-[#183153]">مساعد فُرصة الذكي</span>
                  <router-link to="/ai-assistant" class="text-[11px] font-bold text-[#2563EB] hover:underline mr-2">جرب الآن ←</router-link>
                </div>
                <p class="text-[11px] text-slate-500 mt-0.5 line-clamp-1">حلل سيرتك ورشح الفرص فوراً بنقرة واحدة</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>

    <!-- 2. شريط الشركاء ومصادر الفرص (مثل شعارات Airbnb, Booking في التصميم) -->
    <section class="max-w-6xl mx-auto px-4 text-center">
      <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-4">شركاء النجاح ومصادر الفرص الرائدة</span>
      <div class="flex flex-wrap items-center justify-center gap-8 sm:gap-14 opacity-70 grayscale hover:grayscale-0 transition-all duration-300">
        <span class="text-slate-700 font-black text-sm tracking-wide">💼 شركة تك المستقبل</span>
        <span class="text-slate-700 font-black text-sm tracking-wide">🎓 مؤسسة رواد المنح</span>
        <span class="text-slate-700 font-black text-sm tracking-wide">🌐 حاضنة الابتكار الرقمي</span>
        <span class="text-slate-700 font-black text-sm tracking-wide">🚀 أكاديمية مسار</span>
        <span class="text-slate-700 font-black text-sm tracking-wide">⚡ برنامج التميز المهني</span>
      </div>
    </section>

    <!-- 3. الفرص الأكثر طلباً وتفاعلاً (Popular Destination في التصميم المرفق) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div class="text-right">
          <h2 class="text-2xl sm:text-3xl font-black text-[#183153]">أبرز الفرص المتاحة حالياً</h2>
          <p class="text-xs sm:text-sm text-slate-500 mt-1">اقتناص أحدث الوظائف والتدريبات والمنح المعتمدة</p>
        </div>
        <router-link
          to="/explore"
          class="inline-flex items-center gap-2 text-xs font-black text-[#2563EB] bg-blue-50 hover:bg-blue-100 px-4 py-2.5 rounded-xl transition w-fit"
        >
          <span>تصفح جميع الفرص</span>
          <span>←</span>
        </router-link>
      </div>

      <!-- شبكة بطاقات الفرص العصرية -->
      <div v-if="featuredOpportunities.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="opp in featuredOpportunities"
          :key="opp.id"
          class="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
        >
          <!-- الصورة التعبيرية العلوية (كما في كروت الغابات والبحار في التصميم) -->
          <div class="relative h-44 bg-gradient-to-tr from-slate-800 to-slate-900 overflow-hidden">
            <img
              :src="getCardImage(opp.category?.slug)"
              alt="صورة الفرصة"
              class="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
            />
            
            <!-- وسم التصنيف عائم -->
            <span class="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-[#183153] text-[11px] font-black px-3 py-1 rounded-full shadow-xs">
              {{ opp.category?.name || 'فرصة' }}
            </span>

            <!-- شارة التقييم / نسبة التوافق (شبه شارة النجوم الزرقاء بالصورة) -->
            <span class="absolute bottom-3 left-3 bg-[#2563EB] text-white text-xs font-black px-2.5 py-1 rounded-xl flex items-center gap-1 shadow-md">
              <span>★</span>
              <span>{{ opp.education_level || 'متاح' }}</span>
            </span>
          </div>

          <!-- تفاصيل البطاقة -->
          <div class="p-5 text-right space-y-3 flex-1 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                <span>📍 {{ opp.location }}</span>
                <span class="text-rose-500 font-bold">آخر موعد: {{ opp.deadline }}</span>
              </div>
              <h3 class="font-black text-[#183153] text-base group-hover:text-[#2563EB] transition-colors line-clamp-1">
                {{ opp.title }}
              </h3>
              <p class="text-xs text-slate-500 line-clamp-2 mt-2 leading-relaxed">
                {{ opp.description }}
              </p>
            </div>

            <!-- زر التفاصيل السفلي -->
            <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span class="text-xs font-bold text-slate-600">{{ opp.organization_name }}</span>
              <router-link
                :to="`/opportunity/${opp.id}`"
                class="bg-slate-100 hover:bg-[#2563EB] text-slate-700 hover:text-white px-4 py-2 rounded-xl text-xs font-black transition"
              >
                التفاصيل والتقديم ←
              </router-link>
            </div>
          </div>
        </div>
      </div>

      <!-- حالة عدم وجود فرص -->
      <div v-else class="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-300 p-8">
        <p class="text-sm font-bold text-slate-500">جاري تحميل الفرص من السيرفر...</p>
      </div>
    </section>

    <!-- 4. رحلتك نحو فرصتك (Three Steps Section مثل Journey to the Skies) -->
    <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="text-center max-w-xl mx-auto mb-12">
        <h2 class="text-2xl sm:text-3xl font-black text-[#183153]">خطوات بسيطة نحو هدفك القادم</h2>
        <p class="text-xs sm:text-sm text-slate-500 mt-2">طريق ممهد من استكشاف الفرصة حتى قبول طلبك باحترافية</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        
        <!-- الخطوة 1: استكشاف -->
        <div class="bg-white rounded-3xl p-7 border border-slate-200/80 text-right shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div>
            <div class="w-12 h-12 rounded-2xl bg-blue-50 text-[#2563EB] flex items-center justify-center text-xl font-black mb-5">
              01
            </div>
            <h3 class="text-lg font-black text-[#183153] mb-2">استكشف وقارن</h3>
            <p class="text-xs text-slate-500 leading-relaxed">
              ابحث في مئات الفرص المتجددة وصفّها حسب التخصص، المؤهل المطلوب، والعمل عن بُعد أو حضورياً.
            </p>
          </div>
          <router-link to="/explore" class="text-xs font-bold text-[#2563EB] hover:underline mt-6 inline-block">
            ابدأ البحث الآن ←
          </router-link>
        </div>

        <!-- الخطوة 2: المميزة باللون الأزرق (مثل Book A Ticket في التصميم) -->
        <div class="bg-[#2563EB] text-white rounded-3xl p-7 text-right shadow-xl hover:shadow-2xl transition transform md:-translate-y-2 flex flex-col justify-between relative overflow-hidden">
          <div class="absolute -top-10 -left-10 w-36 h-36 bg-white/10 rounded-full blur-xl"></div>
          <div>
            <div class="w-12 h-12 rounded-2xl bg-white/20 text-white flex items-center justify-center text-xl font-black mb-5 backdrop-blur-sm">
              02
            </div>
            <h3 class="text-lg font-black text-white mb-2">المطابقة الذكية</h3>
            <p class="text-xs text-blue-100 leading-relaxed">
              يقوم محرك الذكاء الاصطناعي بمقارنة مهاراتك مع متطلبات الفرصة وإخبارك بنسبة توافقك والمهارات الناقصة فوراً.
            </p>
          </div>
          <router-link to="/ai-assistant" class="text-xs font-black bg-white text-[#2563EB] hover:bg-blue-50 px-5 py-2.5 rounded-xl mt-6 inline-block text-center shadow-md">
            استشر المساعد الذكي
          </router-link>
        </div>

        <!-- الخطوة 3: التقديم والمتابعة -->
        <div class="bg-white rounded-3xl p-7 border border-slate-200/80 text-right shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div>
            <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl font-black mb-5">
              03
            </div>
            <h3 class="text-lg font-black text-[#183153] mb-2">قدّم وتابع قبولك</h3>
            <p class="text-xs text-slate-500 leading-relaxed">
              ارفع سيرتك الذاتية ورسالة التقديم بنقرة واحدة، وتابع حالة طلبك أولاً بأول من لوحة التحكم الشخصية.
            </p>
          </div>
          <router-link to="/dashboard" class="text-xs font-bold text-emerald-600 hover:underline mt-6 inline-block">
            لوحة المتابعة ←
          </router-link>
        </div>

      </div>
    </section>

    <!-- 5. قسم الـ Call-to-Action السفلي (Unleash Wanderlust Card في التصميم) -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-gradient-to-r from-blue-900 via-[#183153] to-slate-900 rounded-[2.5rem] p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div class="lg:col-span-8 space-y-4 text-right">
            <span class="text-xs font-extrabold text-blue-400 bg-blue-500/10 border border-blue-400/20 px-3 py-1 rounded-lg">
              ابدأ مسيرتك بدون تردد
            </span>
            <h2 class="text-2xl sm:text-4xl font-black leading-tight tracking-tight">
              أطلق العنان لطموحك المهني <br />مع منصة «فُرصة» الذكية
            </h2>
            <p class="text-xs sm:text-sm text-slate-300 max-w-lg leading-relaxed">
              انضم لآلاف الشباب الذين وجدوا وظيفتهم الأولى، منحهم الدراسية الممولة، وتدريباتهم الاحترافية بسهولة ومجاناً.
            </p>
          </div>

          <div class="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
            <router-link
              to="/register"
              class="bg-[#2563EB] hover:bg-blue-600 text-white font-black text-xs sm:text-sm px-8 py-3.5 rounded-2xl text-center shadow-lg transition"
            >
              إنشاء حساب جديد مجاناً ←
            </router-link>
            <router-link
              to="/explore"
              class="bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-8 py-3.5 rounded-2xl text-center backdrop-blur-md transition border border-white/10"
            >
              تصفح الفرص بدون تسجيل
            </router-link>
          </div>

        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useOpportunityStore } from '../stores/opportunities';
import api from '../services/api';

const router = useRouter();
const oppStore = useOpportunityStore();

const quickSearch = ref('');
const stats = ref({
  total_opportunities: 4,
  approved_opportunities: 4,
  total_users: 6,
  total_categories: 6,
});

// الصور الموزعة حسب التصنيف على غرار التصميم الجمالي
const cardImages = {
  jobs: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=700&q=80',
  internships: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=700&q=80',
  scholarships: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=700&q=80',
  'competitions-hackathons': 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=700&q=80',
  courses: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80',
  default: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=700&q=80',
};

const getCardImage = (slug) => {
  return cardImages[slug] || cardImages.default;
};

// جلب أول 3 فرص للعرض المميز
const featuredOpportunities = computed(() => {
  return oppStore.opportunities.slice(0, 3);
});

const handleSearch = () => {
  if (quickSearch.value.trim()) {
    router.push({ path: '/explore', query: { q: quickSearch.value.trim() } });
  } else {
    router.push('/explore');
  }
};

const fetchStats = async () => {
  try {
    const { data } = await api.get('/public-stats');
    stats.value = data;
  } catch (e) {
    console.warn('تعذر جلب الإحصائيات العامة، استخدام القيم الافتراضية.');
  }
};

onMounted(async () => {
  await Promise.all([
    oppStore.fetchCategories(),
    oppStore.fetchOpportunities(),
    fetchStats(),
  ]);
});
</script>

<style scoped>
@keyframes bounceSlow {
  0%, 100% {
    transform: translateY(-4px);
  }
  50% {
    transform: translateY(4px);
  }
}
.animate-bounce-slow {
  animation: bounceSlow 3.5s ease-in-out infinite;
}
</style>