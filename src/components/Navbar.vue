<template>
  <nav class="navbar">
    <div class="navbar-container">
      <!-- Logo ujung kiri -->
      <div class="left">
        <RouterLink to="/" class="logo-container">
          <img src="/logo.png" alt="Logo" class="logo" />
          <span class="logo-text">
            K-<span class="logo-highlight">Store</span>
          </span>
        </RouterLink>
      </div>

      <!-- Menu tengah -->
      <div class="center">
        <RouterLink to="/products">Products</RouterLink>
        <RouterLink to="/Orders">Orders</RouterLink>
        <RouterLink to="/Profile">Profile</RouterLink>
        <RouterLink to="/favorites">Favorites</RouterLink>
      </div>

      <!-- Aksi kanan -->
      <div class="right">
        <!-- Cart -->
        <RouterLink to="/cart" class="cart">
          <img src="/keranjang.png" alt="Cart" class="cart-icon" />
          <span v-if="cart.totalItems > 0" class="badge">
            {{ cart.totalItems }}
          </span>
        </RouterLink>

        <!-- Logout -->
        <button class="logout-btn" @click="logout">Logout</button>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { RouterLink, useRouter } from "vue-router";
import { useCartStore } from "@/stores/cart";
import { useUserStore } from "@/stores/user";

const cart = useCartStore();
const userStore = useUserStore();
const router = useRouter();

function logout() {
  userStore.logout();
  router.push("/login");
}
</script>

<style scoped>
.navbar {
  background: linear-gradient(90deg, #2563eb, #1e40af);
  color: white;
  position: sticky;
  top: 0;
  z-index: 9999;
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.15);
  width: 100%;
}

.navbar-container {
  display: grid;
  grid-template-columns: 1fr auto 1fr; 
  align-items: center;
  padding: 0.8rem 1.5rem;
  width: 100%;
}

.left {
  display: flex;
  justify-content: flex-start;
  align-items: center;
}

.logo-container {
  display: flex;
  align-items: center; 
  gap: 0.25rem;
  text-decoration: none;
}

.logo {
  height: 58px;
}

.logo-text {
  font-size: 2rem;
  font-weight: 800;
  color: #ffffff;
  margin-top: -2px;
}

.logo-highlight {
  color: #FFD700; 
}


.center {
  display: flex;
  justify-content: center;
  gap: 2rem;
}

.center :deep(a) {
  color: white;
  font-weight: 500;
  font-size: 1rem;
  text-decoration: none;
  transition: color 0.3s ease;
}

.center :deep(a:hover),
.center :deep(.router-link-active) {
  color: #FFD700;
}

.right {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 1rem;
}

.cart {
  position: relative;
  display: flex;
  align-items: center;
}

.cart-icon {
  width: 34px;
  height: 34px;
  filter: brightness(0) invert(1);
}

.badge {
  position: absolute;
  top: -6px;
  right: -8px;
  background: red;
  color: white;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logout-btn {
  background: #ef4444;
  color: white;
  border: none;
  padding: 6px 14px;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s ease;
}

.logout-btn:hover {
  background: #dc2626;
}
</style>
