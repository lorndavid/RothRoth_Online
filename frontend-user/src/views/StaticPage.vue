<template>
  <section class="relative min-h-screen pb-24 pt-28 sm:pt-32">
    <!-- Ambient Background Glow -->
    <div class="pointer-events-none absolute left-1/2 top-0 -z-10 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-botanical/10 blur-[150px]"></div>

    <div class="container-lux relative z-10 animate-fade-in-up">
      <div class="mx-auto max-w-[900px] overflow-hidden rounded-[2.5rem] border border-white/60 bg-white/50 p-8 shadow-[0_8px_40px_rgba(0,0,0,0.04)] backdrop-blur-xl sm:p-12 md:p-16 lg:p-20">
        
        <!-- Header -->
        <div class="text-center">
          <div class="flex items-center justify-center gap-3 sm:gap-4">
            <span class="h-px w-8 bg-gradient-to-r from-transparent to-rosegold/50 sm:w-12"></span>
            <p class="text-[10px] font-black uppercase tracking-[0.3em] text-rosegold sm:text-xs sm:tracking-[0.35em]">
              {{ content.eyebrow }}
            </p>
            <span class="h-px w-8 bg-gradient-to-l from-transparent to-rosegold/50 sm:w-12"></span>
          </div>
          <h1 class="mt-6 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl md:text-6xl lg:text-[4.5rem] lg:leading-[1.1]">
            {{ content.title }}
          </h1>
        </div>

        <!-- Body Content -->
        <div class="mx-auto mt-12 max-w-2xl space-y-6 sm:mt-16 sm:space-y-8">
          <p 
            v-for="(paragraph, index) in content.paragraphs" 
            :key="index" 
            class="text-base leading-relaxed text-mink/90 sm:text-lg sm:leading-[1.8]"
            :class="{ 'font-medium text-ink': index === 0 && page === 'about' }"
          >
            {{ paragraph }}
          </p>
        </div>

        <!-- Contact Cards (Only visible on 'contact' page) -->
        <div v-if="page === 'contact'" class="mt-16 border-t border-ink/5 pt-12 sm:mt-20">
          <h2 class="text-center font-display text-2xl font-bold text-ink sm:text-3xl">Get in touch</h2>
          <div class="mt-8 grid gap-5 sm:grid-cols-3">
            <a
              v-for="social in socials"
              :key="social.label"
              :href="social.href"
              target="_blank"
              rel="noreferrer"
              class="group relative flex flex-col items-center justify-center rounded-[2rem] border border-white/60 bg-white/40 p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:bg-white/80 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)]"
            >
              <div class="mb-5 grid h-16 w-16 place-items-center rounded-full bg-coral/10 text-coral transition-all duration-300 group-hover:scale-110 group-hover:bg-coral group-hover:text-white group-hover:shadow-md">
                <component :is="social.icon" :size="28" stroke-width="1.5" />
              </div>
              <p class="font-display text-xl font-bold text-ink">{{ social.label }}</p>
              <p class="mt-2 text-xs leading-relaxed text-mink/80 sm:text-sm">{{ social.copy }}</p>
            </a>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { Facebook, Music2, Send } from 'lucide-vue-next';

const props = defineProps({
  page: { type: String, required: true }
});

const pages = {
  about: {
    eyebrow: 'Our Story',
    title: 'Botanical science with a luxury sensibility.',
    paragraphs: [
      'Glow & Purity creates elevated skincare rituals for women who want formulas that feel beautiful and perform with consistency.',
      'We focus on barrier care, modern actives, and sensorial textures that turn everyday routines into calm, luminous moments.',
      'Every product in our collection is rigorously tested to ensure it meets our standards for efficacy, safety, and an unparalleled tactile experience.'
    ]
  },
  contact: {
    eyebrow: 'Client Care',
    title: 'Contact Glow & Purity.',
    paragraphs: [
      'We are here to assist you with any questions about our formulas, your current ritual, or recent orders.',
      'Reach the store directly through our social channels below for the fastest support regarding stock, delivery, and partnership inquiries.'
    ]
  },
  faq: {
    eyebrow: 'Answers',
    title: 'Frequently asked questions.',
    paragraphs: [
      'Orders are processed immediately after your KHQR Bakong payment is confirmed securely on your device.',
      'For DUC delivery, we only require your room and apartment information. For standard delivery outside DUC, please provide your full phone number and address.',
      'Our products are formulated for broad skin compatibility and barrier support, but we always recommend patch testing new formulas, especially for highly sensitive skin.'
    ]
  },
  privacy: {
    eyebrow: 'Privacy',
    title: 'Your information is handled with care.',
    paragraphs: [
      'We respect your privacy. We collect account, order, payment, and delivery details solely to operate the store, process your orders, and support customer service.',
      'Your security is paramount. Authentication uses secure HTTP-only cookies and heavily encrypted passwords on our backend infrastructure to ensure your data remains safe.'
    ]
  }
};

const socials = [
  {
    label: 'Telegram',
    href: import.meta.env.VITE_TELEGRAM_URL || 'https://t.me/your_store',
    copy: 'Fast order support and payment help.',
    icon: Send
  },
  {
    label: 'Facebook',
    href: import.meta.env.VITE_FACEBOOK_URL || 'https://facebook.com/your_store',
    copy: 'New stock, offers, and customer care.',
    icon: Facebook
  },
  {
    label: 'TikTok',
    href: import.meta.env.VITE_TIKTOK_URL || 'https://tiktok.com/@your_store',
    copy: 'Routine videos and product launches.',
    icon: Music2
  }
];

const content = computed(() => pages[props.page] || pages.about);
</script>

<style scoped>
/* Smooth entrance animation */
.animate-fade-in-up {
  animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>