<template>
  <section class="products-section">
    <h1 class="section-title">Kategori</h1>

    <!-- Search Bar -->
    <div class="search-bar">
      <input 
        type="text" 
        v-model="searchQuery" 
        placeholder="Cari produk di sini..." 
        class="search-input"
      />
      <button class="search-btn" aria-label="Cari">
        <!-- Ikon SVG Search -->
        <svg xmlns="http://www.w3.org/2000/svg" 
             fill="none" 
             viewBox="0 0 24 24" 
             stroke="currentColor" 
             class="icon-search">
          <path stroke-linecap="round" 
                stroke-linejoin="round" 
                stroke-width="2" 
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z" />
        </svg>
      </button>
    </div>

    <Suspense>
      <template #default>
        <ProductGrid 
          :list="filteredProducts" 
          @add-to-cart="addToCart" 
          @open="openDetail" 
        />
      </template>
      <template #fallback>
        <p>Loading...</p>
      </template>
    </Suspense>

    <!-- Modal Detail -->
    <Modal :open="detailOpen" @close="detailOpen=false">
      <div v-if="selected" class="modal-content">
        <img :src="selected.imageUrl" alt="product" class="modal-image" />
        <h3 class="modal-name">{{ selected.name }}</h3>
        <p class="modal-price">Rp {{ selected.price.toLocaleString('id-ID') }}</p>
        <p class="modal-desc">{{ selected.description }}</p>
      </div>
    </Modal>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useProductsStore } from '@/stores/products'
import { useCartStore } from '@/stores/cart'
import ProductGrid from '@/components/ProductGrid.vue'
import Modal from '@/components/Modal.vue'

const productsStore = useProductsStore()
const cart = useCartStore()
const products = ref([])

const detailOpen = ref(false)
const selected = ref<any | null>(null)
const searchQuery = ref("")

onMounted(async () => {
  await productsStore.fetchProducts()
  products.value = productsStore.products
})

// Filter produk berdasarkan pencarian
const filteredProducts = computed(() => {
  if (!searchQuery.value) return products.value
  return products.value.filter((p: any) =>
    p.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

function addToCart(product: any) {
  cart.addItem({
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.imageUrl, 
    quantity: 1
  })
}

function openDetail(id: number) {
  selected.value = products.value.find(p => p.id === id)
  detailOpen.value = true
}
</script>

<style scoped>
.products-section {
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px;
}

.section-title {
  font-size: 26px;
  font-weight: 700;
  margin-bottom: 18px;
  color: #222;
}

.search-bar {
  display: flex;
  align-items: center;
  margin-bottom: 24px;
  border: 2px solid #007bff;
  border-radius: 40px;
  padding: 6px 12px;
  background: #fff;
  box-shadow: 0 3px 8px rgba(0,0,0,0.08);
  transition: border 0.2s, box-shadow 0.2s;
}
.search-bar:focus-within {
  border-color: #0056b3;
  box-shadow: 0 4px 10px rgba(0, 91, 187, 0.2);
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  padding: 12px 16px;
  font-size: 15px;
  border-radius: 40px;
  background: transparent;
}

.search-btn {
  background: #007bff;
  border: none;
  color: #fff;
  padding: 10px;
  border-radius: 50%;
  cursor: pointer;
  transition: background 0.2s, transform 0.15s;
  display: flex;
  align-items: center;
  justify-content: center;
}
.search-btn:hover {
  background: #0056b3;
  transform: scale(1.05);
}
.icon-search {
  width: 20px;
  height: 20px;
  stroke-width: 2.2;
}

/* Modal detail */
.modal-content {
  text-align: center;
  padding: 20px;
}
.modal-image {
  width: 250px;
  height: 250px;
  object-fit: cover;
  margin-bottom: 16px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}
.modal-name {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 8px;
}
.modal-price {
  font-size: 18px;
  font-weight: 600;
  color: #007bff;
  margin-bottom: 12px;
}
.modal-desc {
  font-size: 14px;
  color: #555;
  line-height: 1.6;
}
</style>
