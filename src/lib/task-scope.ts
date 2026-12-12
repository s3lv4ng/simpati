import { db } from './db'
import type { SafeUser } from './session'

export async function buildTaskScope(user: SafeUser): Promise<Record<string, unknown>> {
  const teamTaskRows = await db.taskAssignee.findMany({ where: { userId: user.id }, select: { taskId: true } })
  const teamTaskIds = teamTaskRows.map((r) => r.taskId)

  switch (user.role) {
    case 'ADMINISTRATOR':
    case 'KEPALA_BKAD':
      return {}

    case 'SEKRETARIS': {
      const l1 = await db.user.findMany({ where: { superiorId: user.id }, select: { id: true } })
      const l1Ids = l1.map((u) => u.id)
      const l2 = await db.user.findMany({ where: { superiorId: { in: l1Ids } }, select: { id: true } })
      const subordinateIds = [...l1Ids, ...l2.map((u) => u.id)]
      return {
        OR: [
          { assignerId: user.id }, { assigneeId: user.id },
          { assigneeId: { in: subordinateIds } }, { assignerId: { in: subordinateIds } },
          ...(teamTaskIds.length > 0 ? [{ id: { in: teamTaskIds } }] : []),
        ],
      }
    }

    case 'KEPALA_BIDANG': {
      return {
        OR: [
          { assignerId: user.id }, { assigneeId: user.id }, { bidangId: user.bidangId },
          ...(teamTaskIds.length > 0 ? [{ id: { in: teamTaskIds } }] : []),
        ],
      }
    }

    case 'KEPALA_SUB_BIDANG': {
      return {
        OR: [
          { assignerId: user.id }, { assigneeId: user.id }, { subBidangId: user.subBidangId },
          ...(teamTaskIds.length > 0 ? [{ id: { in: teamTaskIds } }] : []),
        ],
      }
    }

    case 'JFT':
    case 'STAF':
    default: {
      return {
        OR: [
          { assigneeId: user.id }, { assignerId: user.id },
          ...(teamTaskIds.length > 0 ? [{ id: { in: teamTaskIds } }] : []),
        ],
      }
    }
  }
}

export async function buildSuperiorScope(user: SafeUser): Promise<Record<string, unknown>> {
  switch (user.role) {
    case 'ADMINISTRATOR':
    case 'KEPALA_BKAD':
      return {}
    case 'SEKRETARIS': {
      const l1 = await db.user.findMany({ where: { superiorId: user.id }, select: { id: true } })
      const l1Ids = l1.map((u) => u.id)
      const l2 = await db.user.findMany({ where: { superiorId: { in: l1Ids } }, select: { id: true } })
      const subordinateIds = [...l1Ids, ...l2.map((u) => u.id)]
      return { OR: [{ assignerId: user.id }, { assigneeId: { in: subordinateIds } }] }
    }
    case 'KEPALA_BIDANG':
      return { OR: [{ assignerId: user.id }, { bidangId: user.bidangId }] }
    case 'KEPALA_SUB_BIDANG':
      return { OR: [{ assignerId: user.id }, { subBidangId: user.subBidangId }] }
    default:
      return { assignerId: user.id }
  }
}

export async function isTeamMember(userId: string, taskId: string): Promise<boolean> {
  const count = await db.taskAssignee.count({ where: { taskId, userId } })
  return count > 0
}
