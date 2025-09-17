import { defineStore } from 'pinia'

export interface CartItem {
  id: number | string
  name: string
  price: number
  quantity: number
  image: string
  isFree?: boolean
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[]
  }),
  getters: {
    totalPrice: (state) =>
      state.items.reduce((sum, i) => sum + ((i.isFree ?? false) ? 0 : i.price * i.quantity), 0),
    // Total semua item termasuk gratis
    totalItems: (state) =>
      state.items.reduce((sum, i) => sum + i.quantity, 0)
  },
  actions: {
    addItem(item: CartItem) {
      const isFree = item.isFree ?? false
      const exist = this.items.find(i => i.id === item.id && (i.isFree ?? false) === isFree)

      if (exist) {
        exist.quantity += item.quantity
      } else {
        this.items.push({ ...item, isFree })
      }
    },
    removeFromCart(id: number | string) {
      this.items = this.items.filter(i => i.id !== id)
    },
    increase(id: number | string) {
      const item = this.items.find(i => i.id === id)
      if (item) item.quantity++
    },
    decrease(id: number | string) {
      const item = this.items.find(i => i.id === id)
      if (item) {
        if (item.quantity > 1) item.quantity--
        else this.removeFromCart(id)
      }
    },
    clearCart() {
      this.items = []
    }
  }
})
