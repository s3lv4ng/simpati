import { db } from './db'
import type { SafeUser } from './session'

type AuditInput = {
  userId?: string
  action: string
  entityType?: string
  entityId?: string
  taskId?: string
  description: string
  metadata?: Record<string, unknown>
  ipAddress?: string
}

export async function logAudit(input: AuditInput) {
  try {
    await db.auditLog.create({
      data: {
        userId: input.userId ?? null,
        action: input.action,
        entityType: input.entityType ?? null,
        entityId: input.entityId ?? null,
        taskId: input.taskId ?? null,
        description: input.description,
        metadata: input.metadata ? JSON.stringify(input.metadata) : null,
        ipAddress: input.ipAddress ?? null,
      },
    })
  } catch (e) {
    console.error('Gagal mencatat audit log:', e)
  }
}

type NotifInput = {
  userId: string
  taskId?: string
  type: string
  title: string
  message: string
}

export async function createNotification(input: NotifInput) {
  try {
    await db.notification.create({
      data: {
        userId: input.userId,
        taskId: input.taskId ?? null,
        type: input.type,
        title: input.title,
        message: input.message,
      },
    })
  } catch (e) {
    console.error('Gagal membuat notifikasi:', e)
  }
}

export async function notifySuperior(user: SafeUser, input: Omit<NotifInput, 'userId'>) {
  if (user.superiorId) {
    await createNotification({ ...input, userId: user.superiorId })
  }
}
