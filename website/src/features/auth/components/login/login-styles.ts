/**
 * Login-specific presentation classes. They live with the feature so the
 * global input and form primitives stay free of page styling.
 */
export const loginInputClass =
  'h-[60px] w-full rounded-[30px] border border-transparent bg-login-field ps-[60px] pe-5 text-[15px] leading-[150%] text-brand shadow-[0_3px_9px_rgba(89,56,41,0.035)] placeholder:text-register-placeholder transition-all duration-200 hover:border-mint/50 focus:border-mint focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mint/20'

export const loginPasswordInputClass = `${loginInputClass} ps-[54px] pe-[54px]`

export const loginFieldErrorClass = 'mt-1 px-3 text-xs font-medium text-price'

export const loginPhoneIconClass =
  'pointer-events-none absolute start-6 top-1/2 -translate-y-1/2 text-register-icon'

export const loginPasswordIconClass =
  'pointer-events-none absolute start-5 top-1/2 -translate-y-1/2 text-register-icon'

export const loginStatusClass =
  'mx-auto w-full max-w-[577px] rounded-xl border border-mint/25 bg-card-mint/60 px-3 py-2 text-center text-xs leading-relaxed text-register-muted'

export const loginFocusClass =
  'rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-register-link'
