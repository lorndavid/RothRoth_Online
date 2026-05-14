<template>
  <div class="relative mx-auto mb-10 max-w-3xl text-center sm:mb-16 md:mb-20" data-reveal>
    
    <!-- Eyebrow with elegant fading separator lines -->
    <div class="flex items-center justify-center gap-3 sm:gap-4">
      <span class="h-[1px] w-8 bg-gradient-to-r from-transparent to-rosegold/50 sm:w-12"></span>
      <p class="text-[10px] font-black uppercase tracking-[0.3em] text-rosegold sm:text-xs sm:tracking-[0.35em]">
        {{ eyebrow }}
      </p>
      <span class="h-[1px] w-8 bg-gradient-to-l from-transparent to-rosegold/50 sm:w-12"></span>
    </div>

    <!-- Editorial Title -->
    <h2 class="mt-4 font-display text-4xl font-medium leading-[1.1] tracking-tight text-ink sm:mt-5 sm:text-5xl md:text-6xl lg:text-[4.25rem]">
      {{ title }}
    </h2>

    <!-- Softer, relaxed description -->
    <p v-if="copy" class="mx-auto mt-4 max-w-2xl px-4 text-sm leading-relaxed text-mink/80 sm:mt-6 sm:px-0 sm:text-base md:text-lg">
      {{ copy }}
    </p>
    
  </div>
</template>

<script setup>
defineProps({
  eyebrow: { type: String, default: 'Glow ritual' },
  title: { type: String, required: true },
  copy: { type: String, default: '' }
});
</script>