const ARABIC_SCRIPT_PATTERN = /[\u0600-\u06FF]/

export function isArabicText(value: string): boolean {
  return ARABIC_SCRIPT_PATTERN.test(value)
}

/**
 * Backend catalogs are seeded in one language at a time. Prefer a live value
 * only when it matches the active locale; otherwise keep the existing
 * translated design copy so the UI language never changes unexpectedly.
 */
export function localizedBackendText(
  locale: string | undefined,
  translated: string,
  backendValue?: string | null,
): string {
  if (!backendValue) return translated

  const wantsArabic = locale?.toLowerCase().startsWith('ar') ?? false
  return isArabicText(backendValue) === wantsArabic ? backendValue : translated
}
