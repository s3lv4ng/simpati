import { randomBytes, scryptSync } from 'crypto'

const SESSION_COOKIE = 'simpati_session'
const SESSION_DURATION_MS = 1000 * 60 * 60 * 24 * 7 // 7 hari

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex')
  const hash = scryptSync(password, salt, 64).toString('hex')
  return `${salt}:${hash}`
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(':')
  if (!salt || !hash) return false
  const testHash = scryptSync(password, salt, 64).toString('hex')
  return testHash === hash
}

export function generateToken(): string {
  return randomBytes(32).toString('hex')
}

export function createSessionExpiry(): Date {
  return new Date(Date.now() + SESSION_DURATION_MS)
}

export { SESSION_COOKIE, SESSION_DURATION_MS }
