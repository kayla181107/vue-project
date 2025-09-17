<template>
  <div class="favorites-container">
    <h1 class="page-title">Produk Favorit Saya</h1>

    <div v-if="favorites.length === 0" class="empty-state">
      Belum ada produk favorit.
      <RouterLink to="/products" class="link">Mulai belanja →</RouterLink>
    </div>

    <div v-else class="favorites-grid">
      <div v-for="item in favorites" :key="item.id" class="fav-card">
        <img :src="item.image" :alt="item.name" />
        <p class="fav-name">{{ item.name }}</p>
        <p class="fav-price">Rp {{ item.price.toLocaleString('id-ID') }}</p>
        <div class="actions">
          <button class="btn-remove" @click="removeFavorite(item.id)">Hapus</button>
          <button
            class="btn-toggle"
            @click="toggleFavorite(item)"
          >
            ❤️
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useFavoritesStore } from '@/stores/favorites'
import type { Product } from '@/types/Product'

const favoritesStore = useFavoritesStore()

const favorites = computed<Product[]>(() => favoritesStore.items)

function removeFavorite(id: number | string) {
  favoritesStore.removeItem(id)
}

function toggleFavorite(product: Product) {
  favoritesStore.toggleFavorite(product)
}
</script>

<style scoped>
.favorites-container {
  padding: 20px;
  max-width: 1200px;
  margin: auto;
  font-family: 'Inter', sans-serif;
}

.page-title {
  font-size: 1.6rem;
  font-weight: 700;
  margin-bottom: 16px;
}

.favorites-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 16px;
}

.fav-card {
  background: #fff;
  border-radius: 10px;
  padding: 12px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  transition: all 0.2s;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.fav-card img {
  width: 100%;
  height: 160px;
  object-fit: cover;
  border-radius: 8px;
}

.fav-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.12);
}

.fav-name {
  font-weight: 600;
  margin: 8px 0 4px;
  font-size: 14px;
  color: #2d3748;
}

.fav-price {
  font-weight: 700;
  color: #007bff;
  font-size: 14px;
  margin-bottom: 8px;
}

.actions {
  display: flex;
  gap: 8px;
  justify-content: center;
}

.btn-remove,
.btn-toggle {
  padding: 6px 12px;
  font-size: 13px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-remove {
  background: #f56565;
  color: #fff;
}

.btn-remove:hover {
  background: #c53030;
}

.btn-toggle {
  background: #fbd38d;
}

.btn-toggle:hover {
  background: #f6ad55;
}

.empty-state {
  color: #718096;
  padding: 20px;
  text-align: center;
}
.link {
  color: #3182ce;
  font-weight: 500;
}
.link:hover {
  text-decoration: underline;
}
</style>
