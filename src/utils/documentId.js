const DOC_ID_PATTERN = /^DOC-(\d{4})-(\d+)$/

export function generateNextDocumentId(documents, year = new Date().getFullYear()) {
  const prefix = `DOC-${year}-`
  let maxNum = 0

  for (const doc of documents) {
    const match = doc.documentId?.match(DOC_ID_PATTERN)
    if (match && Number(match[1]) === year) {
      maxNum = Math.max(maxNum, Number(match[2]))
    }
  }

  return `${prefix}${String(maxNum + 1).padStart(3, '0')}`
}
