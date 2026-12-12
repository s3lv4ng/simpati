import { cookies } from 'next/headers'
import { db } from './db'
import { SESSION_COOKIE } from './auth'
import type { Role } from './constants'

export type SafeUser = {
  id: string
  nip: string
  name: string
  email: string
  role: Role | string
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

export async function getCurrentUser(): Promise<SafeUser | null> {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get(SESSION_COOKIE)?.value
    if (!token) return null

    const session = await db.session.findUnique({
      where: { token },
      include: {
        user: {
          include: {
            bidang: { select: { name: true } },
            subBidang: { select: { name: true } },
            superior: { select: { name: true } },
          },
        },
      },
    })

    if (!session) return null
    if (session.expiresAt < new Date()) {
      await db.session.delete({ where: { id: session.id } }).catch(() => {})
      return null
    }

    const u = session.user
    return {
      id: u.id,
      nip: u.nip,
      name: u.name,
      email: u.email,
      role: u.role,
      position: u.position,
      phone: u.phone,
      avatarUrl: u.avatarUrl,
      bidangId: u.bidangId,
      subBidangId: u.subBidangId,
      superiorId: u.superiorId,
      bidangName: u.bidang?.name ?? null,
      subBidangName: u.subBidang?.name ?? null,
      superiorName: u.superior?.name ?? null,
    }
  } catch {
    return null
  }
}

export async function requireUser(): Promise<SafeUser> {
  const user = await getCurrentUser()
  if (!user) throw new Error('UNAUTHORIZED')
  return user
}

export async function requireAdmin(): Promise<SafeUser> {
  const user = await requireUser()
  if (user.role !== 'ADMINISTRATOR') throw new Error('FORBIDDEN')
  return user
}
