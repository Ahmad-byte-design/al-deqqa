export interface ContactMethod {
  id: string
  href: string
}

/**
 * TODO(product): fill from verified platform configuration once real contact
 * details are provided. Never invent a phone number, WhatsApp link or email.
 * The contact page shows an honest empty state while this list is empty.
 */
export const contactMethods: ContactMethod[] = []
