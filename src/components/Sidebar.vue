<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { LayoutDashboard, FileText, FolderKanban, Settings, LogOut } from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const navItems = [
  { label: 'Dashboard', to: '/', icon: LayoutDashboard, active: true }
]

const username = computed(() => authStore.user?.username ?? 'User')

function isActive(path) {
  return route.path === path
}

function handleLogout() {
  authStore.logout()
  router.push('/login')
}
</script>

<template>
  <!-- Desktop sidebar -->
  <aside class="hidden h-screen w-64 shrink-0 flex-col border-r border-white/10 bg-[#0a0a18] md:flex">
    <div class="border-b border-white/10 px-6 py-6">
      <span class="text-xl font-bold text-[#FFC107]">Konstruksi.ai</span>
      <p class="mt-1 text-xs text-white/40">Document Management</p>
    </div>

    <nav class="flex-1 space-y-1 px-3 py-4">
      <template v-for="item in navItems" :key="item.label">
        <router-link
          v-if="item.active"
          :to="item.to"
          class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition"
          :class="
            isActive(item.to)
              ? 'bg-[#FFC107]/15 text-[#FFC107]'
              : 'text-white/60 hover:bg-white/5 hover:text-white'
          "
        >
          <component :is="item.icon" class="h-4 w-4 shrink-0" />
          {{ item.label }}
        </router-link>
        <span
          v-else
          class="flex cursor-not-allowed items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white/25"
          title="Segera hadir"
        >
          <component :is="item.icon" class="h-4 w-4 shrink-0" />
          {{ item.label }}
        </span>
      </template>
    </nav>

    <div class="border-t border-white/10 p-4">
      <div class="mb-3 flex items-center gap-3 rounded-lg bg-white/5 px-3 py-2.5">
        <div
          class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFC107] text-xs font-bold text-[#050510]"
        >
          {{ username.charAt(0).toUpperCase() }}
        </div>
        <div class="min-w-0">
          <p class="truncate text-sm font-medium text-white">{{ username }}</p>
          <p class="text-xs text-white/40">Administrator</p>
        </div>
      </div>
      <button
        type="button"
        class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white/60 transition hover:bg-red-500/10 hover:text-red-400"
        @click="handleLogout"
      >
        <LogOut class="h-4 w-4" />
        Logout
      </button>
    </div>
  </aside>

  <!-- Mobile bottom nav -->
  <nav class="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-white/10 bg-[#0a0a18] px-2 py-2 md:hidden">
    <template v-for="item in navItems" :key="`mobile-${item.label}`">
      <router-link
        v-if="item.active"
        :to="item.to"
        class="flex flex-col items-center gap-1 rounded-lg px-4 py-2 text-xs font-medium transition"
        :class="
          isActive(item.to)
            ? 'text-[#FFC107]'
            : 'text-white/60'
        "
      >
        <component :is="item.icon" class="h-5 w-5" />
        {{ item.label }}
      </router-link>
    </template>
    <button
      type="button"
      class="flex flex-col items-center gap-1 rounded-lg px-4 py-2 text-xs font-medium text-white/60 transition hover:text-red-400"
      @click="handleLogout"
    >
      <LogOut class="h-5 w-5" />
      Logout
    </button>
  </nav>

  <!-- Mobile header -->
  <header class="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-[#0a0a18] px-4 py-3 md:hidden">
    <div>
      <span class="text-lg font-bold text-[#FFC107]">Konstruksi.ai</span>
      <p class="text-xs text-white/40">{{ username }}</p>
    </div>
  </header>
</template>
