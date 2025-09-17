<template>
  <div>
    <!-- Filter Kategori -->
    <div class="category-list mb-8">
      <div
        v-for="cat in categories"
        :key="cat"
        class="category-item"
        :class="{ active: selectedCategory === cat }"
        @click="selectedCategory = cat"
      >
        <div class="icon-wrapper">
          <img 
            v-if="categoryIcons[cat]" 
            :src="categoryIcons[cat]" 
            alt="icon" 
            class="category-icon"
          />
        </div>
        <span class="category-text">{{ cat }}</span>
      </div>
    </div>

    <!-- Produk per kategori -->
    <div v-for="(items, category) in groupedProducts" :key="category" class="mb-10">
      <div v-if="selectedCategory === 'Semua' || selectedCategory === category">
        <!-- Judul kategori -->
        <h2 class="text-2xl font-bold mb-4">
          {{ category }}
        </h2>

        <div class="product-grid">
          <ProductCard
            v-for="p in items"
            :key="p.id"
            :product="p"
            @add-to-cart="handleAddToCart"
            @open="handleOpenDetail"
          />
        </div>
      </div>
    </div>

    <!-- Modal dengan transition -->
    <Transition name="modal-fade">
      <div v-if="selectedProduct" class="modal-overlay" @click.self="closeModal">
        <div class="modal-content">
          <button class="modal-close" @click="closeModal">✕</button>

          <img
            :src="selectedProduct.image || '/products/placeholder.jpg'"
            alt="product"
            class="modal-image"
          />
          <h2 class="modal-title">{{ selectedProduct.name }}</h2>
          <p class="modal-price">
            Rp {{ selectedProduct.price.toLocaleString('id-ID') }}
          </p>
          <p class="modal-description">{{ selectedProduct.description }}</p>

          <button class="btn btn-primary w-full" @click="handleAddToCart(selectedProduct)">
            Add to Cart
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import ProductCard from './ProductCard.vue'
import type { Product } from '@/types/Product'
import { useCartStore } from '@/stores/cart'

const props = defineProps<{ list: Product[], search?: string }>()
const cart = useCartStore()
const selectedProduct = ref<Product | null>(null)

// kategori icon gambar

const categoryIcons: Record<string, string> = {
  'Semua': '/icons/all1.jpg',       
  'Sepatu': '/icons/sepatu.jpg',
  'Tas': '/icons/tas.jpg',
  'Elektronik': '/icons/elektronik1.jpg',
  'Peralatan Rumah': '/icons/perlengkapanrumah.jpg',
  'Handphone & Aksesoris': '/icons/hp.jpg',
  'Laptop & Aksesoris': '/icons/laptop.jpg',
}


// kategori unik
const categories = computed(() => {
  const cats = props.list.map((p) => p.category)
  return ['Semua', ...Array.from(new Set(cats))]
})

const selectedCategory = ref('Semua')

const filteredProducts = computed(() => {
  let result = props.list
  if (selectedCategory.value !== 'Semua') {
    result = result.filter(p => p.category === selectedCategory.value)
  }
  if (props.search) {
    const q = props.search.toLowerCase()
    result = result.filter(p => p.name.toLowerCase().includes(q))
  }
  return result 
})

const groupedProducts = computed(() => {
  const groups: Record<string, Product[]> = {}
  filteredProducts.value.forEach((p) => {
    if (!groups[p.category]) groups[p.category] = []
    groups[p.category].push(p)
  })
  return groups
})

function handleAddToCart(product: Product | null) {
  if (!product) return
  cart.addItem({
    id: product.id,
    name: product.name,
    price: product.price,
    quantity: 1,
    image: product.image
  })
}

function handleOpenDetail(product: Product) {
  selectedProduct.value = product
}

function closeModal() {
  selectedProduct.value = null
}
</script>

<style scoped>
/* === Produk grid === */
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}

.category-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
  gap: 20px;
  justify-items: center;
}
.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s;
}
.category-item:hover {
  transform: translateY(-4px);
}
.category-item.active .icon-wrapper {
  box-shadow: 0 0 12px rgba(0, 123, 255, 0.7); /* glow biru */
}
.icon-wrapper {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: #f7f7f7;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 6px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}
.category-icon {
  width: 100%;
  height: 100%;
  object-fit: cover; 
  border-radius: 50%;
}
.category-text {
  font-size: 13px;
  font-weight: 500;
  color: #333;
}

/* === Modal === */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 50;
}
.modal-content {
  background: white;
  border-radius: 12px;
  padding: 20px;
  max-width: 400px;
  width: 90%;
  max-height: 90vh;       
  overflow-y: auto;       
  position: relative;
  text-align: center;
}
.modal-close {
  position: absolute;
  top: 10px;
  right: 10px;
  border: none;
  background: transparent;
  font-size: 18px;
  cursor: pointer;
  z-index: 10;           
}
.modal-image {
  width: 200px;
  height: 200px;
  object-fit: cover;
  margin: 0 auto 16px;
  border-radius: 8px;
}
.modal-title {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 6px;
}
.modal-price {
  font-size: 16px;
  font-weight: 600;
  color: #007bff;
  margin-bottom: 10px;
}
.modal-description {
  font-size: 14px;
  color: #555;
  margin-bottom: 16px;
  line-height: 1.5;
}
.w-full { width: 100%; }
.btn {
  padding: 10px 14px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: 0.2s;
}
.btn-primary {
  background: #007bff;
  color: #fff;
  border: none;
}
.btn-primary:hover {
  background: #0056b3;
}
.modal-fade-enter-active, .modal-fade-leave-active {
  transition: opacity 0.3s;
}
.modal-fade-enter-from, .modal-fade-leave-to {
  opacity: 0;
}
.modal-fade-enter-to, .modal-fade-leave-from {
  opacity: 1;
}
</style>
