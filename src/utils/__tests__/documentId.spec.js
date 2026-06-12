import { describe, it, expect } from 'vitest'
import { generateNextDocumentId } from '../documentId'

describe('generateNextDocumentId', () => {
  it('returns first ID for empty list in given year', () => {
    expect(generateNextDocumentId([], 2026)).toBe('DOC-2026-001')
  })

  it('increments from highest number in the same year', () => {
    const documents = [
      { documentId: 'DOC-2026-001' },
      { documentId: 'DOC-2026-003' },
      { documentId: 'DOC-2025-099' },
    ]
    expect(generateNextDocumentId(documents, 2026)).toBe('DOC-2026-004')
  })

  it('ignores IDs from other years when calculating next', () => {
    const documents = [{ documentId: 'DOC-2024-006' }]
    expect(generateNextDocumentId(documents, 2026)).toBe('DOC-2026-001')
  })

  it('pads sequence number to three digits', () => {
    const documents = [{ documentId: 'DOC-2026-009' }]
    expect(generateNextDocumentId(documents, 2026)).toBe('DOC-2026-010')
  })
})
