<script setup>
import { ref, reactive, computed, onMounted } from 'vue'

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

const errors = reactive({
  projectName: '',
  documentTitle: '',
  submittedBy: '',
  submissionDate: '',
})

const documentId = computed(() => props.document.documentId)
const modalTitle = computed(() => (props.isEdit ? 'Edit Document' : 'Add Document'))
const submitLabel = computed(() => (props.isEdit ? 'Simpan Perubahan' : 'Add Document'))

function clearErrors() {
  errors.projectName = ''
  errors.documentTitle = ''
  errors.submittedBy = ''
  errors.submissionDate = ''
}

function validateProjectName() {
  if (!projectName.value.trim()) {
    errors.projectName = 'Project name wajib diisi'
    return false
  }
  errors.projectName = ''
  return true
}

function validateDocumentTitle() {
  if (!documentTitle.value.trim()) {
    errors.documentTitle = 'Document title wajib diisi'
    return false
  }
  errors.documentTitle = ''
  return true
}

function validateSubmittedBy() {
  if (!submittedBy.value.trim()) {
    errors.submittedBy = 'Submitted by wajib diisi'
    return false
  }
  errors.submittedBy = ''
  return true
}

function validateSubmissionDate() {
  if (!submissionDate.value.trim()) {
    errors.submissionDate = 'Submission date wajib diisi'
    return false
  }
  errors.submissionDate = ''
  return true
}

function validateForm() {
  clearErrors()
  const isValid =
    validateProjectName() &&
    validateDocumentTitle() &&
    validateSubmittedBy() &&
    validateSubmissionDate()

  return isValid
}

function addDocument() {
  if (!validateForm()) return

  emit('addDocument', {
    projectName: projectName.value.trim(),
    documentTitle: documentTitle.value.trim(),
    submittedBy: submittedBy.value.trim(),
    submissionDate: submissionDate.value.trim(),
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
    <form novalidate @submit.prevent="addDocument">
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
            class="w-full rounded-lg border bg-white/5 py-2 pr-4 pl-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#FFC107]/50 focus:ring-1 focus:ring-[#FFC107]/30"
            :class="errors.projectName ? 'border-red-500' : 'border-white/10'"
            v-model="projectName"
            @blur="validateProjectName"
            @input="errors.projectName = ''"
          />
          <p v-if="errors.projectName" class="mt-1.5 text-xs text-red-400" role="alert">
            {{ errors.projectName }}
          </p>
        </div>
        <div>
          <label for="documentTitle" class="block mb-2 text-sm font-medium text-white">Document Title</label>
          <input
            type="text"
            id="documentTitle"
            class="w-full rounded-lg border bg-white/5 py-2 pr-4 pl-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#FFC107]/50 focus:ring-1 focus:ring-[#FFC107]/30"
            :class="errors.documentTitle ? 'border-red-500' : 'border-white/10'"
            v-model="documentTitle"
            @blur="validateDocumentTitle"
            @input="errors.documentTitle = ''"
          />
          <p v-if="errors.documentTitle" class="mt-1.5 text-xs text-red-400" role="alert">
            {{ errors.documentTitle }}
          </p>
        </div>
        <div>
          <label for="submittedBy" class="block mb-2 text-sm font-medium text-white">Submitted By</label>
          <input
            type="text"
            id="submittedBy"
            class="w-full rounded-lg border bg-white/5 py-2 pr-4 pl-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#FFC107]/50 focus:ring-1 focus:ring-[#FFC107]/30"
            :class="errors.submittedBy ? 'border-red-500' : 'border-white/10'"
            v-model="submittedBy"
            @blur="validateSubmittedBy"
            @input="errors.submittedBy = ''"
          />
          <p v-if="errors.submittedBy" class="mt-1.5 text-xs text-red-400" role="alert">
            {{ errors.submittedBy }}
          </p>
        </div>
        <div>
          <label for="submissionDate" class="block mb-2 text-sm font-medium text-white">Submission Date</label>
          <input
            type="date"
            id="submissionDate"
            class="w-full rounded-lg border bg-white/5 py-2 pr-4 pl-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#FFC107]/50 focus:ring-1 focus:ring-[#FFC107]/30"
            :class="errors.submissionDate ? 'border-red-500' : 'border-white/10'"
            v-model="submissionDate"
            @blur="validateSubmissionDate"
            @input="errors.submissionDate = ''"
          />
          <p v-if="errors.submissionDate" class="mt-1.5 text-xs text-red-400" role="alert">
            {{ errors.submissionDate }}
          </p>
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
