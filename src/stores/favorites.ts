import { defineStore } from 'pinia'
import type { Product } from '@/types/Product'

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({
    items: [] as Product[],
  }),
  actions: {
    // Ambil data favorit dari localStorage
    loadFromStorage() {
      const data = localStorage.getItem('favorites')
      if (data) {
        this.items = JSON.parse(data)
      }
    },

    // Simpan data favorit ke localStorage
    saveToStorage() {
      localStorage.setItem('favorites', JSON.stringify(this.items))
    },

    toggleFavorite(product: Product) {
      const index = this.items.findIndex(
        (p) => String(p.id) === String(product.id)
      )
      if (index === -1) {
        this.items.push(product)
      } else {
        this.items.splice(index, 1)
      }
      this.saveToStorage()
    },

    isFavorite(productId: number | string) {
      return this.items.some((p) => String(p.id) === String(productId))
    },

    removeItem(productId: number | string) {
      this.items = this.items.filter(
        (p) => String(p.id) !== String(productId)
      )
      this.saveToStorage()
    },
  },
})
