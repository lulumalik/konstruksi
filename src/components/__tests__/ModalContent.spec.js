import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ModalContent from '../ModalContent.vue'

const baseDocument = {
  documentId: 'DOC-2026-007',
  projectName: 'Proyek A',
  documentTitle: 'Laporan A',
  submittedBy: 'Budi',
  submissionDate: '2026-06-01',
  status: 'Under Review',
}

function mountModal(props = {}) {
  return mount(ModalContent, {
    props: {
      document: baseDocument,
      isEdit: false,
      ...props,
    },
  })
}

describe('ModalContent', () => {
  it('renders document ID as read-only display', () => {
    const wrapper = mountModal()
    const display = wrapper.get('[data-testid="document-id-display"]')

    expect(display.text()).toBe('DOC-2026-007')
    expect(wrapper.find('#documentId input').exists()).toBe(false)
    expect(wrapper.find('input#documentId').exists()).toBe(false)
  })

  it('shows add mode title and submit label by default', () => {
    const wrapper = mountModal()
    expect(wrapper.text()).toContain('Add Document')
    expect(wrapper.get('button[type="submit"]').text()).toBe('Add Document')
  })

  it('shows edit mode title and submit label when isEdit is true', () => {
    const wrapper = mountModal({ isEdit: true })
    expect(wrapper.text()).toContain('Edit Document')
    expect(wrapper.get('button[type="submit"]').text()).toBe('Simpan Perubahan')
  })

  it('emits addDocument without documentId on submit', async () => {
    const wrapper = mountModal({
      document: {
        ...baseDocument,
        projectName: '',
        documentTitle: '',
        submittedBy: '',
        submissionDate: '',
      },
    })

    await wrapper.get('#projectName').setValue('Tower B')
    await wrapper.get('#documentTitle').setValue('Gambar Arsitektur')
    await wrapper.get('#submittedBy').setValue('Ani')
    await wrapper.get('#submissionDate').setValue('2026-06-11')
    await wrapper.get('#status').setValue('Approved')
    await wrapper.get('form').trigger('submit.prevent')

    expect(wrapper.emitted('addDocument')).toHaveLength(1)
    expect(wrapper.emitted('addDocument')[0][0]).toEqual({
      projectName: 'Tower B',
      documentTitle: 'Gambar Arsitektur',
      submittedBy: 'Ani',
      submissionDate: '2026-06-11',
      status: 'Approved',
    })
    expect(wrapper.emitted('addDocument')[0][0]).not.toHaveProperty('documentId')
  })

  it('emits closeModal when cancel is clicked', async () => {
    const wrapper = mountModal()
    await wrapper.get('button[type="button"]').trigger('click')
    expect(wrapper.emitted('closeModal')).toHaveLength(1)
  })
})
