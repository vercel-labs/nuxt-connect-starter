import type { H3Event } from 'h3'

const COOKIE_NAME = 'connect_user_id'
const MAX_AGE = 60 * 60 * 24 * 365

export function getConnectUserId(event: H3Event): string {
  const existing = getCookie(event, COOKIE_NAME)

  if (existing) {
    return existing
  }

  const userId = `user_${crypto.randomUUID()}`

  setCookie(event, COOKIE_NAME, userId, {
    httpOnly: true,
    sameSite: 'lax',
    secure: !import.meta.dev,
    maxAge: MAX_AGE,
    path: '/',
  })

  return userId
}
