import {
  buttonVariantContact,
  buttonVariantContinue,
  buttonVariantLogin,
  buttonVariantLoginSocial,
  buttonVariantOutline,
  buttonVariantOutlineTinted,
  buttonVariantPrimary,
  buttonVariantPrimaryCompact,
  buttonVariantRegister,
  buttonVariantRegisterSocial,
  buttonVariantSecondary,
  buttonVariantSecondaryCompact,
  buttonVariantWhatsapp,
} from '@/shared/styles/classes'

/** Button styles recovered from the shared button set and the packages/register/login/contact pages. */
export const buttonVariants = [
  'primary',
  'secondary',
  'outline',
  'outlineTinted',
  'primaryCompact',
  'secondaryCompact',
  'continue',
  'register',
  'registerSocial',
  'login',
  'loginSocial',
  'contact',
  'whatsapp',
] as const

export type ButtonVariant = (typeof buttonVariants)[number]

export const buttonVariantClasses: Record<ButtonVariant, string> = {
  primary: buttonVariantPrimary,
  secondary: buttonVariantSecondary,
  outline: buttonVariantOutline,
  outlineTinted: buttonVariantOutlineTinted,
  primaryCompact: buttonVariantPrimaryCompact,
  secondaryCompact: buttonVariantSecondaryCompact,
  continue: buttonVariantContinue,
  register: buttonVariantRegister,
  registerSocial: buttonVariantRegisterSocial,
  login: buttonVariantLogin,
  loginSocial: buttonVariantLoginSocial,
  contact: buttonVariantContact,
  whatsapp: buttonVariantWhatsapp,
}
