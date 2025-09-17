import { defineStore } from 'pinia'
import type { CartItem } from './cart'

// Interface Order
export interface Order {
  date: string
  items: CartItem[] 
  total: number
  status: 'Tertunda' | 'Selesai' | 'Dibatalkan'
  paymentMethod: string   
}

export const useOrderStore = defineStore('orders', {
  state: () => ({
    orders: [] as Order[]
  }),
  actions: {
    addOrder(order: Partial<Order>) {
      // Pastikan semua properti ada
      this.orders.push({
        date: order.date || new Date().toLocaleString('id-ID'),
        items: order.items || [],
        total: order.total || 0,
        status: order.status || 'Tertunda',
        paymentMethod: order.paymentMethod || 'Tidak diketahui'  
      })
    },
    updateStatus(index: number, status: 'Tertunda' | 'Selesai' | 'Dibatalkan') {
      if (this.orders[index]) {
        this.orders[index].status = status
      }
    }
  }
})
