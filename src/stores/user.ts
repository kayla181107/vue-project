import { defineStore } from 'pinia'

interface Payments {
  banks: string[]
  ewallets: string[]
}

interface User {
  name: string
  email: string
  password: string
  phone?: string
  addresses?: string[]    
  payments?: Payments      
  photo?: string
}

interface State {
  users: User[]
  isLoggedIn: boolean
  currentUser: User | null
}

export const useUserStore = defineStore('user', {
  state: (): State => ({
    users: [],
    isLoggedIn: false,
    currentUser: null
  }),
  actions: {
    loadUsers() {
      const saved = localStorage.getItem('users')
      if (saved) this.users = JSON.parse(saved)
    },
    saveUsers() {
      localStorage.setItem('users', JSON.stringify(this.users))
    },

    register(name: string, email: string, password: string) {
      this.loadUsers()
      const exists = this.users.find(u => u.email === email)
      if (exists) {
        alert('Email sudah terdaftar!')
        return false
      }
      this.users.push({
        name,
        email,
        password,
        phone: '',
        addresses: [],
        payments: { banks: [], ewallets: [] },
        photo: ''
      })
      this.saveUsers()
      return true
    },

    loginUser(email: string, password: string) {
      this.loadUsers()
      const user = this.users.find(u => u.email === email && u.password === password)
      if (user) {
        this.isLoggedIn = true
        this.currentUser = user
        localStorage.setItem('currentUser', JSON.stringify(user))
        return true
      }
      return false
    },

    logout() {
      this.isLoggedIn = false
      this.currentUser = null
      localStorage.removeItem('currentUser')
    },

    checkLogin() {
      const saved = localStorage.getItem('currentUser')
      if (saved) {
        this.currentUser = JSON.parse(saved)
        this.isLoggedIn = true
      }
    },

    updateProfile(updated: Partial<User>) {
      if (!this.currentUser) return

      this.currentUser = { ...this.currentUser, ...updated }

      const index = this.users.findIndex(u => u.email === this.currentUser?.email)
      if (index !== -1) {
        this.users[index] = { ...this.currentUser }
      }

      this.saveUsers()
      localStorage.setItem('currentUser', JSON.stringify(this.currentUser))
    },

    updatePhoto(photo: string) {
      if (!this.currentUser) return

      this.currentUser.photo = photo

      const index = this.users.findIndex(u => u.email === this.currentUser?.email)
      if (index !== -1) {
        this.users[index].photo = photo
      }

      this.saveUsers()
      localStorage.setItem('currentUser', JSON.stringify(this.currentUser))
    },

    // simpan alamat
    updateAddresses(addresses: string[]) {
      if (!this.currentUser) return
      this.currentUser.addresses = [...addresses]

      const index = this.users.findIndex(u => u.email === this.currentUser?.email)
      if (index !== -1) {
        this.users[index].addresses = [...addresses]
      }

      this.saveUsers()
      localStorage.setItem('currentUser', JSON.stringify(this.currentUser))
    },

    //  simpan metode pembayaran
    updatePayments(payments: Payments) {
      if (!this.currentUser) return
      this.currentUser.payments = { ...payments }

      const index = this.users.findIndex(u => u.email === this.currentUser?.email)
      if (index !== -1) {
        this.users[index].payments = { ...payments }
      }

      this.saveUsers()
      localStorage.setItem('currentUser', JSON.stringify(this.currentUser))
    }
  }
})
