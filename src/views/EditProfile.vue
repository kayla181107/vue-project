<template>
  <div class="edit-profile-container">
    <h1 class="page-title">Edit Profil</h1>

    <div v-if="user" class="edit-card">
      <!-- Foto Profil -->
      <div class="avatar-section">
        <img
          :src="previewPhoto || user.photo || '/default-avatar.png'"
          alt="Foto Profil"
          class="avatar"
        />
        <label class="btn-change-photo">
          Ganti Foto
          <input type="file" accept="image/*" hidden @change="onFileChange" />
        </label>
      </div>

      <!-- Form Edit -->
      <form @submit.prevent="saveProfile" class="form">
        <div class="form-group">
          <label>Nama Lengkap</label>
          <input v-model="form.name" type="text" required />
        </div>

        <div class="form-group">
          <label>Email</label>
          <input v-model="form.email" type="email" required />
        </div>

        <div class="form-group">
          <label>No. Telepon</label>
          <input v-model="form.phone" type="tel" placeholder="08xxxxxxxxxx" />
        </div>

        <div class="form-group">
          <label>Alamat Utama</label>
          <textarea v-model="form.addresses[0]" rows="3"></textarea>
        </div>

        <!-- Password Baru -->
        <div class="form-group">
          <label>Password Baru</label>
          <div class="password-wrapper">
            <input
              v-model="form.newPassword"
              :type="showPassword ? 'text' : 'password'"
              placeholder="••••••••"
            />
            <span class="toggle-eye" @click="showPassword = !showPassword">
              <svg
                v-if="showPassword"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.546-7a10.05 10.05 0 012.066-3.364m3.657-2.687A9.956 9.956 0 0112 5c4.478 0 8.268 2.943 9.546 7a9.956 9.956 0 01-4.242 5.132M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 3l18 18"
                />
              </svg>
              <svg
                v-else
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M2.458 12C3.732 7.943 7.522 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.478 0-8.268-2.943-9.542-7z"
                />
              </svg>
            </span>
          </div>
        </div>

        <!-- Konfirmasi Password -->
        <div class="form-group">
          <label>Konfirmasi Password</label>
          <div class="password-wrapper">
            <input
              v-model="form.confirmPassword"
              :type="showConfirmPassword ? 'text' : 'password'"
              placeholder="••••••••"
            />
            <span
              class="toggle-eye"
              @click="showConfirmPassword = !showConfirmPassword"
            >
              <svg
                v-if="showConfirmPassword"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.546-7a10.05 10.05 0 012.066-3.364m3.657-2.687A9.956 9.956 0 0112 5c4.478 0 8.268 2.943 9.546 7a9.956 9.956 0 01-4.242 5.132M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 3l18 18"
                />
              </svg>
              <svg
                v-else
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M2.458 12C3.732 7.943 7.522 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.478 0-8.268-2.943-9.542-7z"
                />
              </svg>
            </span>
          </div>
        </div>

        <!-- Tombol Aksi -->
        <div class="actions">
          <button type="submit" class="btn-save"> Simpan </button>
          <RouterLink to="/profile" class="btn-cancel"> Batal </RouterLink>
        </div>
      </form>
    </div>

    <!-- Kalau belum login -->
    <div v-else class="warning-box">
      ⚠️ Belum login.
      <RouterLink to="/login" class="link">Login di sini →</RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed, watch } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()
const user = computed(() => userStore.currentUser)

const form = reactive({
  name: '',
  email: '',
  phone: '',
  addresses: [''],
  photo: '',
  newPassword: '',
  confirmPassword: ''
})

const previewPhoto = ref<string | null>(null)

// toggle password
const showPassword = ref(false)
const showConfirmPassword = ref(false)

watch(
  user,
  (newUser) => {
    if (newUser) {
      form.name = newUser.name || ''
      form.email = newUser.email || ''
      form.phone = newUser.phone || ''
      form.addresses = Array.isArray(newUser.addresses)
        ? [...newUser.addresses]
        : ['']
      form.photo = newUser.photo || ''
      form.newPassword = newUser.password || ''
      form.confirmPassword = newUser.password || ''
    }
  },
  { immediate: true }
)

function onFileChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = () => {
      previewPhoto.value = reader.result as string
      form.photo = reader.result as string
    }
    reader.readAsDataURL(file)
  }
}

function saveProfile() {
  if (form.newPassword && form.newPassword !== form.confirmPassword) {
    alert('Password baru dan konfirmasi tidak cocok!')
    return
  }

  const payload: any = { ...form }
  if (!form.newPassword) {
    delete payload.newPassword
    delete payload.confirmPassword
  }

  userStore.updateProfile(payload)
  alert('Profil berhasil disimpan!')
  router.push('/profile')
}
</script>

<style scoped>
/* Container */
.edit-profile-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #3182ce 0%, #63b3ed 100%);
  padding: 40px 20px;
  font-family: 'Inter', sans-serif;
}

/* Judul */
.page-title {
  font-size: 2rem;
  font-weight: 700;
  color: white;
  text-align: center;
  margin-bottom: 30px;
}

/* Card */
.edit-card {
  max-width: 900px;
  margin: auto;
  background: #fff;
  padding: 40px;
  border-radius: 24px;
  box-shadow: 0 6px 18px rgba(0,0,0,0.15);
}

/* Avatar */
.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 24px;
}
.avatar {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #edf2f7;
  box-shadow: 0 2px 8px rgba(0,0,0,0.12);
}
.btn-change-photo {
  margin-top: 12px;
  display: inline-block;
  background: #3182ce;
  color: white;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}
.btn-change-photo:hover {
  background: #2b6cb0;
}

/* Form */
.form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.form-group {
  display: flex;
  flex-direction: column;
}
.form-group label {
  font-weight: 600;
  margin-bottom: 6px;
  color: #2d3748;
}
.form-group input,
.form-group textarea {
  padding: 14px;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  font-size: 1rem;
  transition: border 0.2s, box-shadow 0.2s;
}
.form-group input:focus,
.form-group textarea:focus {
  border-color: #3182ce;
  outline: none;
  box-shadow: 0 0 0 3px rgba(49,130,206,0.2);
}

/* Password dengan toggle */
.password-wrapper {
  display: flex;
  align-items: center;
  position: relative;
}
.password-wrapper input {
  flex: 1;
  padding-right: 40px;
}
.toggle-eye {
  position: absolute;
  right: 12px;
  cursor: pointer;
  user-select: none;
}
.toggle-eye svg {
  width: 22px;
  height: 22px;
  color: #4a5568;
  transition: color 0.2s;
}
.toggle-eye svg:hover {
  color: #3182ce;
}

/* Tombol Aksi */
.actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
}
.btn-save {
  background: #3182ce;
  color: #fff;
  padding: 12px 24px;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;
}
.btn-save:hover {
  background: #2b6cb0;
  transform: scale(1.02);
}
.btn-cancel {
  background: #f56565;
  color: white;
  padding: 12px 20px;
  border-radius: 12px;
  font-weight: 600;
  transition: background 0.2s, transform 0.1s;
}
.btn-cancel:hover {
  background: #e53e3e;
  transform: scale(1.02);
}

/* Warning box */
.warning-box {
  max-width: 700px;
  margin: auto;
  padding: 20px;
  border: 1px solid #f56565;
  border-radius: 12px;
  background: #fff5f5;
  color: #e53e3e;
  text-align: center;
}
.link {
  color: #3182ce;
  font-weight: 500;
}
.link:hover {
  text-decoration: underline;
}
</style>
