<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  username: '',
  password: ''
})

const errors = reactive({
  username: '',
  password: '',
  general: '',
})

const isSubmitting = ref(false)
const shakeButton = ref(false)

const DEMO_CREDENTIALS = {
  username: 'admin',
  password: 'password123',
}

function clearErrors() {
  errors.username = ''
  errors.password = ''
  errors.general = ''
}

function validateUsername() {
  const value = form.username.trim()
  if (!value) {
    errors.username = 'Username wajib diisi'
    return false
  }
  if (value.length < 3) {
    errors.username = 'Username minimal 3 karakter'
    return false
  }
  errors.username = ''
  return true
}

function validatePassword() {
  const value = form.password
  if (!value) {
    errors.password = 'Password wajib diisi'
    return false
  }
  if (value.length < 8) {
    errors.password = 'Password minimal 8 karakter'
    return false
  }
  errors.password = ''
  return true
}

function triggerShake() {
  shakeButton.value = true
  setTimeout(() => {
    shakeButton.value = false
  }, 500)
}

function validateForm() {
  clearErrors()
  const usernameValid = validateUsername()
  const passwordValid = validatePassword()

  if (!usernameValid || !passwordValid) {
    triggerShake()
    return false
  }
  return true
}

async function handleLogin() {
  if (!validateForm()) return

  isSubmitting.value = true
  errors.general = ''

  await new Promise((resolve) => setTimeout(resolve, 600))

  const username = form.username.trim()
  const password = form.password

  if (username !== DEMO_CREDENTIALS.username || password !== DEMO_CREDENTIALS.password) {
    errors.general = 'Username atau password salah'
    triggerShake()
    isSubmitting.value = false
    return
  }

  authStore.login(username)
  router.push('/')
  isSubmitting.value = false
}

</script>

<template>
  <div class="login-page flex min-h-screen font-sans">
    <!-- Left panel -->
    <div
      class="login-hero relative hidden w-1/2 flex-col justify-between overflow-hidden p-10 lg:flex"
    >
      <div class="login-hero__overlay absolute inset-0" />
      <div class="relative z-10">
        <span class="text-2xl font-bold text-[#FFC107]">Konstruksi.ai</span>
      </div>
      <div class="relative z-10 max-w-lg">
        <h1 class="text-4xl font-bold leading-tight text-white xl:text-5xl">
          The best place to - manage your
          <span class="text-[#FFC107]">documents</span>
        </h1>
        <p class="mt-5 text-sm leading-relaxed text-white/80">
          We provide very decent documents, therefore to avoid dissatisfaction, make sure the
          documents you want. Do a survey, make an agreement with us or the documents owner.
        </p>
      </div>
      <div class="relative z-10" />
    </div>

    <!-- Right panel -->
    <div
      class="flex w-full items-center justify-center bg-[#050510] px-6 py-10 sm:px-12 lg:w-1/2 lg:px-16 xl:px-24"
    >
      <div class="mx-auto w-full max-w-md">
        <h2 class="text-3xl font-bold text-white">Login</h2>

        <p
          v-if="errors.general"
          class="my-4 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400"
          role="alert"
        >
          {{ errors.general }}
        </p>

        <form class="space-y-5 mt-10" novalidate @submit.prevent="handleLogin">
          <div>
            <label for="username" class="mb-2 block text-sm font-medium text-white">
              Username
            </label>
            <input
              id="username"
              v-model="form.username"
              type="text"
              autocomplete="username"
              placeholder="contoh: admin"
              class="w-full rounded-lg border-2 bg-white px-4 py-3 text-sm text-[#050510] outline-none transition placeholder:text-gray-400 focus:ring-2 focus:ring-[#FFC107]/50"
              :class="errors.username ? 'border-red-500' : 'border-transparent'"
              @blur="validateUsername"
              @input="errors.username = ''"
            />
            <p v-if="errors.username" class="mt-1.5 text-xs text-red-400" role="alert">
              {{ errors.username }}
            </p>
          </div>

          <div>
            <label for="password" class="mb-2 block text-sm font-medium text-white">
              Password
            </label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              autocomplete="current-password"
              placeholder="Min. 8 Character"
              class="w-full rounded-lg border-2 bg-white px-4 py-3 text-sm text-[#050510] outline-none transition placeholder:text-gray-400 focus:ring-2 focus:ring-[#FFC107]/50"
              :class="errors.password ? 'border-red-500' : 'border-transparent'"
              @blur="validatePassword"
              @input="errors.password = ''"
            />
            <p v-if="errors.password" class="mt-1.5 text-xs text-red-400" role="alert">
              {{ errors.password }}
            </p>
          </div>

          <button
            type="submit"
            class="w-full rounded-lg bg-[#FFC107] py-3.5 text-sm font-bold text-[#050510] transition hover:bg-[#FFB800] disabled:cursor-not-allowed disabled:opacity-70"
            :class="{ 'animate-shake': shakeButton }"
            :disabled="isSubmitting"
          >
            {{ isSubmitting ? 'Memproses...' : 'Login' }}
          </button>
        </form>

      </div>

      <p class="mt-auto pt-10 text-right text-xs text-white/30">© {{ new Date().getFullYear() }} Company</p>
    </div>
  </div>
</template>

<style scoped>
.login-hero {
  background-image: url('https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=80');
  background-size: cover;
  background-position: center;
}

.login-hero__overlay {
  background: linear-gradient(
    to bottom,
    rgba(5, 5, 16, 0.75) 0%,
    rgba(5, 5, 16, 0.55) 50%,
    rgba(5, 5, 16, 0.85) 100%
  );
}

@keyframes shake {
  0%,
  100% {
    transform: translateX(0);
  }
  20%,
  60% {
    transform: translateX(-6px);
  }
  40%,
  80% {
    transform: translateX(6px);
  }
}

.animate-shake {
  animation: shake 0.5s ease-in-out;
}
</style>
