<template>
  <Teleport to="body">
    <!-- 
      Container: 
      Mobile -> Centered at the top, small gap. 
      Desktop -> Top right, larger gap.
      pointer-events-none ensures clicks pass through the invisible container 
    -->
    <div class="pointer-events-none fixed inset-x-4 top-4 z-[120] flex flex-col items-center gap-2 sm:left-auto sm:right-6 sm:top-24 sm:w-[380px] sm:items-end sm:gap-3">
      <TransitionGroup name="toast">
        <article
          v-for="item in notifications.items"
          :key="item.id"
          class="pointer-events-auto flex w-full max-w-[340px] items-start gap-3 rounded-[1.25rem] border bg-white/85 p-3 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] backdrop-blur-xl sm:max-w-full sm:rounded-[1.5rem] sm:p-4"
          :class="item.type === 'error' ? 'border-coral/20' : 'border-botanical/20'"
        >
          <!-- Icon Container -->
          <span
            class="grid h-8 w-8 shrink-0 place-items-center rounded-full sm:h-10 sm:w-10"
            :class="item.type === 'error' ? 'bg-coral/10 text-coral' : 'bg-botanical/10 text-botanical'"
          >
            <AlertCircle v-if="item.type === 'error'" class="h-4 w-4 sm:h-5 sm:w-5" stroke-width="2.5" />
            <CheckCircle2 v-else class="h-4 w-4 sm:h-5 sm:w-5" stroke-width="2.5" />
          </span>
          
          <!-- Text Content -->
          <div class="min-w-0 flex-1 pt-0.5 sm:pt-1">
            <p class="text-sm font-bold tracking-tight text-ink sm:text-base">{{ item.title }}</p>
            <p v-if="item.message" class="mt-0.5 text-[11px] leading-relaxed text-mink/90 sm:mt-1 sm:text-sm">
              {{ item.message }}
            </p>
          </div>
          
          <!-- Close Button -->
          <button 
            class="grid h-7 w-7 shrink-0 place-items-center rounded-full text-mink/50 transition-colors hover:bg-black/5 hover:text-ink sm:h-8 sm:w-8" 
            aria-label="Close notification"
            @click="notifications.remove(item.id)"
          >
            <X class="h-4 w-4" stroke-width="2.5" />
          </button>
        </article>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<script setup>
import { AlertCircle, CheckCircle2, X } from 'lucide-vue-next';
import { useNotificationStore } from '../stores/notifications';

const notifications = useNotificationStore();
</script>

<style scoped>
/* Smooth, iOS-style spring animations for the toasts */
.toast-move,
.toast-enter-active,
.toast-leave-active {
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.toast-enter-from {
  opacity: 0;
  transform: translateY(-20px) scale(0.95);
}

.toast-leave-to {
  opacity: 0;
  transform: scale(0.95);
}

/* Ensure leaving items don't break the layout flow of moving items */
.toast-leave-active {
  position: absolute;
}
</style>