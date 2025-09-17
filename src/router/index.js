import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'

const Products = () => import('@/views/Products.vue')
const ProductDetail = () => import('@/views/ProductDetail.vue')
const Cart = () => import('@/views/Cart.vue')
const Checkout = () => import('@/views/Checkout.vue')
const Orders = () => import('@/views/Orders.vue')
const Profile = () => import('@/views/Profile.vue')
const EditProfile = () => import('@/views/EditProfile.vue')
const Vouchers = () => import('@/views/Vouchers.vue')     
const Settings = () => import('@/views/Settings.vue')     
const Login = () => import('@/views/Login.vue')
const Register = () => import('@/views/Register.vue')
const Favorites = () => import('@/views/Favorites.vue')  

const routes = [
  { path: '/', redirect: '/products' },
  { path: '/products', component: Products, meta: { requiresAuth: true } },
  { path: '/products/:id', component: ProductDetail, props: true, meta: { requiresAuth: true } },
  { path: '/cart', component: Cart, meta: { requiresAuth: true } },
  { path: '/checkout', component: Checkout, meta: { requiresAuth: true } },
  { path: '/orders', component: Orders, meta: { requiresAuth: true } },
  { path: '/profile', component: Profile, meta: { requiresAuth: true } },
  { path: '/edit-profile', component: EditProfile, meta: { requiresAuth: true } },
  { path: '/vouchers', component: Vouchers, meta: { requiresAuth: true } },  
  { path: '/settings', component: Settings, meta: { requiresAuth: true } },
  { path: '/favorites', component: Favorites, meta: { requiresAuth: true } },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const userStore = useUserStore()

  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    next('/login') 
  } else if ((to.path === '/login' || to.path === '/register') && userStore.isLoggedIn) {
    next('/products') 
  } else {
    next()
  }
})

export default router
