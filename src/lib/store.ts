'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { apiFetch } from '@/lib/api-client'

export type AppUser = {
  id: string
  nip: string
  name: string
  email: string
  role: string
  position: string | null
  phone: string | null
  avatarUrl: string | null
  bidangId: string | null
  subBidangId: string | null
  superiorId: string | null
  bidangName?: string | null
  subBidangName?: string | null
  superiorName?: string | null
}

export type ViewKey =
  | 'dashboard' | 'tasks' | 'board' | 'leaderboard' | 'task-detail' | 'task-form'
  | 'surat-tugas' | 'recurring' | 'calendar' | 'reports' | 'report-print'
  | 'notifications' | 'audit' | 'users' | 'master-data' | 'templates'
  | 'template-form' | 'settings' | 'profile'

export type QuickStats = {
  aktif: number
  selesai: number
  terlambat: number
  menungguVerifikasi: number
}

type AuthState = {
  user: AppUser | null
  loading: boolean
  initialized: boolean
  view: ViewKey
  selectedTaskId: string | null
  formTaskId: string | null
  formTemplateId: string | null
  reportParams: { type: string; from: string; to: string; bidangId: string } | null
  _notifCount: number
  _quickStats: QuickStats | null
  _yearRolloverNotice: { archivedCount: number; message: string } | null
  init: () => Promise<void>
  login: (email: string, password: string) => Promise<AppUser>
  logout: () => Promise<void>
  setView: (view: ViewKey) => void
  openTask: (taskId: string) => void
  openTaskForm: (taskId?: string) => void
  openTemplateForm: (templateId?: string) => void
  openReportPrint: (params: { type: string; from: string; to: string; bidangId: string }) => void
  setUser: (user: AppUser | null) => void
  refreshUser: () => Promise<void>
  refreshNotifCount: () => Promise<void>
  refreshQuickStats: () => Promise<void>
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      loading: false,
      initialized: false,
      view: 'dashboard',
      selectedTaskId: null,
      formTaskId: null,
      formTemplateId: null,
      reportParams: null,
      _notifCount: 0,
      _quickStats: null,
      _yearRolloverNotice: null,

      init: async () => {
        try {
          const data = await apiFetch<{ user: AppUser | null; yearRollover?: { executed: boolean; archivedCount: number; message: string } | null }>('/api/auth/me')
          set({ user: data.user, initialized: true, _yearRolloverNotice: data.yearRollover?.executed ? { archivedCount: data.yearRollover.archivedCount, message: data.yearRollover.message } : null })
          if (data.user) { get().refreshNotifCount(); get().refreshQuickStats() }
        } catch { set({ user: null, initialized: true }) }
      },

      login: async (email, password) => {
        set({ loading: true })
        try {
          const data = await apiFetch<{ user: AppUser }>('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
          set({ user: data.user, loading: false, view: 'dashboard' })
          get().refreshNotifCount(); get().refreshQuickStats()
          return data.user
        } catch (e) { set({ loading: false }); throw e }
      },

      logout: async () => {
        try { await apiFetch('/api/auth/logout', { method: 'POST' }) } catch {}
        set({ user: null, view: 'dashboard', selectedTaskId: null, _notifCount: 0, _quickStats: null })
      },

      setView: (view) => set({ view }),
      openTask: (taskId) => set({ selectedTaskId: taskId, view: 'task-detail' }),
      openTaskForm: (taskId) => set({ formTaskId: taskId || null, view: 'task-form' }),
      openTemplateForm: (templateId) => set({ formTemplateId: templateId || null, view: 'template-form' }),
      openReportPrint: (params) => set({ reportParams: params, view: 'report-print' }),
      setUser: (user) => set({ user }),

      refreshUser: async () => {
        try { const data = await apiFetch<{ user: AppUser | null }>('/api/auth/me'); set({ user: data.user }) } catch {}
      },
      refreshNotifCount: async () => {
        try { const data = await apiFetch<{ count: number }>('/api/notifications/count'); set({ _notifCount: data.count }) } catch {}
      },
      refreshQuickStats: async () => {
        try { const data = await apiFetch<{ stats: QuickStats }>('/api/dashboard/quick-stats'); set({ _quickStats: data.stats }) } catch {}
      },
    }),
    { name: 'simpati-ui', partialize: (state) => ({ view: state.view }) }
  )
)
