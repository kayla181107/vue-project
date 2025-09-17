<template>
  <div>
    <label>Image URL</label>
    <input v-model="imageUrl" placeholder="https://..." class="w-full border p-2 rounded" />
    <div class="my-2">or</div>
    <input type="file" accept="image/*" @change="onFile" />
    <div v-if="preview" class="mt-2">
      <img :src="preview" class="w-48 h-36 object-cover border rounded" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
const props = defineProps<{ modelValue?: string }>()
const emit = defineEmits(['update:modelValue'])
const imageUrl = ref(props.modelValue ?? '')
const preview = ref<string | null>(props.modelValue ?? null)

watch(imageUrl, v => { preview.value = v || null; emit('update:modelValue', v) })

function onFile(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (file) {
    const url = URL.createObjectURL(file)
    preview.value = url
    imageUrl.value = url
  }
}
</script>
