// Small id/time/crypto helpers used across the data layer.

export function newId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  // Fallback for older WebViews.
  return 'id-' + Math.random().toString(36).slice(2) + Date.now().toString(36)
}

export function nowIso(): string {
  return new Date().toISOString()
}

/** Whole-years age from an ISO date of birth, as of `at` (default now). */
export function ageFromDob(dob: string, at: Date = new Date()): number {
  const birth = new Date(dob)
  let age = at.getFullYear() - birth.getFullYear()
  const m = at.getMonth() - birth.getMonth()
  if (m < 0 || (m === 0 && at.getDate() < birth.getDate())) age--
  return age
}

/**
 * Derive a PIN hash using PBKDF2 (Web Crypto). The member/user id is used as
 * the salt so identical PINs across users produce different hashes. Returns a
 * hex string. Never store or log the raw PIN.
 */
export async function hashPin(pin: string, salt: string): Promise<string> {
  const enc = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, [
    'deriveBits',
  ])
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: enc.encode(salt), iterations: 100_000, hash: 'SHA-256' },
    key,
    256,
  )
  return [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, '0')).join('')
}
