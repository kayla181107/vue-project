import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './assets/style.css'   



const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.use(router)

// route guard: pastikan dipasang setelah pinia dipasang
import { useUserStore } from '@/stores/user'
router.beforeEach((to) => {
  const publicPages = ['/', '/products', '/login', '/register', '/about']
  const requiresAuth = ['/profile', '/orders']
  if (requiresAuth.includes(to.path)) {
    const user = useUserStore()
    if (!user.user) return { path: '/login' }
  }
  return true
})

app.mount('#app')
