<template>
  <div class="page-container" :class="theme">
    <h1 class="page-title"> Pengaturan Akun</h1>

    <!-- Menu Navigasi -->
    <div class="settings-menu">
      <button 
        v-for="menu in menus" 
        :key="menu.key"
        :class="{ active: currentSection === menu.key }"
        @click="() => currentSection = menu.key"
      >
        {{ menu.label }}
      </button>
    </div>

    <!-- Profil -->
    <div v-if="currentSection === 'profile'" class="settings-card">
      <h2>Profil</h2>

      <div class="setting-item">
        <label>Foto Profil</label>
        <input type="file" @change="onFileChange" />
        <img v-if="avatarUrl" :src="avatarUrl" class="avatar-preview" />
      </div>

      <div class="setting-item">
        <label>Nama</label>
        <input type="text" v-model="name" placeholder="Masukkan nama lengkap" />
      </div>

      <div class="setting-item">
        <label>Email</label>
        <input type="email" v-model="email" placeholder="contoh@email.com" />
      </div>

      <div class="setting-item">
        <label>No. HP</label>
        <input type="text" v-model="phone" placeholder="08xxxxxxxxxx" />
      </div>

      <!-- Password Baru -->
      <div class="setting-item password-input">
        <label>Password Baru</label>
        <div class="input-wrapper">
          <input 
            :type="showNewPassword ? 'text' : 'password'" 
            v-model="newPassword" 
            placeholder="••••••••" 
          />
          <button type="button" class="eye-btn" @click="showNewPassword = !showNewPassword">
            <svg v-if="showNewPassword" xmlns="http://www.w3.org/2000/svg" class="icon" viewBox="0 0 24 24"><path d="M1.5 12s4-7.5 10.5-7.5S22.5 12 22.5 12s-4 7.5-10.5 7.5S1.5 12 1.5 12z"/><circle cx="12" cy="12" r="3"/></svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="icon" viewBox="0 0 24 24"><path d="M17.94 17.94A10.5 10.5 0 0112 19.5C6 19.5 1.5 12 1.5 12a18.5 18.5 0 014.49-5.94M9.88 9.88a3 3 0 104.24 4.24"/></svg>
          </button>
        </div>
      </div>

      <!-- Konfirmasi Password -->
      <div class="setting-item password-input">
        <label>Konfirmasi Password</label>
        <div class="input-wrapper">
          <input 
            :type="showConfirmPassword ? 'text' : 'password'" 
            v-model="confirmPassword" 
            placeholder="••••••••" 
          />
          <button type="button" class="eye-btn" @click="showConfirmPassword = !showConfirmPassword">
            <svg v-if="showConfirmPassword" xmlns="http://www.w3.org/2000/svg" class="icon" viewBox="0 0 24 24"><path d="M1.5 12s4-7.5 10.5-7.5S22.5 12 22.5 12s-4 7.5-10.5 7.5S1.5 12 1.5 12z"/><circle cx="12" cy="12" r="3"/></svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="icon" viewBox="0 0 24 24"><path d="M17.94 17.94A10.5 10.5 0 0112 19.5C6 19.5 1.5 12 1.5 12a18.5 18.5 0 014.49-5.94M9.88 9.88a3 3 0 104.24 4.24"/></svg>
          </button>
        </div>
      </div>

      <div class="actions-row">
        <button class="btn-primary" @click="saveProfile"> Simpan Profil</button>
      </div>
    </div>

    <!-- Alamat -->
    <div v-if="currentSection === 'address'" class="settings-card">
      <h2>Alamat</h2>
      <div v-if="addresses.length === 0" class="empty-note">Belum ada alamat.</div>
      <div v-for="(addr, i) in addresses" :key="i" class="address-item">
        <input type="text" v-model="addresses[i]" placeholder="Masukkan alamat lengkap" />
        <button class="btn-danger" @click="removeAddress(i)">Hapus</button>
      </div>

      <div class="actions-row">
        <button class="btn-secondary" @click="addAddress">+ Tambah Alamat</button>
        <button class="btn-primary" @click="saveAddresses"> Simpan Alamat</button>
      </div>
    </div>

    <!-- Metode Pembayaran -->
    <div v-if="currentSection === 'payment'" class="settings-card">
      <h2>Metode Pembayaran</h2>

      <h3 class="section-subtitle">Bank Transfer</h3>
      <div v-if="bankPayments.length === 0" class="empty-note">Belum ada data bank.</div>
      <div v-for="(bank, i) in bankPayments" :key="i" class="payment-item">
        <input type="text" v-model="bankPayments[i]" placeholder="Contoh: BCA - 1234567890" />
        <button class="btn-danger" @click="removeBank(i)">Hapus</button>
      </div>
      <div class="actions-row">
        <button class="btn-secondary" @click="addBank">+ Tambah Bank</button>
      </div>

      <h3 class="section-subtitle">E-Wallet</h3>
      <div v-if="ewalletPayments.length === 0" class="empty-note">Belum ada e-wallet.</div>
      <div v-for="(ew, i) in ewalletPayments" :key="i" class="payment-item">
        <input type="text" v-model="ewalletPayments[i]" placeholder="Contoh: Dana - 08123456789" />
        <button class="btn-danger" @click="removeEwallet(i)">Hapus</button>
      </div>
      <div class="actions-row">
        <button class="btn-secondary" @click="addEwallet">+ Tambah E-Wallet</button>
      </div>

      <div class="actions-row">
        <button class="btn-primary" @click="savePayments"> Simpan Metode Pembayaran</button>
      </div>
    </div>

    <!-- Notifikasi -->
    <div v-if="currentSection === 'notifications'" class="settings-card">
      <h2>Notifikasi</h2>
      <div class="setting-item">
        <label><input type="checkbox" v-model="notifPromo" /> Promo</label>
      </div>
      <div class="setting-item">
        <label><input type="checkbox" v-model="notifOrder" /> Status Pesanan</label>
      </div>
    </div>

    <!-- Preferensi -->
    <div v-if="currentSection === 'preferences'" class="settings-card">
      <h2>Preferensi</h2>
      <div class="setting-item">
        <label>Bahasa</label>
        <select v-model="language">
          <option value="id">Indonesia</option>
          <option value="en">English</option>
        </select>
      </div>
      <div class="setting-item">
        <label>Zona Waktu</label>
        <select v-model="timezone">
          <option value="WIB">WIB (GMT+7)</option>
          <option value="WITA">WITA (GMT+8)</option>
          <option value="WIT">WIT (GMT+9)</option>
        </select>
      </div>
      <div class="setting-item">
        <label>Tema</label>
        <select v-model="theme">
          <option value="light">Terang</option>
          <option value="dark">Gelap</option>
        </select>
      </div>
    </div>

    <!-- Logout -->
    <div class="actions-row">
      <button class="btn-logout" @click="logout"> Logout</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

const currentSection = ref('profile')

const menus = [
  { key: 'profile', label: 'Profil' },
  { key: 'address', label: 'Alamat' },
  { key: 'payment', label: 'Metode Pembayaran' },
  { key: 'notifications', label: 'Notifikasi' },
  { key: 'preferences', label: 'Preferensi' }
]

const avatarUrl = ref('')
const name = ref('')
const email = ref('')
const phone = ref('')
const newPassword = ref('')
const confirmPassword = ref('')
const showNewPassword = ref(false)
const showConfirmPassword = ref(false)

const addresses = ref<string[]>([])
const bankPayments = ref<string[]>([])
const ewalletPayments = ref<string[]>([])

const notifPromo = ref(true)
const notifOrder = ref(true)
const language = ref('id')
const timezone = ref('WIB')
const theme = ref('light')

watch(theme, t => { document.body.className = t })

onMounted(() => {
  userStore.checkLogin()
  const cur = userStore.currentUser
  if (cur) {
    avatarUrl.value = cur.photo || ''
    name.value = cur.name || ''
    email.value = cur.email || ''
    phone.value = cur.phone || ''
    addresses.value = Array.isArray(cur.addresses) ? [...cur.addresses] : []
    bankPayments.value = (cur.payments && Array.isArray(cur.payments.banks)) ? [...cur.payments.banks] : []
    ewalletPayments.value = (cur.payments && Array.isArray(cur.payments.ewallets)) ? [...cur.payments.ewallets] : []
  }
})

function onFileChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (file) {
    avatarUrl.value = URL.createObjectURL(file)
    userStore.updatePhoto(avatarUrl.value)
  }
}

function saveProfile() {
  if(!name.value) { alert('Nama tidak boleh kosong'); return }
  if(!email.value.includes('@')) { alert('Email tidak valid'); return }
  if(newPassword.value && newPassword.value !== confirmPassword.value) {
    alert('Password dan konfirmasi tidak cocok'); return
  }

  userStore.updateProfile({
    name: name.value,
    email: email.value,
    phone: phone.value,
    photo: avatarUrl.value
  })

  newPassword.value = ''
  confirmPassword.value = ''
  alert(' Profil berhasil disimpan!')
}

function addAddress() { addresses.value.push('') }
function removeAddress(i: number) { addresses.value.splice(i, 1) }
function saveAddresses() {
  userStore.updateAddresses(addresses.value)
  alert(' Alamat berhasil disimpan!')
}

function addBank() { bankPayments.value.push('') }
function removeBank(i: number) { bankPayments.value.splice(i, 1) }
function addEwallet() { ewalletPayments.value.push('') }
function removeEwallet(i: number) { ewalletPayments.value.splice(i, 1) }
function savePayments() {
  userStore.updatePayments({
    banks: bankPayments.value,
    ewallets: ewalletPayments.value
  })
  alert(' Metode pembayaran berhasil disimpan!')
}

function logout(){
  userStore.logout()
  alert('Anda berhasil logout!')
  router.push('/login')
}
</script>

<style scoped>
.page-container.light { background: #f5f8fd; color:#333; }
.page-container.dark { background: #1e293b; color:#e2e8f0; }
.page-container.dark .settings-card { background:#2d3b52; border-color:#3e4c63; }

.page-container {
  padding: 32px 60px; 
  max-width: 1400px;  
  margin: 0 auto;     
  font-family: "Segoe UI", sans-serif;
  transition: all 0.3s ease;
  width: 100%;        
}


.page-title {
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 28px;
  color: #007bff;
  text-align: center;
}

.settings-menu {
  display: flex;
  gap: 14px;
  margin-bottom: 30px;
  flex-wrap: wrap;
  justify-content: center;
}
.settings-menu button {
  padding: 12px 20px;
  border: 1px solid #ddd;
  border-radius: 22px;
  background: #fff;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.25s;
}
.settings-menu button:hover {
  background: #f0f8ff;
  border-color:#007bff;
  color: #007bff;
}
.settings-menu button.active {
  background: #007bff;
  color: #fff;
  font-weight: 600;
  border-color: #007bff;
  box-shadow: 0 3px 10px rgba(0,123,255,0.2);
}

.settings-card {
  background: #fff;
  border-radius: 14px;
  padding: 28px;
  margin-bottom: 28px;
  box-shadow: 0 6px 18px rgba(0,0,0,0.05);
  border: 1px solid #eee;
}
.setting-item {
  margin-bottom: 22px;
  display: flex;
  flex-direction: column;
}
.setting-item label {
  font-weight: 600;
  margin-bottom: 8px;
  font-size: 15px;
}
.setting-item input,
.setting-item select {
  padding: 14px;
  border-radius: 12px;
  border: 1px solid #ddd;
  outline: none;
  font-size: 15px;
  background: #fafafa;
  transition: all 0.2s;
}
.setting-item input:focus,
.setting-item select:focus {
  border-color: #007bff;
  box-shadow: 0 0 0 3px rgba(0,123,255,0.15);
  background: #fff;
}

.password-input .input-wrapper {
  position: relative;
}
.password-input input {
  width: 100%;
  padding-right: 42px;
}
.eye-btn {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  cursor: pointer;
}
.eye-btn .icon {
  width: 22px;
  height: 22px;
  fill: #666;
}

.section-subtitle {
  font-size: 18px;
  margin: 18px 0 10px;
  font-weight: 600;
  color: #007bff;
}

.avatar-preview {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  margin-top: 12px;
  object-fit: cover;
  border: 3px solid #dbeafe;
  box-shadow: 0 3px 8px rgba(0,0,0,0.08);
}

.actions-row {
  display:flex;
  gap:16px; 
  align-items:center;
  flex-wrap: wrap;
  margin-top: 16px;
}
.empty-note {
  color:#6b7280;
  margin-bottom:14px;
  font-style: italic;
}

.btn-primary {
  background: #007bff;
  color: #fff;
  border: none;
  padding: 12px 22px;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;
  transition: 0.2s;
}
.btn-primary:hover { background: #0056b3; }

.btn-secondary {
  background: #f9f9f9;
  color: #333;
  border: 1px solid #ddd;
  padding: 12px 22px;
  border-radius: 12px;
  cursor: pointer;
  font-size: 14px;
  transition: 0.2s;
}
.btn-secondary:hover { background: #eaf4ff; border-color:#007bff; color:#007bff; }

.btn-danger {
  background: #ff4d4f;
  color: #fff;
  border: none;
  padding: 10px 18px;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 500;
  font-size: 14px;
}
.btn-danger:hover { background: #d9363e; }

.btn-logout {
  background: #fff3cd;
  border: 1px solid #ffe08a;
  color: #856404;
  padding: 14px 24px;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;
}
.btn-logout:hover { 
  background: #ffe08a;
 }
.address-item,
.payment-item {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-bottom: 14px;
  background: #fafafa;
  padding: 12px 16px;
  border-radius: 12px;
  border: 1px solid #eee;
  transition: all 0.25s;
}
.address-item:hover,
.payment-item:hover {
  background: #f0f8ff;
  border-color: #007bff;
}

.address-item input,
.payment-item input {
  flex: 1;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #ddd;
  font-size: 14px;
  transition: 0.2s;
}
.address-item input:focus,
.payment-item input:focus {
  border-color: #007bff;
  box-shadow: 0 0 0 3px rgba(0,123,255,0.15);
  background: #fff;
}

 .settings-card h2 {
  font-size: 22px;
  margin-bottom: 20px;
  color: #1f2937;
  font-weight: 700;
}
.section-subtitle {
  font-size: 16px;
  font-weight: 600;
  margin: 16px 0 10px;
  color: #374151;
}

.btn-secondary {
  background: #f9f9f9;
  border: 1px dashed #bbb;
  color: #555;
  padding: 12px 22px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 14px;
  transition: 0.2s;
}
.btn-secondary:hover {
  background: #eaf4ff;
  border-color: #007bff;
  color: #007bff;
}

.btn-danger {
  background: #ff4d4f;
  color: #fff;
  border: none;
  padding: 10px 18px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 500;
  font-size: 14px;
  transition: 0.2s;
}
.btn-danger:hover {
  background: #d9363e;
}

.btn-primary {
  background: #007bff;
  color: #fff;
  border: none;
  padding: 12px 24px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;
  transition: 0.2s;
}
.btn-primary:hover {
  background: #0056b3;
}

/* Logout tegas merah */
.btn-logout {
  background: #ff4d4f;
  border: none;
  color: #fff;
  padding: 14px 28px;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 600;
  font-size: 15px;
  transition: 0.25s;
}
.btn-logout:hover {
  background: #d9363e;
}

</style>
