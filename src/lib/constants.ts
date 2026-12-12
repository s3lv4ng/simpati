// Konstanta & helper untuk SIMPATI BKAD

export type Role =
  | 'ADMINISTRATOR'
  | 'KEPALA_BKAD'
  | 'SEKRETARIS'
  | 'KEPALA_BIDANG'
  | 'KEPALA_SUB_BIDANG'
  | 'JFT'
  | 'STAF'

export type TaskStatus =
  | 'DRAFT' | 'MENUNGGU_PERSETUJUAN' | 'DITUGASKAN' | 'DITERIMA' | 'DALAM_PROSES'
  | 'DITUNDA' | 'REVISI' | 'MENUNGGU_VERIFIKASI' | 'SELESAI' | 'DITOLAK' | 'DIBATALKAN'

export type Priority = 'RENDAH' | 'SEDANG' | 'TINGGI' | 'MENDESAK'
export type Difficulty = 'MUDAH' | 'SEDANG' | 'SULIT' | 'SANGAT_SULIT'

export const ROLE_LABELS: Record<Role, string> = {
  ADMINISTRATOR: 'Administrator',
  KEPALA_BKAD: 'Kepala BKAD',
  SEKRETARIS: 'Sekretaris',
  KEPALA_BIDANG: 'Kepala Bidang',
  KEPALA_SUB_BIDANG: 'Kepala Sub Bidang',
  JFT: 'Jabatan Fungsional Tertentu',
  STAF: 'Staf / Pegawai',
}

export const ROLE_SHORT: Record<Role, string> = {
  ADMINISTRATOR: 'Admin', KEPALA_BKAD: 'Kabkab', SEKRETARIS: 'Sekre',
  KEPALA_BIDANG: 'Kabid', KEPALA_SUB_BIDANG: 'Kasub', JFT: 'JFT', STAF: 'Staf',
}

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  DRAFT: 'Draft', MENUNGGU_PERSETUJUAN: 'Menunggu Persetujuan', DITUGASKAN: 'Ditugaskan',
  DITERIMA: 'Diterima', DALAM_PROSES: 'Dalam Proses', DITUNDA: 'Ditunda',
  REVISI: 'Revisi', MENUNGGU_VERIFIKASI: 'Menunggu Verifikasi', SELESAI: 'Selesai',
  DITOLAK: 'Ditolak', DIBATALKAN: 'Dibatalkan',
}

export const TASK_STATUS_COLORS: Record<TaskStatus, string> = {
  DRAFT: 'bg-muted text-muted-foreground border-border',
  MENUNGGU_PERSETUJUAN: 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
  DITUGASKAN: 'bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
  DITERIMA: 'bg-cyan-100 text-cyan-800 border-cyan-300 dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-800',
  DALAM_PROSES: 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800',
  DITUNDA: 'bg-gray-200 text-gray-700 border-gray-300 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700',
  REVISI: 'bg-orange-100 text-orange-800 border-orange-300 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-800',
  MENUNGGU_VERIFIKASI: 'bg-violet-100 text-violet-800 border-violet-300 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800',
  SELESAI: 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
  DITOLAK: 'bg-red-100 text-red-800 border-red-300 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800',
  DIBATALKAN: 'bg-zinc-200 text-zinc-600 border-zinc-300 dark:bg-zinc-800 dark:text-zinc-400 dark:border-zinc-700',
}

export const PRIORITY_LABELS: Record<Priority, string> = {
  RENDAH: 'Rendah', SEDANG: 'Sedang', TINGGI: 'Tinggi', MENDESAK: 'Mendesak',
}

export const PRIORITY_COLORS: Record<Priority, string> = {
  RENDAH: 'bg-gray-100 text-gray-700 border-gray-300 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700',
  SEDANG: 'bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-950/60 dark:text-yellow-300 dark:border-yellow-800',
  TINGGI: 'bg-orange-100 text-orange-800 border-orange-300 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-800',
  MENDESAK: 'bg-red-100 text-red-800 border-red-300 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800',
}

export const PRIORITY_ORDER: Record<Priority, number> = {
  MENDESAK: 0, TINGGI: 1, SEDANG: 2, RENDAH: 3,
}

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  MUDAH: 'Mudah', SEDANG: 'Sedang', SULIT: 'Sulit', SANGAT_SULIT: 'Sangat Sulit',
}

export const ACTIVE_STATUSES: TaskStatus[] = [
  'DITUGASKAN', 'DITERIMA', 'DALAM_PROSES', 'DITUNDA', 'REVISI', 'MENUNGGU_VERIFIKASI', 'MENUNGGU_PERSETUJUAN',
]
export const COMPLETED_STATUSES: TaskStatus[] = ['SELESAI']
export const FAILED_STATUSES: TaskStatus[] = ['DITOLAK', 'DIBATALKAN']

export const SUPERIOR_ROLES: Role[] = ['ADMINISTRATOR', 'KEPALA_BKAD', 'SEKRETARIS', 'KEPALA_BIDANG', 'KEPALA_SUB_BIDANG']

export function isSuperior(role: string): boolean {
  return SUPERIOR_ROLES.includes(role as Role)
}
export function isAdmin(role: string): boolean {
  return role === 'ADMINISTRATOR'
}

const BULAN_ID = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
const HARI_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']

export function formatTanggal(date: Date | string | null | undefined, withDay = false): string {
  if (!date) return '-'
  const d = typeof date === 'string' ? new Date(date) : date
  if (isNaN(d.getTime())) return '-'
  const tgl = d.getDate()
  const bln = BULAN_ID[d.getMonth()]
  const thn = d.getFullYear()
  if (withDay) return `${HARI_ID[d.getDay()]}, ${tgl} ${bln} ${thn}`
  return `${tgl} ${bln} ${thn}`
}

export function formatTanggalSingkat(date: Date | string | null | undefined): string {
  if (!date) return '-'
  const d = typeof date === 'string' ? new Date(date) : date
  if (isNaN(d.getTime())) return '-'
  const tgl = String(d.getDate()).padStart(2, '0')
  const bln = String(d.getMonth() + 1).padStart(2, '0')
  return `${tgl}/${bln}/${d.getFullYear()}`
}

export function formatWaktu(date: Date | string | null | undefined): string {
  if (!date) return '-'
  const d = typeof date === 'string' ? new Date(date) : date
  if (isNaN(d.getTime())) return '-'
  const jam = String(d.getHours()).padStart(2, '0')
  const menit = String(d.getMinutes()).padStart(2, '0')
  return `${formatTanggalSingkat(d)} ${jam}:${menit}`
}

export function formatWaktuRelatif(date: Date | string | null | undefined): string {
  if (!date) return '-'
  const d = typeof date === 'string' ? new Date(date) : date
  if (isNaN(d.getTime())) return '-'
  const diff = Date.now() - d.getTime()
  const detik = Math.floor(diff / 1000)
  const menit = Math.floor(detik / 60)
  const jam = Math.floor(menit / 60)
  const hari = Math.floor(jam / 24)
  if (detik < 60) return 'baru saja'
  if (menit < 60) return `${menit} menit lalu`
  if (jam < 24) return `${jam} jam lalu`
  if (hari < 7) return `${hari} hari lalu`
  return formatTanggalSingkat(d)
}

export function sisaHari(deadline: Date | string | null | undefined): number | null {
  if (!deadline) return null
  const d = typeof deadline === 'string' ? new Date(deadline) : deadline
  if (isNaN(d.getTime())) return null
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const target = new Date(d)
  target.setHours(0, 0, 0, 0)
  return Math.round((target.getTime() - now.getTime()) / 86400000)
}

export function formatSisaHari(deadline: Date | string | null | undefined): string {
  const sisa = sisaHari(deadline)
  if (sisa === null) return 'Tanpa tenggat'
  if (sisa < 0) return `Terlambat ${Math.abs(sisa)} hari`
  if (sisa === 0) return 'Hari ini'
  if (sisa === 1) return 'Besok'
  return `${sisa} hari lagi`
}

export function inisialNama(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function nextTaskNumber(currentMax: number, year = new Date().getFullYear()): string {
  return `TGS-${year}-${String(currentMax + 1).padStart(4, '0')}`
}

export const KATEGORI_TUGAS = [
  'Pelaporan', 'Rekrutmen', 'Pengembangan', 'Database', 'Absensi', 'Karir',
  'Audit', 'SOP', 'Sistem Informasi', 'Arsip', 'Sosialisasi', 'Administrasi', 'Lainnya',
] as const

export function parseTags(tags: string | string[] | null | undefined): string[] {
  if (!tags) return []
  if (Array.isArray(tags)) return tags.filter(Boolean)
  try {
    const parsed = JSON.parse(tags)
    return Array.isArray(parsed) ? parsed.filter(Boolean) : []
  } catch {
    return tags.split(',').map((t) => t.trim()).filter(Boolean)
  }
}

export const COMMON_TAGS = [
  'urgent', 'SKP', 'audit', 'reguler', 'tahunan',
  'bulanan', 'prioritas', 'koordinasi', 'dokumen', 'data',
] as const

export type TaskHealth = {
  score: number
  level: 'sehat' | 'peringatan' | 'risiko' | 'kritis'
  color: string
  bg: string
  label: string
  reasons: string[]
}

export function calculateTaskHealth(task: {
  status: string
  progress: number
  targetDate: string | null
  assignedAt: string
  startedAt?: string | null
}): TaskHealth {
  const reasons: string[] = []
  let score = 100
  const now = new Date()

  if (task.status === 'SELESAI') {
    return { score: 100, level: 'sehat', color: 'text-emerald-600', bg: 'bg-emerald-100 dark:bg-emerald-950/60', label: 'Sehat', reasons: ['Tugas selesai'] }
  }
  if (task.status === 'DIBATALKAN' || task.status === 'DITOLAK') {
    return { score: 0, level: 'kritis', color: 'text-zinc-600', bg: 'bg-zinc-200 dark:bg-zinc-800', label: 'Nonaktif', reasons: ['Tugas dibatalkan/ditolak'] }
  }

  if (task.targetDate) {
    const target = new Date(task.targetDate)
    const sisa = Math.round((target.getTime() - now.getTime()) / 86400000)
    if (sisa < 0) { score -= 50; reasons.push(`Terlambat ${Math.abs(sisa)} hari`) }
    else if (sisa === 0) { score -= 30; reasons.push('Jatuh tempo hari ini') }
    else if (sisa <= 1) { score -= 20; reasons.push(`Hanya ${sisa} hari tersisa`) }
    else if (sisa <= 3) { score -= 10; reasons.push(`${sisa} hari tersisa`) }
  }

  const assigned = new Date(task.assignedAt)
  const elapsedDays = Math.max(0, Math.round((now.getTime() - assigned.getTime()) / 86400000))
  if (task.targetDate) {
    const target = new Date(task.targetDate)
    const totalDays = Math.max(1, Math.round((target.getTime() - assigned.getTime()) / 86400000))
    const expectedProgress = Math.min(100, Math.round((elapsedDays / totalDays) * 100))
    const progressGap = expectedProgress - task.progress
    if (progressGap > 30) { score -= 25; reasons.push(`Progres tertinggal ${progressGap}% dari jadwal`) }
    else if (progressGap > 15) { score -= 12; reasons.push(`Progres sedikit tertinggal`) }
  }

  if (task.status === 'DITUGASKAN' && elapsedDays > 2) {
    score -= 15
    reasons.push('Belum diterima/dimulai')
  }

  score = Math.max(0, Math.min(100, score))

  let level: TaskHealth['level']
  let color: string
  let bg: string
  let label: string
  if (score >= 75) { level = 'sehat'; color = 'text-emerald-600'; bg = 'bg-emerald-100 dark:bg-emerald-950/60'; label = 'Sehat' }
  else if (score >= 50) { level = 'peringatan'; color = 'text-amber-600'; bg = 'bg-amber-100 dark:bg-amber-950/60'; label = 'Peringatan' }
  else if (score >= 25) { level = 'risiko'; color = 'text-orange-600'; bg = 'bg-orange-100 dark:bg-orange-950/60'; label = 'Risiko' }
  else { level = 'kritis'; color = 'text-red-600'; bg = 'bg-red-100 dark:bg-red-950/60'; label = 'Kritis' }

  return { score, level, color, bg, label, reasons: reasons.length > 0 ? reasons : ['Tugas dalam progres normal'] }
}
