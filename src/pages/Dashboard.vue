<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { Search, Plus, Pencil, Trash2, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth'
import Layout from '@/components/Layout.vue'
import Sidebar from '@/components/Sidebar.vue'
import ModalContent from '@/components/ModalContent.vue'
import { generateNextDocumentId } from '@/utils/documentId'

const authStore = useAuthStore()

const username = computed(() => authStore.user?.username ?? 'User')

const editingId = ref(null)

const data = reactive({
  openAddDocumentModal: false,
  document: {
    documentId: '',
    projectName: '',
    documentTitle: '',
    submittedBy: '',
    submissionDate: '',
    status: 'Under Review',
  },
})

const headerTable = [
  { label: 'Document ID', key: 'documentId' },
  { label: 'Project Name', key: 'projectName' },
  { label: 'Document Title', key: 'documentTitle' },
  { label: 'Submitted By', key: 'submittedBy' },
  { label: 'Submission Date', key: 'submissionDate' },
  { label: 'Status', key: 'status' },
]

const MOCK_DOCUMENTS = [
  {
    id: 1,
    documentId: 'DOC-2024-001',
    projectName: 'Gedung Perkantoran A',
    documentTitle: 'Rencana Anggaran Biaya',
    submittedBy: 'John Doe',
    submissionDate: '2024-01-15',
    status: 'Under Review',
  },
  {
    id: 2,
    documentId: 'DOC-2024-002',
    projectName: 'Jembatan Selatan',
    documentTitle: 'Laporan Progress Mingguan',
    submittedBy: 'Jane Smith',
    submissionDate: '2024-01-18',
    status: 'Approved',
  },
  {
    id: 3,
    documentId: 'DOC-2024-003',
    projectName: 'Apartemen Green Valley',
    documentTitle: 'Dokumen Kontrak Subkon',
    submittedBy: 'Ahmad Rizki',
    submissionDate: '2024-01-20',
    status: 'Rejected',
  },
  {
    id: 4,
    documentId: 'DOC-2024-004',
    projectName: 'Pembangunan Jalan Tol',
    documentTitle: 'Gambar Teknis Struktur',
    submittedBy: 'Budi Santoso',
    submissionDate: '2024-01-22',
    status: 'Under Review',
  },
  {
    id: 5,
    documentId: 'DOC-2024-005',
    projectName: 'Rumah Sakit Umum',
    documentTitle: 'Spesifikasi Teknis MEP',
    submittedBy: 'Siti Nurhaliza',
    submissionDate: '2024-01-25',
    status: 'Approved',
  },
  {
    id: 6,
    documentId: 'DOC-2024-006',
    projectName: 'Stadion Olahraga',
    documentTitle: 'Laporan Kualitas Material',
    submittedBy: 'Rudi Hartono',
    submissionDate: '2024-01-28',
    status: 'Rejected',
  },
]

const listTable = ref([])
const isTableLoading = ref(true)
let loadTimer = null
let searchTimer = null

const PAGE_SIZE = 5
const skeletonRows = Array.from({ length: PAGE_SIZE }, (_, i) => i)
const searchQuery = ref('')
const sortBy = ref('submissionDate')
const sortOrder = ref('desc')
const currentPage = ref(1)

const statusOrder = {
  Approved: 1,
  'Under Review': 2,
  Rejected: 3,
}

const filteredList = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return listTable.value
  return listTable.value.filter((d) =>
    [d.documentId, d.projectName, d.documentTitle, d.submittedBy, d.status, d.submissionDate].some(
      (field) => String(field).toLowerCase().includes(q),
    ),
  )
})

const sortedList = computed(() => {
  const items = [...filteredList.value]
  items.sort((a, b) => {
    let cmp = 0
    if (sortBy.value === 'submissionDate') {
      cmp = new Date(a.submissionDate) - new Date(b.submissionDate)
    } else if (sortBy.value === 'status') {
      cmp = (statusOrder[a.status] ?? 99) - (statusOrder[b.status] ?? 99)
    }
    return sortOrder.value === 'asc' ? cmp : -cmp
  })
  return items
})

const totalPages = computed(() => Math.max(1, Math.ceil(sortedList.value.length / PAGE_SIZE)))

const paginatedList = computed(() => {
  const start = (currentPage.value - 1) * PAGE_SIZE
  return sortedList.value.slice(start, start + PAGE_SIZE)
})

const paginationFrom = computed(() => {
  if (sortedList.value.length === 0) return 0
  return (currentPage.value - 1) * PAGE_SIZE + 1
})

const paginationTo = computed(() => Math.min(currentPage.value * PAGE_SIZE, sortedList.value.length))

const pageNumbers = computed(() => Array.from({ length: totalPages.value }, (_, i) => i + 1))

function fetchDocuments({ delay = 1000 } = {}) {
  isTableLoading.value = true
  clearTimeout(loadTimer)

  loadTimer = setTimeout(() => {
    listTable.value = [...MOCK_DOCUMENTS]
    isTableLoading.value = false
  }, delay)
}

function reloadTable() {
  isTableLoading.value = true
  clearTimeout(loadTimer)

  loadTimer = setTimeout(() => {
    isTableLoading.value = false
  }, 400)
}

onMounted(() => {
  fetchDocuments()
})

watch(searchQuery, () => {
  currentPage.value = 1
  clearTimeout(searchTimer)
  searchTimer = setTimeout(reloadTable, 300)
})

watch([sortBy, sortOrder], () => {
  currentPage.value = 1
  reloadTable()
})

const stats = computed(() => [
  { label: 'Total Documents', value: listTable.value.length },
  { label: 'Under Review', value: listTable.value.filter((d) => d.status === 'Under Review').length },
  { label: 'Approved', value: listTable.value.filter((d) => d.status === 'Approved').length },
  { label: 'Rejected', value: listTable.value.filter((d) => d.status === 'Rejected').length },
])

function statusClass(status) {
  const map = {
    'Under Review': 'bg-[#FFC107]/15 text-[#FFC107] border-[#FFC107]/30',
    Approved: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    Rejected: 'bg-red-500/15 text-red-400 border-red-500/30',
  }
  return map[status] ?? 'bg-white/10 text-white/60 border-white/20'
}

function openAddModal() {
  editingId.value = null
  data.document = {
    documentId: generateNextDocumentId(listTable.value),
    projectName: '',
    documentTitle: '',
    submittedBy: '',
    submissionDate: '',
    status: 'Under Review',
  }
  data.openAddDocumentModal = true
}

function closeModal() {
  data.openAddDocumentModal = false
  editingId.value = null
}

function saveDocument(document) {
  if (editingId.value) {
    const index = listTable.value.findIndex((d) => d.id === editingId.value)
    if (index !== -1) {
      listTable.value[index] = {
        ...listTable.value[index],
        ...document,
        documentId: listTable.value[index].documentId,
      }
    }
  } else {
    const nextId = Math.max(0, ...listTable.value.map((d) => d.id)) + 1
    listTable.value.push({
      ...document,
      id: nextId,
      documentId: data.document.documentId,
    })
  }
  closeModal()
}

function deleteDocument(id) {
  listTable.value = listTable.value.filter((d) => d.id !== id)
  if (currentPage.value > totalPages.value) {
    currentPage.value = totalPages.value
  }
}

function goToPage(page) {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}

function editDocument(id) {
  editingId.value = id
  const document = listTable.value.find((d) => d.id === id)
  data.document = {
    documentId: document.documentId,
    projectName: document.projectName,
    documentTitle: document.documentTitle,
    submittedBy: document.submittedBy,
    submissionDate: document.submissionDate,
    status: document.status,
  }
  data.openAddDocumentModal = true
}
</script>

<template>
  <div v-if="data.openAddDocumentModal" class="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
    <ModalContent
      :document="data.document"
      :is-edit="!!editingId"
      @closeModal="closeModal"
      @addDocument="saveDocument"
    />
  </div>
  <Layout>
    <template #sidebar>
      <Sidebar />
    </template>
    <template #content>
      <div class="p-4 pb-24 md:p-6 md:pb-6 lg:p-8">
        <div class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 class="text-2xl font-bold text-white">Dashboard</h1>
            <p class="mt-1 text-sm text-white/50">
              Selamat datang, <span class="text-[#FFC107]">{{ username }}</span>
            </p>
          </div>
          <button
            type="button"
            @click="openAddModal"
            class="inline-flex items-center gap-2 rounded-lg bg-[#FFC107] px-4 py-2.5 text-sm font-bold text-[#050510] transition hover:bg-[#FFB800]"
          >
            <Plus class="h-4 w-4" />
            Tambah Dokumen
          </button>
        </div>

        <div class="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div
            v-for="stat in stats"
            :key="stat.label"
            class="rounded-xl border border-white/10 bg-[#0a0a18] p-4"
          >
            <p class="text-xs text-white/40">{{ stat.label }}</p>
            <p class="mt-1 text-2xl font-bold text-white">{{ stat.value }}</p>
          </div>
        </div>

        <div class="rounded-xl border border-white/10 bg-[#0a0a18]">
          <div class="flex flex-col gap-4 border-b border-white/10 p-4 sm:p-5">
            <h2 class="text-lg font-semibold text-white">Daftar Dokumen</h2>
            <div class="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <div class="relative flex-1 sm:min-w-[200px] sm:max-w-xs">
                <Search class="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-white/30" />
                <input
                  v-model="searchQuery"
                  type="text"
                  placeholder="Cari dokumen..."
                  class="w-full rounded-lg border border-white/10 bg-white/5 py-2 pr-4 pl-9 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#FFC107]/50 focus:ring-1 focus:ring-[#FFC107]/30"
                />
              </div>
              <div class="grid grid-cols-2 gap-3 sm:contents">
                <select
                  v-model="sortBy"
                  class="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-[#FFC107]/50 sm:w-auto"
                >
                  <option value="submissionDate" class="bg-[#0a0a18]">Urutkan: Tanggal</option>
                  <option value="status" class="bg-[#0a0a18]">Urutkan: Status</option>
                </select>
                <select
                  v-model="sortOrder"
                  class="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-[#FFC107]/50 sm:w-auto"
                >
                  <option value="desc" class="bg-[#0a0a18]">Terbaru / Z-A</option>
                  <option value="asc" class="bg-[#0a0a18]">Terlama / A-Z</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Mobile: card view -->
          <div class="divide-y divide-white/5 md:hidden" :aria-busy="isTableLoading">
            <div v-if="isTableLoading" class="divide-y divide-white/5">
              <div v-for="row in skeletonRows" :key="`mobile-skeleton-${row}`" class="space-y-3 p-4">
                <div class="flex items-start justify-between gap-3">
                  <div class="min-w-0 flex-1 space-y-2">
                    <div class="skeleton-bar h-4 w-28" />
                    <div class="skeleton-bar h-3.5 w-full max-w-[200px]" />
                  </div>
                  <div class="skeleton-bar h-5 w-20 shrink-0 rounded-full" />
                </div>
                <div class="grid grid-cols-2 gap-2">
                  <div class="space-y-1.5">
                    <div class="skeleton-bar h-3 w-12" />
                    <div class="skeleton-bar h-3.5 w-full" />
                  </div>
                  <div class="space-y-1.5">
                    <div class="skeleton-bar h-3 w-16" />
                    <div class="skeleton-bar h-3.5 w-full" />
                  </div>
                  <div class="col-span-2 space-y-1.5">
                    <div class="skeleton-bar h-3 w-14" />
                    <div class="skeleton-bar h-3.5 w-24" />
                  </div>
                </div>
                <div class="flex gap-2 border-t border-white/5 pt-3">
                  <div class="skeleton-bar h-9 flex-1 rounded-lg" />
                  <div class="skeleton-bar h-9 flex-1 rounded-lg" />
                </div>
              </div>
            </div>
            <template v-else-if="paginatedList.length === 0">
              <div class="px-4 py-10 text-center text-sm text-white/40">
                Tidak ada dokumen ditemukan.
              </div>
            </template>
            <template v-else>
              <div
                v-for="item in paginatedList"
                :key="item.id"
                class="space-y-3 p-4"
              >
              <div class="flex items-start justify-between gap-3">
                <div class="min-w-0">
                  <p class="font-medium text-[#FFC107]">{{ item.documentId }}</p>
                  <p class="mt-0.5 truncate text-sm text-white/80">{{ item.documentTitle }}</p>
                </div>
                <span
                  class="shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium"
                  :class="statusClass(item.status)"
                >
                  {{ item.status }}
                </span>
              </div>
              <div class="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <p class="text-white/40">Proyek</p>
                  <p class="mt-0.5 text-white/70">{{ item.projectName }}</p>
                </div>
                <div>
                  <p class="text-white/40">Dikirim oleh</p>
                  <p class="mt-0.5 text-white/70">{{ item.submittedBy }}</p>
                </div>
                <div class="col-span-2">
                  <p class="text-white/40">Tanggal</p>
                  <p class="mt-0.5 text-white/70">{{ item.submissionDate }}</p>
                </div>
              </div>
              <div class="flex gap-2 border-t border-white/5 pt-3">
                <button
                  @click="editDocument(item.id)"
                  type="button"
                  class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/10 py-2 text-xs text-white/60 transition hover:border-emerald-500/30 hover:text-emerald-400"
                >
                  <Pencil class="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  @click="deleteDocument(item.id)"
                  type="button"
                  class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/10 py-2 text-xs text-white/60 transition hover:border-red-500/30 hover:text-red-400"
                >
                  <Trash2 class="h-3.5 w-3.5" />
                  Hapus
                </button>
              </div>
              </div>
            </template>
          </div>

          <!-- Desktop: table view -->
          <div class="hidden overflow-x-auto md:block" :aria-busy="isTableLoading">
            <table class="w-full text-sm">
              <thead>
                <tr class="border-b border-white/10">
                  <th
                    v-for="header in headerTable"
                    :key="header.key"
                    class="px-5 py-3.5 text-left text-xs font-semibold tracking-wide text-white/40 uppercase"
                  >
                    {{ header.label }}
                  </th>
                  <th class="px-5 py-3.5 text-center text-xs font-semibold tracking-wide text-white/40 uppercase">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-white/5">
                <template v-if="isTableLoading">
                  <tr v-for="row in skeletonRows" :key="`table-skeleton-${row}`">
                    <td class="px-5 py-4">
                      <div class="skeleton-bar h-4 w-24" />
                    </td>
                    <td class="px-5 py-4">
                      <div class="skeleton-bar h-4 w-36" />
                    </td>
                    <td class="px-5 py-4">
                      <div class="skeleton-bar h-4 w-44" />
                    </td>
                    <td class="px-5 py-4">
                      <div class="skeleton-bar h-4 w-28" />
                    </td>
                    <td class="px-5 py-4">
                      <div class="skeleton-bar h-4 w-24" />
                    </td>
                    <td class="px-5 py-4">
                      <div class="skeleton-bar h-6 w-24 rounded-full" />
                    </td>
                    <td class="px-5 py-4">
                      <div class="mx-auto flex justify-center gap-2">
                        <div class="skeleton-bar h-8 w-8 rounded-lg" />
                        <div class="skeleton-bar h-8 w-8 rounded-lg" />
                      </div>
                    </td>
                  </tr>
                </template>
                <template v-else-if="paginatedList.length === 0">
                  <tr>
                    <td colspan="7" class="px-5 py-10 text-center text-white/40">
                      Tidak ada dokumen ditemukan.
                    </td>
                  </tr>
                </template>
                <template v-else>
                  <tr
                    v-for="item in paginatedList"
                    :key="item.id"
                    class="transition hover:bg-white/[0.03]"
                  >
                  <td class="px-5 py-4 font-medium text-[#FFC107]">{{ item.documentId }}</td>
                  <td class="px-5 py-4 text-white/80">{{ item.projectName }}</td>
                  <td class="px-5 py-4 text-white/80">{{ item.documentTitle }}</td>
                  <td class="px-5 py-4 text-white/60">{{ item.submittedBy }}</td>
                  <td class="px-5 py-4 text-white/60">{{ item.submissionDate }}</td>
                  <td class="px-5 py-4">
                    <span
                      class="inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium"
                      :class="statusClass(item.status)"
                    >
                      {{ item.status }}
                    </span>
                  </td>
                  <td class="px-5 py-4">
                    <div class="flex items-center justify-center gap-1.5">
                      <button
                        @click="editDocument(item.id)"
                        type="button"
                        class="rounded-lg p-2 text-white/40 transition hover:bg-emerald-500/15 hover:text-emerald-400"
                        title="Edit"
                      >
                        <Pencil class="h-4 w-4" />
                      </button>
                      <button
                        @click="deleteDocument(item.id)"
                        type="button"
                        class="rounded-lg p-2 text-white/40 transition hover:bg-red-500/15 hover:text-red-400"
                        title="Delete"
                      >
                        <Trash2 class="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                  </tr>
                </template>
              </tbody>
            </table>
          </div>

          <div class="flex flex-col gap-3 border-t border-white/10 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p class="text-center text-xs text-white/40 sm:text-left">
              <template v-if="isTableLoading">
                <span class="inline-flex items-center gap-2">
                  <span class="skeleton-bar h-3 w-40" />
                </span>
              </template>
              <template v-else-if="sortedList.length > 0">
                Menampilkan {{ paginationFrom }}–{{ paginationTo }} dari {{ sortedList.length }} dokumen
              </template>
              <template v-else>Tidak ada dokumen</template>
            </p>
            <div class="flex items-center justify-center gap-1" :class="{ 'pointer-events-none opacity-50': isTableLoading }">
              <button
                type="button"
                :disabled="currentPage === 1"
                @click="goToPage(currentPage - 1)"
                class="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-white/40 transition hover:border-[#FFC107]/30 hover:text-[#FFC107] disabled:cursor-not-allowed disabled:opacity-30 sm:px-3"
              >
                <ChevronLeft class="h-3.5 w-3.5" />
                <span class="hidden sm:inline">Previous</span>
              </button>
              <button
                v-for="page in pageNumbers"
                :key="page"
                type="button"
                @click="goToPage(page)"
                class="rounded-lg border px-2.5 py-1.5 text-xs transition sm:px-3"
                :class="
                  page === currentPage
                    ? 'border-[#FFC107]/30 bg-[#FFC107]/15 font-medium text-[#FFC107]'
                    : 'border-white/10 text-white/40 hover:border-[#FFC107]/30 hover:text-[#FFC107]'
                "
              >
                {{ page }}
              </button>
              <button
                type="button"
                :disabled="currentPage === totalPages"
                @click="goToPage(currentPage + 1)"
                class="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-white/40 transition hover:border-[#FFC107]/30 hover:text-[#FFC107] disabled:cursor-not-allowed disabled:opacity-30 sm:px-3"
              >
                <span class="hidden sm:inline">Next</span>
                <ChevronRight class="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </template>
  </Layout>
</template>

<style scoped>
.skeleton-bar {
  border-radius: 0.375rem;
  background: linear-gradient(
    90deg,
    rgb(255 255 255 / 0.06) 0%,
    rgb(255 255 255 / 0.12) 50%,
    rgb(255 255 255 / 0.06) 100%
  );
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.4s ease-in-out infinite;
}

@keyframes skeleton-shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
