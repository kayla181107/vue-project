<template>
  <div class="profile-container">
    <!-- Info User -->
    <div v-if="user" class="profile-header">
      <div class="avatar-box">
        <img
          :src="user.photo || '/default-avatar.png'"
          alt="Foto Profil"
          class="avatar"
        />
        <label class="change-photo">
          Ganti Foto
          <input type="file" accept="image/*" hidden @change="updatePhoto" />
        </label>
      </div>

      <div class="user-info">
        <p class="user-name">{{ user.name }}</p>
        <p class="user-email">{{ user.email }}</p>

        <div class="info-row">
          <span class="label">No HP:</span>
          <span>{{ user.phone || '-' }}</span>
        </div>

        <div class="info-row">
          <span class="label">Alamat:</span>
          <span>
            <!-- ambil alamat pertama kalau ada -->
            {{ (user.addresses && user.addresses.length > 0) ? user.addresses[0] : 'Belum ada alamat' }}
          </span>
        </div>

        <RouterLink to="/edit-profile" class="btn-edit">
          Edit Profil
        </RouterLink>
      </div>
    </div>

    <div v-else class="warning-box">
      Belum login.
      <RouterLink to="/login" class="link">Login di sini →</RouterLink>
    </div>

    <!-- Menu -->
    <div v-if="user" class="card">
      <h2 class="card-title">Menu</h2>
      <div class="quick-menu">
        <RouterLink to="/Orders" class="quick-item">
          <span class="icon">📦</span>
          <span>Pesanan Saya</span>
        </RouterLink>

        <RouterLink to="/vouchers" class="quick-item">
          <span class="icon">🎟️</span>
          <span>Voucher</span>
        </RouterLink>

        <RouterLink to="/favorites" class="quick-item">
          <span class="icon">❤️</span>
          <span>Favorit Saya</span>
        </RouterLink>

        <RouterLink to="/settings" class="quick-item">
          <span class="icon">⚙️</span>
          <span>Pengaturan</span>
        </RouterLink>

        <button class="quick-item" @click="logout">
          <span class="icon">🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </div>

    <!-- Ringkasan Pesanan -->
    <div class="card" v-if="user">
      <h2 class="card-title">Pesanan Terbaru</h2>

      <div v-if="orders.length === 0" class="empty-state">
        Belum ada pesanan.
        <RouterLink to="/Orders" class="link">Mulai belanja →</RouterLink>
      </div>

      <ul v-else class="order-list">
        <li
          v-for="(order, index) in recentOrders"
          :key="index"
          class="order-item"
        >
          <div class="order-header">
            <span class="order-id">Order {{ index + 1 }}</span>
            <span class="order-date">{{ order.date }}</span>
          </div>
          <div class="order-total">
            Rp {{ order.total.toLocaleString('id-ID') }}
          </div>
        </li>
      </ul>

      <div v-if="orders.length > 3" class="view-all">
        <RouterLink to="/orders" class="link">Lihat semua pesanan →</RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useOrderStore } from '@/stores/orders'
import { useUserStore } from '@/stores/user'
import { useFavoritesStore } from '@/stores/favorites'

const router = useRouter()
const userStore = useUserStore()
const user = computed(() => userStore.currentUser)

const orderStore = useOrderStore()
const orders = computed(() => orderStore.orders)
const recentOrders = computed(() => orders.value.slice(-3).reverse())

const favoritesStore = useFavoritesStore()
const favorites = computed(() => favoritesStore.items)

function logout() {
  userStore.logout()
  router.push('/login')
}

function updatePhoto(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = () => {
      userStore.updateProfile({ photo: reader.result as string })
    }
    reader.readAsDataURL(file)
  }
}
</script>


<style scoped>
.profile-container {
  width: 100%;
  font-family: 'Inter', sans-serif;
  background: #f8fafc;
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 24px;
  background: linear-gradient(135deg, #3182ce 0%, #63b3ed 100%);
  padding: 40px 60px;
  border-radius: 30px;
  margin: 20px;
  color: white;
  box-shadow: 0 4px 12px rgba(49, 130, 206, 0.25);
}

.avatar-box {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.avatar {
  width: 110px;
  height: 110px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
}
.change-photo {
  font-size: 0.8rem;
  color: #e6f0ff;
  margin-top: 6px;
  cursor: pointer;
}
.change-photo:hover {
  text-decoration: underline;
}

.user-info {
  flex: 1;
}
.user-name {
  font-size: 1.6rem;
  font-weight: 700;
  color: #fff;
}
.user-email {
  font-size: 1rem;
  color: #e2e8f0;
  margin-bottom: 10px;
}
.info-row {
  display: flex;
  gap: 8px;
  font-size: 0.95rem;
  color: #edf2f7;
  margin-top: 4px;
}
.label {
  font-weight: 600;
  color: #fff;
}

.btn-edit {
  display: inline-block;
  margin-top: 16px;
  padding: 10px 18px;
  background: #fff;
  color: #3182ce;
  font-size: 0.95rem;
  font-weight: 600;
  border-radius: 10px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.15);
  transition: all 0.2s ease;
}
.btn-edit:hover {
  background: #f6e05e;
  transform: translateY(-2px);
}

.card {
  background: #fff;
  border-radius: 14px;
  padding: 20px;
  margin: 0 20px 20px 20px;
  box-shadow: 0 3px 10px rgba(0,0,0,0.06);
}
.card-title {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 16px;
  color: #2d3748;
}

.quick-menu {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 16px;
  margin-top: 12px;
}
.quick-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  background: #f9fafb;
  border-radius: 12px;
  text-align: center;
  font-size: 0.9rem;
  color: #2d3748;
  transition: all 0.25s ease;
  box-shadow: 0 2px 5px rgba(0,0,0,0.04);
}
.quick-item:hover {
  background: #edf2f7;
  transform: translateY(-3px);
  box-shadow: 0 4px 10px rgba(0,0,0,0.08);
}
.quick-item span {
  margin-top: 6px;
  font-size: 0.85rem;
  font-weight: 500;
}
.icon {
  font-size: 1.4rem;
}

.warning-box {
  padding: 16px;
  border: 1px solid #f56565;
  border-radius: 8px;
  background: #fff5f5;
  color: #e53e3e;
  margin: 20px;
  text-align: center;
}

.link {
  color: #3182ce;
  font-weight: 500;
}
.link:hover {
  text-decoration: underline;
}

.empty-state {
  color: #718096;
  padding: 12px 0;
  text-align: center;
}

.order-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 12px;
}
.order-item {
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 14px 18px;
  background: #fdfdfd;
  transition: all 0.2s ease;
}
.order-item:hover {
  background: #f7fafc;
  transform: translateY(-2px);
}
.order-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
}
.order-id {
  font-weight: 600;
  color: #2d3748;
}
.order-date {
  font-size: 0.85rem;
  color: #718096;
}
.order-total {
  text-align: right;
  font-weight: 700;
  color: #2b6cb0;
}
.view-all {
  margin-top: 14px;
  text-align: right;
}

/* Favorit */
.favorites-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 16px;
  margin-top: 12px;
}
.fav-card {
  background: #fff;
  border-radius: 10px;
  padding: 12px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  transition: all 0.2s;
}
.fav-card img {
  width: 100%;
  height: 140px;
  object-fit: cover;
  border-radius: 8px;
}
.fav-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.12);
}
</style>
