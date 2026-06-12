import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { PURGE_DECOY_CLASS } from '../src/__tests__/purge-decoy.js'

const DIST_ASSETS = join(process.cwd(), 'dist', 'assets')

const REQUIRED_MARKERS = [
  'text-white',
  'bg-\\[\\#050510\\]',
  'text-\\[\\#FFC107\\]',
  'md\\:hidden',
  'md\\:block',
  'bg-emerald-500\\/15',
]

async function readBuiltCss() {
  const files = await readdir(DIST_ASSETS)
  const cssFiles = files.filter((file) => file.endsWith('.css'))

  if (cssFiles.length === 0) {
    throw new Error('No CSS files found in dist/assets. Run `npm run build` first.')
  }

  return (await Promise.all(cssFiles.map((file) => readFile(join(DIST_ASSETS, file), 'utf8')))).join('\n')
}

function assertRequiredMarkers(css) {
  const missing = REQUIRED_MARKERS.filter((marker) => !css.includes(marker))

  if (missing.length > 0) {
    throw new Error(`Built CSS is missing required utilities (purge too aggressive):\n- ${missing.join('\n- ')}`)
  }
}

function assertDecoyPurged(css) {
  if (css.includes(PURGE_DECOY_CLASS)) {
    throw new Error(`Decoy class "${PURGE_DECOY_CLASS}" found in built CSS. Tailwind purge is not excluding test-only sources.`)
  }
}

function assertReasonableSize(css) {
  const sizeKb = Buffer.byteLength(css, 'utf8') / 1024

  if (sizeKb > 80) {
    throw new Error(`Built CSS is ${sizeKb.toFixed(1)}KB, which is larger than expected for a purged build.`)
  }
}

const css = await readBuiltCss()

assertRequiredMarkers(css)
assertDecoyPurged(css)
assertReasonableSize(css)

console.log('CSS purge check passed.')
console.log(`- ${REQUIRED_MARKERS.length} required utility markers present`)
console.log(`- Decoy class excluded from bundle`)
console.log(`- Bundle size: ${(Buffer.byteLength(css, 'utf8') / 1024).toFixed(1)}KB`)
