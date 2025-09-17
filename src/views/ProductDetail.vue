<template>
  <section class="product-detail">
    <h1 class="detail-title">Detail Produk</h1>

    <div v-if="product" class="detail-card">
      <!-- Gambar -->
      <img 
        :src="product.imageUrl || '/products/placeholder.jpg'" 
        alt="Product Image" 
        class="detail-image" 
      />

      <!-- Info Produk -->
      <div class="detail-info">
        <h2 class="detail-name">{{ product.name }}</h2>
        <p class="detail-price">Rp {{ product.price.toLocaleString('id-ID') }}</p>
        <p class="detail-desc">{{ product.description }}</p>

        <button 
          @click="addToCart(product)" 
          class="add-cart-btn"
        >
          🛒 Tambah ke Keranjang
        </button>
      </div>
    </div>

    <div v-else class="not-found">Produk tidak ditemukan.</div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue"
import { useRoute } from "vue-router"
import { useProductsStore } from "@/stores/products"
import { useCartStore } from "@/stores/cart"

const route = useRoute()
const productsStore = useProductsStore()
const cart = useCartStore()

const product = ref<any | null>(null)

onMounted(async () => {
  await productsStore.fetchProducts()
  const id = Number(route.params.id)
  product.value = productsStore.getById(id)
})

function addToCart(p: any) {
  cart.addItem({
    id: p.id,
    name: p.name,
    price: p.price,
    image: p.imageUrl || "/products/placeholder.jpg",
    quantity: 1
  })
}
</script>

<style scoped>
.product-detail {
  max-width: 1000px;
  margin: 0 auto;
  padding: 24px;
}

.detail-title {
  font-size: 26px;
  font-weight: bold;
  margin-bottom: 20px;
}

.detail-card {
  display: flex;
  gap: 24px;
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 3px 10px rgba(0,0,0,0.08);
}

.detail-image {
  width: 300px;
  height: 300px;
  object-fit: cover;
  border-radius: 12px;
  flex-shrink: 0;
}

.detail-info {
  flex: 1;
}

.detail-name {
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 12px;
}

.detail-price {
  font-size: 20px;
  font-weight: 600;
  color: #007bff;
  margin-bottom: 16px;
}

.detail-desc {
  font-size: 15px;
  line-height: 1.6;
  color: #555;
  margin-bottom: 20px;
}

.add-cart-btn {
  background: #007bff;
  color: #fff;
  font-size: 16px;
  padding: 12px 20px;
  border: none;
  border-radius: 30px;
  cursor: pointer;
  transition: background 0.2s;
}

.add-cart-btn:hover {
  background: #0056b3;
}

.not-found {
  color: #777;
  font-size: 16px;
  margin-top: 20px;
}
</style>
