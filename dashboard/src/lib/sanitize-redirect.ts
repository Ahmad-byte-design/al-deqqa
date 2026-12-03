/**
 * Sanitize redirect parameter to prevent open redirects
 * Only accept paths that start with a single `/`
 * Reject: `//`, `http:`, `javascript:`, backslashes, `/\`
 */
export function sanitizeRedirect(redirect: unknown): string {
  if (typeof redirect !== 'string' || !redirect) {
    return '/'
  }

  // Reject anything that doesn't start with exactly one `/`
  if (!redirect.startsWith('/') || redirect.startsWith('//')) {
    return '/'
  }

  // Reject backslashes
  if (redirect.includes('\\')) {
    return '/'
  }

  // Extract the path part before query string or hash
  const beforeQueryOrHash = redirect.split(/[?#]/)[0]

  // Reject URLs with protocols in the path (before query/hash)
  // Allow `:` only inside query string or hash
  if (beforeQueryOrHash.includes(':')) {
    return '/'
  }

  return redirect
}

