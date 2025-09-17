<template>
  <div class="product-card">
    <!-- Tombol favorit -->
    <button class="favorite-btn" @click="toggleFavorite">
      <span v-if="isFavorite" class="favorite active">❤️</span>
      <span v-else class="favorite">🤍</span>
    </button>

    <!-- Gambar Produk -->
    <img
      :src="product.image || '/products/placeholder.jpg'"
      alt="product"
      class="product-image"
    />

    <!-- Info Produk -->
    <h3 class="product-name">{{ product.name }}</h3>
    <p class="product-price">Rp {{ product.price.toLocaleString('id-ID') }}</p>

    <div class="actions">
      <button class="btn btn-secondary" @click="openProduct">
        View
      </button>
      <button class="btn btn-primary" @click="addToCart">
        Add
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watchEffect, computed } from 'vue'
import { useCartStore } from '@/stores/cart'
import { useFavoritesStore } from '@/stores/favorites'
import type { Product } from '@/types/Product'

const props = defineProps<{ product: Product }>()
const emit = defineEmits(['open', 'toggle-favorite'])

const cart = useCartStore()
const favoritesStore = useFavoritesStore()
const product = computed(() => props.product)

const isFavorite = ref(false)

watchEffect(() => {
  const id = product.value?.id
  if (!id) {
    isFavorite.value = false
    return
  }
  isFavorite.value = favoritesStore.isFavorite(id)
})

function addToCart() {
  const p = product.value
  if (!p) return
  cart.addItem({
    id: p.id,
    name: p.name,
    price: p.price,
    image: p.image, 
    quantity: 1
  })
}

function openProduct() {
  const p = product.value
  if (!p) return
  emit('open', p)
}

function toggleFavorite() {
  const p = product.value
  if (!p) return
  favoritesStore.toggleFavorite({
    ...p,
    image: p.image
  })
  emit('toggle-favorite', p)
}
</script>

<style scoped>
.product-card {
  border: 1px solid #eee;
  border-radius: 12px;
  padding: 16px;
  text-align: center;
  background: #fff;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  min-height: 280px; 
}
.product-card:hover {
  box-shadow: 0 6px 16px rgba(0,0,0,0.1);
  transform: translateY(-3px);
}

.favorite-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 22px;
  line-height: 1;
  padding: 0;
}
.favorite.active {
  color: red;
}

.product-image {
  width: 180px;
  height: 180px;
  object-fit: cover;
  margin-bottom: 12px;
  border-radius: 10px;
}

.product-name {
  font-size: 16px;
  font-weight: 600;
  margin: 8px 0 4px;
  color: #222;
  line-height: 1.3;
  max-height: 42px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-box-orient: vertical;
}

.product-price {
  font-size: 15px;
  font-weight: 700;
  color: #007bff;
  margin-bottom: 10px;
}

.actions {
  display: flex;
  gap: 8px;
  margin-top: auto;
}
.btn {
  padding: 7px 12px;
  border-radius: 6px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}
.btn-primary {
  background: #007bff;
  color: #fff;
  border: none;
}
.btn-primary:hover {
  background: #0056b3;
}
.btn-secondary {
  background: #f5f5f5;
  color: #333;
  border: none;
}
.btn-secondary:hover {
  background: #e0e0e0;
}
</style>
