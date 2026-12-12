// Helper tulis berkas ke folder public/ dengan penanganan filesystem read-only.
// Pada hosting serverless seperti Vercel, filesystem runtime bersifat read-only —
// upload ke public/ tidak mungkin persist. Helper ini mendeteksi kondisi tersebut
// sehingga API mengembalikan pesan yang jelas (bukan error generik).

import { mkdirSync, writeFileSync } from 'fs'
import path from 'path'

const PUBLIC_DIR = path.join(process.cwd(), 'public')

export function isReadOnlyFsError(e: unknown): boolean {
  const err = e as NodeJS.ErrnoException
  const code = err?.code ?? ''
  if (['EROFS', 'EACCES', 'EPERM', 'ENOTDIR'].includes(code)) return true
  const msg = String((err as Error)?.message ?? '')
  return /read-only|readonly|EROFS/i.test(msg)
}

export type WriteResult = { ok: true } | { ok: false; readOnly: boolean }

export function writePublicFile(relPath: string, buffer: Buffer): WriteResult {
  try {
    const abs = path.join(PUBLIC_DIR, relPath)
    mkdirSync(path.dirname(abs), { recursive: true })
    writeFileSync(abs, buffer)
    return { ok: true }
  } catch (e) {
    if (isReadOnlyFsError(e)) return { ok: false, readOnly: true }
    throw e
  }
}

export const HOSTING_UPLOAD_ERROR =
  'Upload berkas tidak didukung pada hosting ini (filesystem server bersifat read-only, mis. Vercel). ' +
  'Logo, tanda tangan, dan avatar yang diunggah perlu disimpan pada penyimpanan persisten atau database.'
