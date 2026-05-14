<template>
  <section class="min-h-screen bg-ivory/30 pt-20 sm:pt-24 lg:pt-0">
    <div class="mx-auto flex min-h-screen max-w-[1600px] flex-col lg:grid lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-12 xl:gap-20">
      
      <!-- Editorial Image (Hidden on Mobile, anchors the left on Desktop) -->
      <div class="hidden h-full max-h-[90vh] w-full p-6 lg:block xl:p-10">
        <div class="relative h-full w-full overflow-hidden rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)]">
          <img
            class="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
            src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=88"
            alt="Luxury beauty portrait"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent"></div>
        </div>
      </div>

      <!-- Auth Form Container -->
      <div class="flex w-full flex-col items-center justify-center px-4 py-10 sm:px-6 lg:items-start lg:px-8">
        <div class="w-full max-w-[440px] rounded-[2rem] border border-white/60 bg-white/70 p-8 shadow-[0_8px_40px_rgba(0,0,0,0.04)] backdrop-blur-2xl sm:p-10">
          
          <!-- Header -->
          <div class="mb-8">
            <p class="text-[10px] font-black uppercase tracking-[0.3em] text-rosegold sm:text-xs">Member Access</p>
            <h1 class="mt-3 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
              {{ isRegister ? 'Create Account' : 'Welcome Back' }}
            </h1>
            <p class="mt-3 text-sm leading-relaxed text-mink/80">
              {{ isRegister ? 'Join us to unlock exclusive botanical rituals and personalized skincare.' : 'Sign in to access your rituals, orders, and exclusive offers.' }}
            </p>
          </div>

          <!-- Social Auth -->
          <button 
            class="group flex w-full items-center justify-center gap-3 rounded-xl border border-ink/10 bg-white py-3.5 text-sm font-bold text-ink transition-all hover:bg-gray-50 hover:shadow-sm active:scale-[0.98]" 
            @click="loginWithGoogle"
          >
            <svg class="h-5 w-5 transition-transform group-hover:scale-110" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <!-- Divider -->
          <div class="relative my-7 flex items-center">
            <div class="flex-grow border-t border-ink/10"></div>
            <span class="bg-transparent px-4 text-[10px] font-bold uppercase tracking-widest text-mink/50">Or with email</span>
            <div class="flex-grow border-t border-ink/10"></div>
          </div>

          <!-- Form -->
          <form class="grid gap-5" @submit.prevent="submit">
            
            <div v-if="isRegister" class="space-y-1.5">
              <label class="text-[11px] font-bold uppercase tracking-widest text-ink/70">Full Name</label>
              <input v-model="form.name" type="text" class="w-full rounded-xl border border-white/50 bg-white/50 px-4 py-3.5 text-sm text-ink outline-none transition-all placeholder:text-mink/40 focus:border-rosegold/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,136,121,0.1)]" placeholder="Jane Doe" required />
            </div>

            <div class="space-y-1.5">
              <label class="text-[11px] font-bold uppercase tracking-widest text-ink/70">Email Address</label>
              <input v-model="form.email" type="email" class="w-full rounded-xl border border-white/50 bg-white/50 px-4 py-3.5 text-sm text-ink outline-none transition-all placeholder:text-mink/40 focus:border-rosegold/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,136,121,0.1)]" placeholder="you@example.com" required />
            </div>

            <div class="space-y-1.5">
              <div class="flex items-center justify-between">
                <label class="text-[11px] font-bold uppercase tracking-widest text-ink/70">Password</label>
                <RouterLink v-if="!isRegister" class="text-[11px] font-bold text-rosegold transition-colors hover:text-ink" to="/login">Forgot?</RouterLink>
              </div>
              <input v-model="form.password" type="password" class="w-full rounded-xl border border-white/50 bg-white/50 px-4 py-3.5 text-sm text-ink outline-none transition-all placeholder:text-mink/40 focus:border-rosegold/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,136,121,0.1)]" placeholder="••••••••" required />
            </div>

            <button class="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-ink py-4 text-sm font-bold text-white transition-all hover:bg-ink/90 hover:shadow-lg active:scale-[0.98]" :disabled="auth.loading">
              <Loader2 v-if="auth.loading" class="animate-spin" :size="18" />
              <span>{{ auth.loading ? 'Authenticating...' : isRegister ? 'Create Account' : 'Sign In' }}</span>
            </button>
            
          </form>

          <!-- Error Alert -->
          <div v-if="error" class="mt-5 rounded-xl border border-coral/20 bg-coral/5 p-4 text-sm font-medium text-coral">
            {{ error }}
          </div>

          <!-- Footer Switch -->
          <p class="mt-8 text-center text-sm text-mink">
            {{ isRegister ? 'Already have an account?' : 'New to Glow & Purity?' }}
            <RouterLink class="font-bold text-ink transition-colors hover:text-rosegold" :to="isRegister ? '/login' : '/register'">
              {{ isRegister ? 'Sign In' : 'Create an account' }}
            </RouterLink>
          </p>

        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { computed, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Loader2 } from 'lucide-vue-next';
import { useAuthStore } from '../stores/auth';
import { useNotificationStore } from '../stores/notifications';

const props = defineProps({
  mode: { type: String, default: 'login' }
});

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();
const notify = useNotificationStore();
const error = ref('');
const isRegister = computed(() => props.mode === 'register' || route.name === 'register');

// Form defaults retained for testing purposes
const form = reactive({
  name: '',
  email: 'guest@glowpurity.com',
  password: 'Glowpurity123'
});

async function submit() {
  error.value = '';
  try {
    if (isRegister.value) {
      await auth.register(form);
      notify.success('Account created', 'Your profile is ready.');
    } else {
      await auth.login(form);
      notify.success('Login successful', 'Welcome back.');
    }
    router.push(route.query.redirect || '/profile');
  } catch (err) {
    error.value = err.message || 'Authentication failed.';
  }
}

function loginWithGoogle() {
  const baseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000/api';
  const redirect = encodeURIComponent(route.query.redirect || '/profile');
  window.location.href = `${baseUrl}/auth/google?redirect=${redirect}`;
}
</script>