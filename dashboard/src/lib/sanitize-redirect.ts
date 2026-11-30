/**
 * Sanitize redirect parameter to prevent open redirects
 * Only accept paths that start with a single `/`
 */
export function sanitizeRedirect(redirect: unknown): string {
  if (typeof redirect !== 'string' || !redirect) {
    return '/'
  }

  // Reject anything that doesn't start with exactly one `/`
  if (!redirect.startsWith('/') || redirect.startsWith('//')) {
    return '/'
  }

  // Reject URLs with protocols
  if (redirect.includes(':')) {
    return '/'
  }

  return redirect
}
