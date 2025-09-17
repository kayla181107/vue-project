<template>
  <div class="cart-container">
    <h2 class="cart-title"> Keranjang Saya </h2>

    <div v-if="cart.items.length === 0" class="empty-cart">
      Keranjang Anda kosong.
    </div> 

    <div v-else>
      <!-- Daftar Item -->
      <div v-for="item in cart.items" :key="item.id" class="cart-item">
        <div class="item-left">
          <img :src="item.image || '/products/placeholder.jpg'" alt="Product" class="product-img" />
          <div class="item-info">
            <h3>{{ item.name }}</h3>
            <p class="price">Rp {{ item.price.toLocaleString('id-ID') }}</p>
            <p class="subtotal">Subtotal: Rp {{ (item.price * item.quantity).toLocaleString('id-ID') }}</p>

            <div class="quantity-controls">
              <button class="qty-btn" @click="decrease(item.id)">−</button>
              <span class="qty">{{ item.quantity }}</span>
              <button class="qty-btn" @click="increase(item.id)">+</button>
            </div>
          </div>
        </div>

        <button class="delete-btn" @click="cart.removeFromCart(item.id)">Hapus</button>
      </div>

      <!-- Footer -->
      <div class="cart-footer">
        <div class="total">Total: Rp {{ cart.totalPrice.toLocaleString('id-ID') }}</div>
        <router-link to="/checkout">
          <button class="checkout-btn">Checkout</button>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()
const decrease = (id: number | string) => cart.decrease(id)
const increase = (id: number | string) => cart.increase(id)
</script>

<style scoped>
.cart-container {
  max-width: 1100px;
  margin: 40px auto;
  padding: 20px 30px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
}

.cart-title {
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 25px;
  color: #2d3748;
  border-bottom: 2px solid #e2e8f0;
  padding-bottom: 10px;
}

.empty-cart {
  text-align: center;
  font-size: 1.1rem;
  padding: 60px;
  color: #666;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px;
  border-bottom: 1px solid #eee;
}

.item-left {
  display: flex;
  align-items: center;
  gap: 18px;
}

.product-img {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 12px;
}

.item-info h3 {
  font-size: 1.1rem;
  margin: 0;
  color: #222;
}

.price {
  font-weight: 600;
  color: #1a73e8;
  margin: 4px 0;
}

.subtotal {
  font-size: 0.9rem;
  color: #555;
}

.quantity-controls {
  display: flex;
  align-items: center;
  margin-top: 8px;
}

.qty-btn {
  background: #f0f0f0;
  border: none;
  padding: 6px 14px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: bold;
  transition: background 0.2s;
}

.qty-btn:hover {
  background: #ddd;
}

.qty {
  margin: 0 12px;
  font-weight: 600;
  font-size: 1rem;
}

.delete-btn {
  background: #ff4d4f;
  border: none;
  color: #fff;
  padding: 10px 18px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 500;
  transition: background 0.2s;
}

.delete-btn:hover {
  background: #d9363e;
}

.cart-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 25px;
  padding-top: 20px;
  border-top: 2px solid #e2e8f0;
}

.total {
  font-size: 1.3rem;
  font-weight: 700;
  color: #2d3748;
}

.checkout-btn {
  background: #1a73e8;
  color: #fff;
  padding: 14px 28px;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;
}

.checkout-btn:hover {
  background: #0d5fcc;
  transform: scale(1.03);
}
</style>
