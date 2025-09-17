<template>
  <div class="page-container">
    <h1 class="page-title">Voucher Saya</h1>

    <div v-if="vouchers.length === 0" class="empty-state">
      Belum ada voucher aktif.
    </div>

    <div v-else class="voucher-list">
      <div v-for="(voucher, i) in vouchers" :key="i" class="voucher-card">
        <div class="voucher-header">
          <h3 class="voucher-code">{{ voucher.code }}</h3>
          <span class="voucher-badge">{{ voucher.type }}</span>
        </div>
        <p class="voucher-desc">{{ voucher.desc }}</p>
        <p class="voucher-expired">Berlaku sampai: {{ voucher.expired }}</p>
        <router-link
          :to="`/checkout?voucher=${voucher.code}`"
          class="voucher-btn"
        >
          Pakai Sekarang
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const vouchers = ref([
  { code: 'DISKON10', desc: 'Diskon 10% untuk semua produk', expired: '2025-12-31', type: 'Persen' },
  { code: 'DISKON50K', desc: 'Diskon Rp50.000 min. belanja 200K', expired: '2025-11-30', type: 'Nominal' },
  { code: 'FREEONGKIR', desc: 'Gratis ongkir untuk semua pesanan', expired: '2025-10-31', type: 'Gratis Ongkir' },
  { code: 'BUY1GET1', desc: 'Beli 1 gratis 1 produk pilihan', expired: '2025-09-30', type: 'Promo' }
])
</script>

<style scoped>
.page-container {
  padding: 20px;
  font-family: 'Inter', sans-serif;
  background-color: #f5f5f5;
  min-height: 100vh;
}
.page-title {
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 25px;
  color: #1e293b;
}
.empty-state {
  text-align: center;
  color: #94a3b8;
  font-size: 1rem;
  padding: 40px 0;
}
.voucher-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
}
.voucher-card {
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  color: white;
  padding: 20px;
  border-radius: 16px;
  box-shadow: 0 6px 15px rgba(0,0,0,0.12);
  transition: transform 0.2s, box-shadow 0.2s;
}
.voucher-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.2);
}
.voucher-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.voucher-code {
  font-size: 1.3rem;
  font-weight: 700;
}
.voucher-badge {
  background: rgba(255,255,255,0.3);
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}
.voucher-desc {
  font-size: 0.95rem;
  margin-bottom: 10px;
}
.voucher-expired {
  font-size: 0.8rem;
  color: rgba(255,255,255,0.8);
  margin-bottom: 12px;
}
.voucher-btn {
  display: inline-block;
  background: #fcd34d;
  color: #1e293b;
  font-weight: bold;
  padding: 10px 16px;
  border-radius: 10px;
  text-decoration: none;
  transition: background 0.2s, transform 0.2s;
}
.voucher-btn:hover {
  background: #fbbf24;
  transform: translateY(-2px);
}
</style>
