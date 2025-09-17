<template>
  <teleport to="body">
    <div v-if="open" class="fixed inset-0 flex items-center justify-center z-50">
      <!-- background gelap -->
      <div class="absolute inset-0 bg-black/40" @click.self="closeModal"></div>

      <!-- konten modal -->
      <div class="bg-white rounded-lg shadow-lg max-w-lg w-full z-10 p-6 relative">
        <slot></slot>
        <button 
          @click="closeModal" 
          class="absolute top-3 right-3 font-bold text-gray-600 hover:text-gray-800"
        >
          ✕
        </button>
      </div>
    </div>
  </teleport>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue'

// props: open/close modal
const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ (e: 'close'): void }>()

function closeModal() {
  emit('close')
}
</script>
