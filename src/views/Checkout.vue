<template>
  <div class="checkout-container">
    <h1 class="checkout-title">Daftar Pesanan</h1>

    <!-- Daftar Produk -->
    <div class="checkout-products">
      <div
        v-for="item in cart.items"
        :key="item.id + (item.isFree ? '-free' : '')"
        class="checkout-item"
      >
        <img
          :src="item.image || '/products/placeholder.jpg'"
          alt="produk"
          class="item-image"
        />
        <div class="item-info">
          <p class="item-name">
            {{ item.name }}
            <span v-if="item.isFree" class="free-badge">Gratis</span>
          </p>
          <p class="item-price-satuan" v-if="!item.isFree">
            Rp {{ item.price.toLocaleString('id-ID') }}
          </p>
          <p class="item-qty">x{{ item.quantity }}</p>
        </div>
        <p class="item-subtotal">
          Rp {{ subtotal(item).toLocaleString('id-ID') }}
        </p>
      </div>
    </div>

    <!-- Ringkasan + Metode Pembayaran -->
    <div class="checkout-summary">
      <h2>Ringkasan</h2>
      <div class="summary-row">
        <span>Total Produk</span>
        <span>{{ totalQuantity }} item</span>
      </div>

      <!-- Input Voucher -->
      <div class="voucher-section">
        <input
          v-model="voucherCode"
          type="text"
          placeholder="Masukkan kode voucher"
          class="voucher-input"
        />
        <button @click="applyVoucher" class="voucher-btn">
          Gunakan
        </button>
      </div>
      <p v-if="voucherMessage" class="voucher-message">{{ voucherMessage }}</p>

      <hr />

      <div v-if="discount > 0" class="summary-row">
        <span>Potongan</span>
        <span>- Rp {{ discount.toLocaleString('id-ID') }}</span>
      </div>

      <div class="summary-row">
        <span>Ongkir</span>
        <span>Rp {{ shipping.toLocaleString('id-ID') }}</span>
      </div>

      <div class="summary-total">
        <span>Total Bayar</span>
        <span class="total-price">
          Rp {{ finalTotal.toLocaleString('id-ID') }}
        </span>
      </div>

      <!-- Metode Pembayaran -->
      <div class="payment-method">
        <h3>Pilih Metode Pembayaran</h3>
        <div
          v-for="method in paymentMethods"
          :key="method"
          class="payment-option"
          :class="{ selected: method === selectedPayment }"
          @click="selectedPayment = method"
        >
          <input
            type="radio"
            :id="method"
            :value="method"
            v-model="selectedPayment"
          />
          <label :for="method">{{ method }}</label>
        </div>

        <!-- Detail metode -->
        <div v-if="selectedPayment" class="payment-detail">
          <!-- Transfer Bank -->
          <div v-if="selectedPayment === 'Transfer Bank'">
            <label>Pilih Bank:</label>
            <select v-model="bank" class="bank-select">
              <option v-for="b in banks" :key="b" :value="b">{{ b }}</option>
            </select>
            <label>No. Rekening:</label>
            <input
              v-model="accountNumber"
              type="text"
              class="account-input"
              placeholder="Masukkan no. rekening"
            />
          </div>

          <!-- E-Wallet -->
          <div v-else-if="selectedPayment === 'E-Wallet'">
            <label>ID E-Wallet:</label>
            <input
              v-model="eWalletId"
              type="text"
              class="account-input"
              placeholder="Masukkan ID E-Wallet"
            />
          </div>

          <!-- COD -->
          <div v-else-if="selectedPayment === 'COD'">
            <p>Bayar di tempat saat barang diterima</p>
          </div>
        </div>
      </div>

      <!-- Tombol Pesan -->
      <button
        @click="submitOrder"
        class="order-btn"
        :disabled="!isPaymentValid"
      >
        Buat Pesanan
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useOrderStore } from '@/stores/orders'
import type { CartItem as StoreCartItem } from '@/stores/cart'

const cart = useCartStore()
const orderStore = useOrderStore()
const router = useRouter()
const route = useRoute()

cart.items.forEach(item => { if (item.isFree === undefined) item.isFree = false })

const totalQuantity = computed(() =>
  cart.items.reduce((sum, item) => sum + item.quantity, 0)
)
const subtotal = (item: StoreCartItem) =>
  (item.isFree ?? false) ? 0 : item.price * item.quantity

const voucherCode = ref('')
const discount = ref(0)
const voucherMessage = ref('')
const shipping = ref(20000)

// Metode pembayaran
const paymentMethods = ['Transfer Bank', 'COD', 'E-Wallet']
const selectedPayment = ref('')
const banks = ['BCA', 'BNI', 'BRI', 'Mandiri']
const bank = ref(banks[0])
const accountNumber = ref('')
const eWalletId = ref('')

// Validasi metode pembayaran
const isPaymentValid = computed(() => {
  if (selectedPayment.value === 'Transfer Bank') {
    return bank.value && accountNumber.value.trim() !== ''
  }
  if (selectedPayment.value === 'E-Wallet') {
    return eWalletId.value.trim() !== ''
  }
  if (selectedPayment.value === 'COD') {
    return true
  }
  return false
})

const cartSubtotal = computed(() =>
  cart.items.reduce((sum, item) => sum + subtotal(item), 0)
)

const finalTotal = computed(() =>
  Math.max(cartSubtotal.value - discount.value + shipping.value, 0)
)

function applyVoucher() {
  const code = voucherCode.value.toUpperCase()
  discount.value = 0
  voucherMessage.value = ''

  if (code === 'DISKON10') {
    // diskon 10%
    discount.value = Math.floor(cartSubtotal.value * 0.1)
    voucherMessage.value = 'Diskon 10% berhasil digunakan'
  } else if (code === 'DISKON50K') {
    if (cartSubtotal.value >= 200000) {
      discount.value = 50000
      voucherMessage.value = 'Diskon Rp50.000 berhasil digunakan'
    } else {
      voucherMessage.value = 'Minimal belanja Rp200.000 untuk menggunakan voucher ini'
    }
  } else if (code === 'FREEONGKIR') {
    discount.value = 0
    shipping.value = 0
    voucherMessage.value = 'Gratis ongkir berhasil digunakan'
  } else if (code === 'BUY1GET1') {
    // Beli 1 gratis 1  
    const firstItem = cart.items.find(i => !i.isFree)
    if (firstItem) {
      cart.items.push({
        ...firstItem,
        id: firstItem.id + '-free',
        isFree: true,
        quantity: 1,
        price: 0
      })
      voucherMessage.value = 'Promo Buy 1 Get 1 berhasil digunakan'
    } else {
      voucherMessage.value = 'Keranjang kosong untuk promo ini'
    }
  } else {
    voucherMessage.value = 'Kode voucher tidak valid'
  }
}

onMounted(() => {
  if (route.query.voucher) {
    voucherCode.value = route.query.voucher as string
    applyVoucher()
  }
})

function submitOrder() {
  if (cart.items.length === 0) return
  if (!isPaymentValid.value) {
    alert('Lengkapi detail pembayaran terlebih dahulu')
    return
  }

  let paymentDetail = ''
  if (selectedPayment.value === 'Transfer Bank') {
    paymentDetail = `Transfer Bank (${bank.value}) - Rekening: ${accountNumber.value}`
  } else if (selectedPayment.value === 'E-Wallet') {
    paymentDetail = `E-Wallet - ID: ${eWalletId.value}`
  } else if (selectedPayment.value === 'COD') {
    paymentDetail = 'COD (Bayar di tempat)'
  }

  orderStore.addOrder({
    date: new Date().toLocaleString('id-ID'),
    items: [...cart.items],
    total: finalTotal.value,
    paymentMethod: paymentDetail,
    status: 'Tertunda'
  })

  cart.clearCart()
  router.push('/orders')
}
</script>


<style scoped>
.checkout-container {
  width: 100%;
  max-width: 1200px; 
  margin: auto;
  padding: 20px;
}

.checkout-title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 20px;
}

.checkout-products {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.05);
}

.checkout-item {
  display: flex;
  align-items: center;
  border-bottom: 1px solid #eee;
  padding: 12px 0;
}
.checkout-item:last-child {
  border-bottom: none;
}

.item-image {
  width: 70px;
  height: 70px;
  object-fit: cover;
  margin-right: 15px;
  border-radius: 8px;
}

.item-info {
  flex: 1;
}
.item-name {
  font-weight: 600;
}
.item-price-satuan {
  font-size: 14px;
  color: #666;
}
.item-qty {
  font-size: 13px;
  color: #888;
}
.item-subtotal {
  font-weight: bold;
}
.free-badge {
  background: #16a34a;
  color: white;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 6px;
  margin-left: 6px;
}

.checkout-summary {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.05);
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin: 8px 0;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  margin-top: 12px;
  font-weight: bold;
  font-size: 18px;
}

.total-price {
  color: #2563eb;
}

.voucher-section {
  display: flex;
  gap: 10px;
  margin: 12px 0;
}
.voucher-input {
  flex: 1;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 8px;
}
.voucher-btn {
  background: #2563eb;
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
}
.voucher-message {
  font-size: 13px;
  margin-top: 6px;
  color: #2563eb;
}

.payment-method {
  margin-top: 20px;
}

.payment-option {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 10px;
  margin-bottom: 10px;
  cursor: pointer;
  transition: 0.2s;
  background: #fff;
}
.payment-option.selected {
  border-color: #2563eb;
  background: #f0f6ff;
}
.payment-option input {
  accent-color: #2563eb;
}

.payment-detail {
  margin-top: 12px;
}
.bank-select,
.account-input {
  width: 100%;
  padding: 8px;
  margin: 6px 0 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.order-btn {
  width: 100%;
  margin-top: 20px;
  background: #2563eb;
  color: white;
  padding: 14px;
  font-size: 16px;
  font-weight: bold;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.2s;
}
.order-btn:hover:not(:disabled) {
  background: #1e40af;
}
.order-btn:disabled {
  background: #9ca3af;
  cursor: not-allowed;
  transform: none;
}
</style>
