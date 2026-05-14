<template>
  <div>
    <!-- HERO SECTION -->
    <section class="relative min-h-screen overflow-hidden bg-ivory/50 pt-28 sm:pt-32">
      <!-- Ambient Hero Glow -->
      <div class="pointer-events-none absolute -top-20 left-1/2 -z-10 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-botanical/10 blur-[120px]"></div>

      <div class="container-lux relative z-10 grid min-h-[calc(100vh-8rem)] items-center gap-12 pb-20 lg:grid-cols-[1fr_1.1fr] lg:gap-8">
        
        <!-- Hero Text -->
        <div class="relative z-20 max-w-2xl pt-10 lg:pt-0">
          <div class="flex items-center gap-3" ref="eyebrow">
            <span class="h-px w-8 bg-gradient-to-r from-transparent to-rosegold/60"></span>
            <p class="text-[10px] font-black uppercase tracking-[0.35em] text-rosegold sm:text-xs">
              Glow & Purity
            </p>
          </div>
          <h1 ref="headline" class="mt-6 font-display text-5xl font-medium leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-[5.5rem] lg:leading-[1]">
            Luxury skincare for a softer radiance.
          </h1>
          <p ref="heroCopy" class="mt-6 max-w-lg text-base leading-relaxed text-mink/80 sm:mt-8 sm:text-lg sm:leading-8">
            Botanical actives, luminous textures, and a calm, curated ritual designed to elevate the modern woman's daily routine.
          </p>
          <div ref="heroCta" class="mt-10 flex flex-wrap items-center gap-4 sm:mt-12">
            <RouterLink to="/shop" class="group flex items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 text-sm font-bold text-white transition-all hover:bg-ink/90 hover:shadow-lg active:scale-95">
              Shop the Glow 
              <ArrowRight class="h-4 w-4 transition-transform group-hover:translate-x-1" stroke-width="2.5" />
            </RouterLink>
            <RouterLink to="/about" class="rounded-full border border-ink/10 bg-white/50 px-8 py-4 text-sm font-bold text-ink transition-all hover:bg-white hover:shadow-sm active:scale-95">
              Our Story
            </RouterLink>
          </div>
        </div>

        <!-- Hero Imagery & Floating Cards -->
        <div class="relative w-full pb-10 lg:pb-0" aria-label="Luxury skincare campaign">
          <div ref="heroImage" class="relative ml-auto h-[480px] w-full max-w-[560px] overflow-hidden rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] sm:h-[640px] sm:rounded-[2.5rem]">
            <img
              class="absolute inset-0 h-full w-full object-cover"
              src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=88"
              alt="Woman with luminous skincare finish"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent"></div>
          </div>

          <!-- Floating Glass Card 1 -->
          <div ref="floatOne" class="absolute -left-4 top-16 w-40 rounded-[1.5rem] border border-white/60 bg-white/40 p-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl sm:-left-12 sm:top-24 sm:w-48 sm:p-3">
            <img class="h-32 w-full rounded-[1rem] object-cover sm:h-40 sm:rounded-[1.25rem]" src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=85" alt="Barrier cream" />
            <div class="px-1 py-2 text-center">
              <p class="text-xs font-bold text-ink sm:text-sm">Barrier Cream</p>
              <p class="text-[10px] text-mink/80">Hydration</p>
            </div>
          </div>

          <!-- Floating Glass Card 2 -->
          <div ref="floatTwo" class="absolute -bottom-6 right-4 z-10 w-44 rounded-[1.5rem] border border-white/60 bg-white/40 p-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl sm:-right-8 sm:bottom-12 sm:w-56 sm:p-3">
            <img class="h-28 w-full rounded-[1rem] object-cover sm:h-36 sm:rounded-[1.25rem]" src="https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=500&q=85" alt="Glow serum" />
            <div class="px-1 py-2 text-center">
              <p class="text-xs font-bold text-ink sm:text-sm">Botanical C Serum</p>
              <p class="text-[10px] text-mink/80">Treatment</p>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- PROMOTIONS SECTION -->
    <section v-if="catalog.promotedProducts.length" class="container-lux py-16 sm:py-24">
      <div class="relative overflow-hidden rounded-[2.5rem] border border-white/60 bg-gradient-to-br from-coral/10 via-white/50 to-rosegold/5 p-6 shadow-sm backdrop-blur-xl sm:p-10 lg:p-12">
        <div class="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div class="flex items-center gap-2">
              <span class="relative flex h-2.5 w-2.5">
                <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-75"></span>
                <span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-coral"></span>
              </span>
              <p class="text-[10px] font-black uppercase tracking-widest text-coral sm:text-xs">Live Promotions</p>
            </div>
            <h2 class="mt-3 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">Festival Offers</h2>
          </div>
          <RouterLink to="/shop" class="group flex w-fit items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-ink shadow-sm transition-all hover:bg-coral hover:text-white active:scale-95">
            Shop Deals <ArrowRight class="h-4 w-4 transition-transform group-hover:translate-x-1" stroke-width="2.5" />
          </RouterLink>
        </div>
        
        <div class="relative z-10 mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 lg:gap-8">
          <ProductCard v-for="product in catalog.promotedProducts.slice(0, 4)" :key="product._id" :product="product" />
        </div>
      </div>
    </section>

    <!-- BEST SELLERS -->
    <section class="container-lux py-16 sm:py-24">
      <SectionHeader
        eyebrow="Loved rituals"
        title="Best Sellers"
        copy="High-performance essentials chosen for barrier comfort, botanical brightness, and lasting glow."
      />
      <div class="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 lg:gap-8">
        <ProductCard v-for="product in catalog.bestSellers" :key="product._id" :product="product" data-reveal />
      </div>
      <div class="mt-12 flex justify-center">
        <RouterLink to="/best-sellers" class="rounded-full border border-ink/10 bg-white px-8 py-3.5 text-sm font-bold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white">
          View All Best Sellers
        </RouterLink>
      </div>
    </section>

    <!-- CATEGORIES (Bento Grid Layout) -->
    <section class="relative py-20 sm:py-32">
      <div class="pointer-events-none absolute inset-0 -z-10 bg-white/50"></div>
      <div class="container-lux">
        <SectionHeader
          eyebrow="Shop by ritual"
          title="Curated Categories"
          copy="Build a routine around cleansing, targeted treatment, hydration, SPF, and full-body care."
        />
        
        <!-- Bento Grid -->
        <div class="grid auto-rows-[200px] grid-cols-1 gap-4 sm:auto-rows-[240px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <RouterLink
            v-for="(category, index) in catalog.categories.slice(0, 5)"
            :key="category.slug"
            :to="`/categories/${category.slug}`"
            class="group relative overflow-hidden rounded-[1.5rem] shadow-sm sm:rounded-[2rem]"
            :class="{
              'lg:col-span-2 lg:row-span-2': index === 0, // Featured large category
              'sm:col-span-1 sm:row-span-1': index !== 0   // Standard grid categories
            }"
            data-reveal
          >
            <img :src="category.image" :alt="category.name" class="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110" />
            
            <!-- Cinematic overlay -->
            <div class="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent transition-opacity duration-500 group-hover:opacity-90"></div>
            
            <div class="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <h3 class="font-display text-2xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-rosegold sm:text-3xl lg:text-4xl">
                {{ category.name }}
              </h3>
              <p class="mt-2 line-clamp-2 text-xs leading-relaxed text-white/80 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:text-sm" :class="index === 0 ? 'translate-y-2' : 'hidden lg:block lg:translate-y-2'">
                {{ category.copy }}
              </p>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- GALLERY SECTION -->
    <section class="container-lux py-16 sm:py-24">
      <SectionHeader eyebrow="Social glow" title="From the ritual shelf" />
      <div class="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5 lg:gap-5">
        <div v-for="image in gallery" :key="image" class="group relative overflow-hidden rounded-[1.25rem] bg-ink/5 sm:rounded-[1.5rem]" data-reveal>
          <img 
            :src="image" 
            alt="Instagram skincare editorial" 
            class="aspect-square w-full object-cover transition-all duration-700 ease-out group-hover:scale-110" 
          />
          <div class="absolute inset-0 bg-ink/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
        </div>
      </div>
    </section>

    <!-- NEWSLETTER SECTION -->
    
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { gsap } from 'gsap';
import { ArrowRight } from 'lucide-vue-next';
import ProductCard from '../components/ProductCard.vue';
import SectionHeader from '../components/SectionHeader.vue';
import { gallery } from '../data/catalog';
import { useCatalogStore } from '../stores/catalog';

const catalog = useCatalogStore();
const eyebrow = ref(null);
const headline = ref(null);
const heroCopy = ref(null);
const heroCta = ref(null);
const heroImage = ref(null);
const floatOne = ref(null);
const floatTwo = ref(null);

onMounted(() => {
  catalog.fetchProducts();
  catalog.fetchCategories();
  
  // High-end GSAP load-in sequence
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  
  tl.from([eyebrow.value, headline.value, heroCopy.value, heroCta.value], {
    y: 40,
    opacity: 0,
    duration: 1,
    stagger: 0.15
  })
  .from(heroImage.value, { 
    y: 60,
    scale: 0.95, 
    opacity: 0, 
    duration: 1.2,
    ease: 'expo.out'
  }, '-=0.8')
  .from([floatOne.value, floatTwo.value], {
    y: 30,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
    ease: 'back.out(1.2)'
  }, '-=0.8');

  // Ambient floating animations for the glass cards
  gsap.to(floatOne.value, { y: -15, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to(floatTwo.value, { y: 15, duration: 3.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
});
</script>