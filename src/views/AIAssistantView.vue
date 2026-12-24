<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <div class="bg-white rounded-3xl border border-slate-200/80 shadow-lg flex flex-col h-[78vh]">
      <!-- ترويسة المساعد الذكي -->
      <div class="p-4 sm:p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/70 rounded-t-3xl">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-2xl bg-[#2563EB] text-white flex items-center justify-center font-bold text-lg">
            🤖
          </div>
          <div>
            <h2 class="font-black text-[#183153] text-sm sm:text-base">مساعد فُرصة الذكي (AI)</h2>
            <span class="text-xs text-emerald-600 font-bold flex items-center gap-1">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> متصل بقاعدة بيانات الفرص
            </span>
          </div>
        </div>

        <!-- اختيار فرصة لمناقشتها -->
        <select
          v-model="selectedOpportunityId"
          class="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 max-w-xs focus:outline-none focus:border-[#2563EB]"
        >
          <option :value="null">محادثة عامة (كل الفرص)</option>
          <option v-for="opp in oppStore.opportunities" :key="opp.id" :value="opp.id">
            فرصة: {{ opp.title }}
          </option>
        </select>
      </div>

      <!-- منطقة الرسائل -->
      <div ref="chatBox" class="flex-1 overflow-y-auto p-6 space-y-4">
        <div
          v-for="msg in aiStore.messages"
          :key="msg.id"
          class="flex flex-col"
        >
          <div
            :class="msg.sender === 'user' ? 'self-start bg-[#183153] text-white' : 'self-end bg-slate-100 text-slate-800'"
            class="max-w-[85%] rounded-2xl px-5 py-3.5 text-sm leading-relaxed whitespace-pre-line shadow-sm"
          >
            {{ msg.text }}
          </div>

          <!-- بطاقات الفرص المقترحة من الـ AI -->
          <div v-if="msg.suggestedOpportunities?.length" class="self-end mt-2 flex flex-wrap gap-2 max-w-[85%]">
            <router-link
              v-for="opp in msg.suggestedOpportunities"
              :key="opp.id"
              :to="`/opportunity/${opp.id}`"
              class="text-xs bg-blue-50 hover:bg-blue-100 text-[#2563EB] border border-blue-200 px-3 py-1.5 rounded-xl font-bold transition"
            >
              🔗 {{ opp.title }} ({{ opp.match_score }}%)
            </router-link>
          </div>
        </div>

        <div v-if="aiStore.isTyping" class="flex justify-end">
          <div class="bg-slate-100 text-slate-500 text-xs px-4 py-2 rounded-xl animate-pulse font-bold">
            جاري التحليل وصياغة الإجابة...
          </div>
        </div>
      </div>

      <!-- أسئلة مقترحة -->
      <div class="px-5 py-2.5 flex flex-wrap gap-2 border-t border-slate-100 bg-slate-50/50">
        <button
          v-for="hint in quickHints"
          :key="hint"
          type="button"
          @click="sendHint(hint)"
          class="text-xs bg-white border border-slate-200 hover:border-[#2563EB] text-slate-600 px-3 py-1.5 rounded-full font-bold transition"
        >
          {{ hint }}
        </button>
      </div>

      <!-- إدخال الرسالة -->
      <form @submit.prevent="handleSend" class="p-4 border-t border-slate-200 flex gap-3">
        <input
          v-model="inputQuery"
          type="text"
          placeholder="اسألني عن الفرص، شروط التقديم، أو مهاراتك الناقصة..."
          class="flex-1 px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#2563EB]"
        />
        <button
          type="submit"
          :disabled="aiStore.isTyping"
          class="bg-[#2563EB] hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-3 rounded-xl font-bold text-sm transition"
        >
          إرسال
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useAIAssistantStore } from '../stores/aiAssistant';
import { useOpportunityStore } from '../stores/opportunities';

const route = useRoute();
const aiStore = useAIAssistantStore();
const oppStore = useOpportunityStore();

const inputQuery = ref('');
const selectedOpportunityId = ref(null);
const chatBox = ref(null);

const quickHints = [
  'اقترح لي أفضل 3 فرص تناسب ملفي',
  'ما المهارات التي ينقصني تعلمها؟',
  'اشرح لي شروط هذه الفرصة ونسبة توافقي',
];

const scrollToBottom = async () => {
  await nextTick();
  if (chatBox.value) {
    chatBox.value.scrollTop = chatBox.value.scrollHeight;
  }
};

const handleSend = async () => {
  const text = inputQuery.value.trim();
  if (!text || aiStore.isTyping) return;
  inputQuery.value = '';
  await aiStore.sendMessage(text, selectedOpportunityId.value);
};

const sendHint = async (hint) => {
  if (aiStore.isTyping) return;
  await aiStore.sendMessage(hint, selectedOpportunityId.value);
};

watch(() => aiStore.messages.length, scrollToBottom);

onMounted(async () => {
  if (oppStore.opportunities.length === 0) {
    await oppStore.fetchOpportunities();
  }
  if (route.query.opportunity_id) {
    selectedOpportunityId.value = Number(route.query.opportunity_id);
  }
});
</script>