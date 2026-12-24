<template>
  <footer class="bg-[#183153] text-white pt-16 pb-12 border-t border-slate-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-700/60">
        
        <!-- التعريف -->
        <div class="md:col-span-1">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-10 h-10 rounded-xl bg-[#2563EB] flex items-center justify-center font-bold text-lg">فُ</div>
            <span class="text-2xl font-black">فُرصة</span>
          </div>
          <p class="text-slate-400 text-sm leading-relaxed mb-4">
            المنصة الذكية الرائدة لاكتشاف الفرص التعليمية والمهنية وتسهيل الوصول إليها بالاعتماد على خوارزميات المطابقة الذكية.
          </p>
        </div>

        <!-- روابط سريعة -->
        <div>
          <h4 class="text-base font-bold text-white mb-4">تصنيفات الفرص</h4>
          <ul class="space-y-2 text-sm text-slate-400">
            <li><router-link to="/explore?category=jobs" class="hover:text-white transition">الوظائف الشاغرة</router-link></li>
            <li><router-link to="/explore?category=scholarships" class="hover:text-white transition">المنح الدراسية</router-link></li>
            <li><router-link to="/explore?category=internships" class="hover:text-white transition">التدريب العملي</router-link></li>
            <li><router-link to="/explore?category=hackathons" class="hover:text-white transition">المسابقات والهاكاثون</router-link></li>
          </ul>
        </div>

        <!-- أدوات المنصة -->
        <div>
          <h4 class="text-base font-bold text-white mb-4">الخدمات والميزات</h4>
          <ul class="space-y-2 text-sm text-slate-400">
            <li><router-link to="/ai-assistant" class="hover:text-white transition">المساعد الذكي (AI)</router-link></li>
            <li><router-link to="/dashboard" class="hover:text-white transition">متابعة مواعيد التقديم</router-link></li>
            <li><router-link to="/dashboard" class="hover:text-white transition">حساب نسبة المطابقة</router-link></li>
          </ul>
        </div>

        <!-- التواصل -->
        <div>
          <h4 class="text-base font-bold text-white mb-4">منصة فُرصة</h4>
          <p class="text-xs text-slate-400 leading-relaxed">
            وفق المعايير والمواصفات المعتمدة لوثيقة متطلبات البرمجيات (SRS).
          </p>
          <div class="mt-4 inline-flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700 text-xs text-emerald-400">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            النموذج التجريبي نشط ومكتمل
          </div>
        </div>

      </div>

      <div class="pt-8 text-center text-xs text-slate-500">
        جميع الحقوق محفوظة © {{ new Date().getFullYear() }} منصة فُرصة – FORSA
      </div>
    </div>
  </footer>
</template>