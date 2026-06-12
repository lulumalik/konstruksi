import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

const AUTH_KEY = 'konstruksi_auth'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)

  const isAuthenticated = computed(() => user.value !== null)

  function loadSession() {
    const stored = localStorage.getItem(AUTH_KEY)
    if (stored) {
      try {
        user.value = JSON.parse(stored)
      } catch {
        localStorage.removeItem(AUTH_KEY)
      }
    }
  }

  function login(username) {
    user.value = { username }
    localStorage.setItem(AUTH_KEY, JSON.stringify(user.value))
  }

  function logout() {
    user.value = null
    localStorage.removeItem(AUTH_KEY)
  }

  loadSession()

  return { user, isAuthenticated, login, logout, loadSession }
})
