<template>
  <div class="auth-container">
    <div class="auth-card">
      <h1 class="auth-title">Login</h1>

      <form @submit.prevent="handleLogin" class="auth-form">
        <input v-model="email" type="email" placeholder="Email" required />
        <input v-model="password" type="password" placeholder="Password" required />
        <button type="submit">Login</button>
      </form>

      <p class="auth-footer">
        Belum punya akun?<RouterLink to="/register">  Register</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '@/stores/user'
import { useRouter, RouterLink } from 'vue-router'

const email = ref('')
const password = ref('')
const userStore = useUserStore()
const router = useRouter()

const handleLogin = () => {
  const success = userStore.loginUser(email.value, password.value)
  if (success) {
    userStore.isLoggedIn = true
    router.push('/products') 
  } else {
    alert('Email atau password salah')
  }
}
</script>

<style scoped>
.auth-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #e3f2fd, #bbdefb);
}

.auth-card {
  background: #fff;
  border-radius: 2rem;
  box-shadow: 0 15px 30px rgba(0,0,0,0.1);
  padding: 3rem 2rem;
  max-width: 400px;
  width: 100%;
  text-align: center;
}

.auth-title {
  font-size: 2rem;
  font-weight: 700;
  color: #42a5f5;
  margin-bottom: 2rem;
}

.auth-form input {
  width: 100%;
  padding: 1rem;
  margin-bottom: 1.2rem;
  border-radius: 0.8rem;
  border: 1px solid #90caf9;
  transition: 0.3s;
  font-size: 1rem;
}

.auth-form input:focus {
  outline: none;
  border-color: #42a5f5;
  box-shadow: 0 0 8px rgba(66,165,245,0.4);
}

.auth-form button {
  width: 100%;
  padding: 1rem;
  background-color: #42a5f5;
  color: #fff;
  font-weight: 600;
  font-size: 1rem;
  border: none;
  border-radius: 0.8rem;
  cursor: pointer;
  transition: 0.3s;
}

.auth-form button:hover {
  background-color: #1e88e5;
  box-shadow: 0 5px 15px rgba(66,165,245,0.4);
}

.auth-footer {
  margin-top: 1.5rem;
  font-size: 0.9rem;
  color: #666;
}

.auth-footer a {
  color: #42a5f5;
  font-weight: 600;
  text-decoration: none;
} 

.auth-footer a:hover {
  text-decoration: underline;
}
</style>
