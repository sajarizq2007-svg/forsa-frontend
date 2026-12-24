import { defineStore } from 'pinia';
import api from '../services/api';

export const useAIAssistantStore = defineStore('aiAssistant', {
  state: () => ({
    messages: [
      {
        id: 1,
        sender: 'ai',
        text: 'مرحباً بك في مساعد «فُرصة» الذكي! كيف يمكنني مساعدتك اليوم في استكشاف الفرص أو مراجعة متطلباتك؟',
      },
    ],
    isTyping: false,
  }),

  actions: {
    async sendMessage(userQuestion, opportunityId = null) {
      this.messages.push({ id: Date.now(), sender: 'user', text: userQuestion });
      this.isTyping = true;

      try {
        const { data } = await api.post('/ai-assistant/chat', {
          message: userQuestion,
          opportunity_id: opportunityId,
        });
        this.messages.push({ id: Date.now() + 1, sender: 'ai', text: data.reply });
      } catch (err) {
        this.messages.push({
          id: Date.now() + 1,
          sender: 'ai',
          text: err.response?.status === 401
            ? 'يرجى تسجيل الدخول أولاً حتى أتمكن من تحليل ملفك الشخصي ومساعدتك بدقة.'
            : 'حدث خطأ أثناء الاتصال بالمساعد الذكي، حاول مجدداً.',
        });
      } finally {
        this.isTyping = false;
      }
    },
  },
});