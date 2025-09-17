<template>
  <div class="orders-container">
    <h1>Pesanan Saya</h1>

    <div v-if="orders.length === 0" class="empty-orders">
      Anda belum memiliki pesanan.
    </div>

    <div v-else class="orders-list">
      <div v-for="(order, index) in orders" :key="index" class="order-card">
        <!-- Header -->
        <div class="order-header">
          <div>
            <h2>Pesanan {{ index + 1 }}</h2>
            <p class="order-date">{{ order.date }}</p>
          </div>
          <span :class="statusClass(order.status)" class="status-badge">
            {{ order.status }}
          </span>
        </div>

        <!-- Items -->
        <div class="order-items">
          <div v-for="item in order.items" :key="item.id" class="order-item">
            <div class="item-left">
              <img :src="item.image || '/products/placeholder.jpg'" alt="product" />
              <div class="item-info">
                <p class="item-name">{{ item.name }}</p>
                <p class="item-price">
                  Harga: Rp {{ item.price.toLocaleString('id-ID') }}
                </p>
                <p class="item-qty">Jumlah: x{{ item.quantity }}</p>
              </div>
            </div>
            <p class="item-subtotal">
              Rp {{ (item.price * item.quantity).toLocaleString('id-ID') }}
            </p>
          </div>
        </div>

        <!-- Footer -->
        <div class="order-footer">
          <div class="order-summary">
            <div class="order-total">
              Total Belanja: Rp {{ order.total.toLocaleString('id-ID') }}
            </div>
            <div class="order-payment" v-if="order.paymentMethod">
              Metode Pembayaran: <strong>{{ order.paymentMethod }}</strong>
            </div>
          </div>
          <div class="order-actions">
            <button class="order-again-btn" @click="orderAgain(order)">
              Pesan Lagi
            </button>
            <button class="status-btn selesai" @click="updateOrderStatus(index, 'Selesai')">
              Selesai
            </button>
            <button class="status-btn batal" @click="updateOrderStatus(index, 'Dibatalkan')">
              Batalkan
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useOrderStore } from '@/stores/orders'
import { useCartStore } from '@/stores/cart'
import { useRouter } from 'vue-router'

const orderStore = useOrderStore()
const cart = useCartStore()
const router = useRouter()
const orders = computed(() => orderStore.orders)

function statusClass(status: string | undefined) {
  switch (status) {
    case 'Tertunda': return 'status-tertunda'
    case 'Selesai': return 'status-selesai'
    case 'Dibatalkan': return 'status-dibatalkan'
    default: return 'status-tertunda'
  }
}

function orderAgain(order: any) {
  order.items.forEach((item: any) => cart.addItem({ ...item }))
  router.push('/checkout')
}

function updateOrderStatus(index: number, status: 'Tertunda' | 'Selesai' | 'Dibatalkan') {
  orderStore.updateStatus(index, status)
}
</script>

<style scoped>
.orders-container {
  max-width: 1200px;
  margin: auto;
  padding: 30px 20px;
  font-family: 'Segoe UI', Arial, sans-serif;
}

h1 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 25px;
}

.empty-orders {
  text-align: center;
  background: #fff;
  padding: 40px;
  border: 1px dashed #ccc;
  border-radius: 12px;
  font-size: 16px;
  color: #666;
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.order-card {
  background: #fff;
  border: 1px solid #eee;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.06);
  overflow: hidden;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fafafa;
  padding: 18px 24px;
  border-bottom: 1px solid #eee;
}

.order-header h2 {
  font-weight: 600;
  font-size: 1.2rem;
  margin-bottom: 4px;
}

.order-date {
  font-size: 13px;
  color: #6b7280;
}

.status-badge {
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
}

.status-tertunda {
  background: #fff7e6;
  color: #b45309;
  border: 1px solid #fde68a;
}

.status-selesai {
  background: #ecfdf5;
  color: #047857;
  border: 1px solid #6ee7b7;
}

.status-dibatalkan {
  background: #fef2f2;
  color: #b91c1c;
  border: 1px solid #fecaca;
}

.order-items {
  border-bottom: 1px solid #f3f3f3;
}

.order-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-top: 1px solid #f9f9f9;
}

.item-left {
  display: flex;
  align-items: center;
  gap: 15px;
}

.item-left img {
  width: 70px;
  height: 70px;
  object-fit: cover;
  border-radius: 10px;
  border: 1px solid #ddd;
}

.item-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.item-name {
  font-weight: 600;
  font-size: 15px;
}

.item-price {
  font-size: 14px;
  color: #111827;
}

.item-qty {
  font-size: 13px;
  color: #6b7280;
}

.item-subtotal {
  font-weight: 700;
  font-size: 15px;
  color: #d32f2f;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  background: #fafafa;
  padding: 16px 24px;
}

.order-summary {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.order-total {
  font-weight: bold;
  font-size: 16px;
  color: #b91c1c;
}

.order-payment {
  font-size: 14px;
  color: #374151;
}

.order-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.order-again-btn,
.status-btn {
  border: none;
  padding: 10px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.2s ease;
}

.order-again-btn {
  background: #3b82f6;
  color: #fff;
}
.order-again-btn:hover {
  background: #2563eb;
}

.status-btn.selesai {
  background: #10b981;
  color: #fff;
}
.status-btn.selesai:hover {
  background: #059669;
}

.status-btn.batal {
  background: #ef4444;
  color: #fff;
}
.status-btn.batal:hover {
  background: #dc2626;
}
</style>
