<template>
  <div id="app">
    <Navbar v-if="userStore.isLoggedIn" class="app-navbar" />

    <main class="app-main">
      <router-view />
    </main>

    
  </div>
</template>

<script setup lang="ts">
import Navbar from '@/components/Navbar.vue'
import CartDrawer from '@/components/CartDrawer.vue'
import { useUserStore } from '@/stores/user'


const userStore = useUserStore()
</script>

<style>
.app-navbar {
  position: sticky;
  top: 0;
  z-index: 9999 !important;
}

.app-main {
  position: relative;
  z-index: 1; 
}
</style>
