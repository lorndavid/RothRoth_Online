<template>
  <Teleport to="body">
    <div class="fixed right-4 top-24 z-[120] grid w-[min(380px,calc(100vw-2rem))] gap-3">
      <TransitionGroup name="toast">
        <article
          v-for="item in notifications.items"
          :key="item.id"
          class="flex items-start gap-3 rounded-[1rem] border bg-panel/95 p-4 shadow-xl backdrop-blur dark:bg-gray-900/95"
          :class="item.type === 'error' ? 'border-coral/30' : 'border-sage/30'"
        >
          <span
            class="grid h-10 w-10 shrink-0 place-items-center rounded-full"
            :class="item.type === 'error' ? 'bg-coral/15 text-coral' : 'bg-sage/15 text-sage'"
          >
            <AlertCircle v-if="item.type === 'error'" :size="20" />
            <CheckCircle2 v-else :size="20" />
          </span>
          <div class="min-w-0 flex-1">
            <p class="font-black">{{ item.title }}</p>
            <p v-if="item.message" class="mt-1 text-sm leading-5 text-muted dark:text-white/60">{{ item.message }}</p>
          </div>
          <button class="grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-white dark:hover:bg-white/10" @click="notifications.remove(item.id)">
            <X :size="16" />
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
