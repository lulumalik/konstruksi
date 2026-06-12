<script setup>
import { ref, computed, onMounted } from 'vue'

const emit = defineEmits(['addDocument', 'closeModal'])

const props = defineProps({
  document: {
    type: Object,
    required: true,
  },
  isEdit: {
    type: Boolean,
    default: false,
  },
})

const projectName = ref('')
const documentTitle = ref('')
const submittedBy = ref('')
const submissionDate = ref('')
const status = ref('Under Review')

const documentId = computed(() => props.document.documentId)
const modalTitle = computed(() => (props.isEdit ? 'Edit Document' : 'Add Document'))
const submitLabel = computed(() => (props.isEdit ? 'Simpan Perubahan' : 'Add Document'))

function addDocument() {
  emit('addDocument', {
    projectName: projectName.value,
    documentTitle: documentTitle.value,
    submittedBy: submittedBy.value,
    submissionDate: submissionDate.value,
    status: status.value,
  })
}

function closeModal() {
  emit('closeModal')
}

onMounted(() => {
  projectName.value = props.document.projectName
  documentTitle.value = props.document.documentTitle
  submittedBy.value = props.document.submittedBy
  submissionDate.value = props.document.submissionDate
  status.value = props.document.status || 'Under Review'
})
</script>

<template>
  <div class="bg-white/10 rounded-lg p-6 w-full max-w-2xl mx-4">
    <h1 class="text-2xl font-bold text-white mb-4">{{ modalTitle }}</h1>
    <form @submit.prevent="addDocument">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="sm:col-span-2">
          <label for="documentId" class="block mb-2 text-sm font-medium text-white">Document ID</label>
          <p
            id="documentId"
            data-testid="document-id-display"
            class="w-full rounded-lg border border-white/10 bg-white/5 py-2 px-4 text-sm text-[#FFC107] font-medium"
          >
            {{ documentId }}
          </p>
          <p class="mt-1 text-xs text-white/40">ID dokumen dibuat otomatis dan tidak dapat diubah.</p>
        </div>
        <div>
          <label for="projectName" class="block mb-2 text-sm font-medium text-white">Project Name</label>
          <input
            type="text"
            id="projectName"
            class="w-full rounded-lg border border-white/10 bg-white/5 py-2 pr-4 pl-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#FFC107]/50 focus:ring-1 focus:ring-[#FFC107]/30"
            v-model="projectName"
          />
        </div>
        <div>
          <label for="documentTitle" class="block mb-2 text-sm font-medium text-white">Document Title</label>
          <input
            type="text"
            id="documentTitle"
            class="w-full rounded-lg border border-white/10 bg-white/5 py-2 pr-4 pl-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#FFC107]/50 focus:ring-1 focus:ring-[#FFC107]/30"
            v-model="documentTitle"
          />
        </div>
        <div>
          <label for="submittedBy" class="block mb-2 text-sm font-medium text-white">Submitted By</label>
          <input
            type="text"
            id="submittedBy"
            class="w-full rounded-lg border border-white/10 bg-white/5 py-2 pr-4 pl-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#FFC107]/50 focus:ring-1 focus:ring-[#FFC107]/30"
            v-model="submittedBy"
          />
        </div>
        <div>
          <label for="submissionDate" class="block mb-2 text-sm font-medium text-white">Submission Date</label>
          <input
            type="date"
            id="submissionDate"
            class="w-full rounded-lg border border-white/10 bg-white/5 py-2 pr-4 pl-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#FFC107]/50 focus:ring-1 focus:ring-[#FFC107]/30"
            v-model="submissionDate"
          />
        </div>
        <div class="sm:col-span-2">
          <label for="status" class="block mb-2 text-sm font-medium text-white">Status</label>
          <select
            id="status"
            class="w-full rounded-lg border border-white/10 bg-white/5 py-2 pr-4 pl-4 text-sm text-white outline-none focus:border-[#FFC107]/50 focus:ring-1 focus:ring-[#FFC107]/30"
            v-model="status"
          >
            <option value="Under Review" class="bg-[#0a0a18]">Under Review</option>
            <option value="Approved" class="bg-[#0a0a18]">Approved</option>
            <option value="Rejected" class="bg-[#0a0a18]">Rejected</option>
          </select>
        </div>
      </div>
      <div class="flex flex-col-reverse gap-3 mt-8 sm:flex-row sm:gap-4">
        <button
          type="button"
          @click="closeModal"
          class="w-full rounded-lg bg-white/10 py-2 px-4 text-sm font-bold text-white transition hover:bg-white/20"
        >
          Cancel
        </button>
        <button
          type="submit"
          class="w-full rounded-lg bg-[#FFC107] py-2 px-4 text-sm font-bold text-[#050510] transition hover:bg-[#FFB800]"
        >
          {{ submitLabel }}
        </button>
      </div>
    </form>
  </div>
</template>
