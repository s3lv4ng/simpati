'use client'

import { useEffect, useState } from 'react'
import { useAuthStore } from '@/lib/store'
import { LoginScreen } from '@/components/login-screen'
import { AppShell } from '@/components/app-shell'
import { SetupWizard } from '@/components/setup-wizard'
import { DashboardView } from '@/components/views/dashboard-view'
import { TasksView } from '@/components/views/tasks-view'
import { BoardView } from '@/components/views/board-view'
import { TaskDetailView } from '@/components/views/task-detail-view'
import { TaskFormView } from '@/components/views/task-form-view'
import { SuratTugasView } from '@/components/views/surat-tugas-view'
import { RecurringView } from '@/components/views/recurring-view'
import { CalendarView } from '@/components/views/calendar-view'
import { ReportsView } from '@/components/views/reports-view'
import { LeaderboardView } from '@/components/views/leaderboard-view'
import { ReportPrintDialog } from '@/components/report-print-dialog'
import { NotificationsView } from '@/components/views/notifications-view'
import { AuditView } from '@/components/views/audit-view'
import { UsersView } from '@/components/views/users-view'
import { MasterDataView } from '@/components/views/master-data-view'
import { TemplatesView } from '@/components/views/templates-view'
import { SettingsView } from '@/components/views/settings-view'
import { ProfileView } from '@/components/views/profile-view'
import { Loader2 } from 'lucide-react'

export default function Home() {
  const initialized = useAuthStore((s) => s.initialized)
  const user = useAuthStore((s) => s.user)
  const init = useAuthStore((s) => s.init)
  const view = useAuthStore((s) => s.view)
  const [dbStatus, setDbStatus] = useState<'loading' | 'empty' | 'ready'>('loading')

  useEffect(() => { init() }, [init])

  useEffect(() => {
    fetch('/api/setup/status')
      .then((res) => res.json())
      .then((data) => { setDbStatus(data.isEmpty ? 'empty' : 'ready') })
      .catch(() => setDbStatus('empty'))
  }, [])

  if (dbStatus === 'empty') return <SetupWizard />

  if (dbStatus === 'loading' || !initialized) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-background">
        <img src="/logo-seruyan.png" alt="Logo BKAD Seruyan" className="w-16 h-16 rounded-2xl object-contain shadow-lg" />
        <div className="flex items-center gap-2 text-muted-foreground">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span className="text-sm">Memuat SIMPATI BKAD...</span>
        </div>
      </div>
    )
  }

  if (!user) return <LoginScreen />

  return (
    <AppShell>
      {view === 'dashboard' && <DashboardView />}
      {view === 'tasks' && <TasksView />}
      {view === 'board' && <BoardView />}
      {view === 'task-detail' && <TaskDetailView />}
      {view === 'task-form' && <TaskFormView />}
      {view === 'surat-tugas' && <SuratTugasView />}
      {view === 'recurring' && <RecurringView />}
      {view === 'calendar' && <CalendarView />}
      {view === 'reports' && <ReportsView />}
      {view === 'leaderboard' && <LeaderboardView />}
      {view === 'report-print' && <ReportPrintDialog open={true} onOpenChange={() => useAuthStore.getState().setView('reports')} type={useAuthStore.getState().reportParams?.type || 'summary'} from={useAuthStore.getState().reportParams?.from || ''} to={useAuthStore.getState().reportParams?.to || ''} bidangId={useAuthStore.getState().reportParams?.bidangId || 'all'} />}
      {view === 'notifications' && <NotificationsView />}
      {view === 'audit' && <AuditView />}
      {view === 'users' && <UsersView />}
      {view === 'master-data' && <MasterDataView />}
      {view === 'templates' && <TemplatesView />}
      {view === 'settings' && <SettingsView />}
      {view === 'profile' && <ProfileView />}
    </AppShell>
  )
}
