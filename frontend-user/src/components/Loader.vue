<template>
  <div
    v-if="visible"
    ref="loader"
    class="pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-ivory"
    aria-label="Loading Glow and Purity"
  >
    <div class="text-center">
      <div
        ref="mark"
        class="mx-auto mb-5 grid h-20 w-20 place-items-center rounded-full border border-rosegold/20 bg-pearl shadow-glow"
      >
        <span class="font-display text-3xl text-rosegold">G</span>
      </div>
      <p ref="name" class="font-display text-4xl text-ink">Glow & Purity</p>
      <p ref="copy" class="mt-3 text-sm uppercase tracking-[0.36em] text-mink">
        Botanical luxury
      </p>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { gsap } from 'gsap';

const visible = ref(true);
const loader = ref(null);
const mark = ref(null);
const name = ref(null);
const copy = ref(null);

onMounted(() => {
  const fallback = window.setTimeout(() => {
    visible.value = false;
  }, 2200);

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    onComplete: () => {
      window.clearTimeout(fallback);
      visible.value = false;
    }
  });

  tl.from(mark.value, { scale: 0.7, opacity: 0, duration: 0.55 })
    .from(name.value, { y: 20, opacity: 0, duration: 0.55 }, '-=0.25')
    .from(copy.value, { y: 12, opacity: 0, duration: 0.45 }, '-=0.3')
    .to(loader.value, { opacity: 0, duration: 0.55, delay: 0.25 });
});
</script>
