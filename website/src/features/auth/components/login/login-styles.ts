/**
 * Login-specific presentation classes. They live with the feature so the
 * global input and form primitives stay free of page styling.
 */
export const loginInputClass =
  'h-[42px] w-full rounded-[21px] border border-transparent bg-login-field ps-[42px] pe-4 text-[11px] leading-[150%] text-brand shadow-[0_2px_6px_rgba(89,56,41,0.035)] placeholder:text-register-placeholder transition-all duration-200 hover:border-mint/50 focus:border-mint focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mint/20'

export const loginPasswordInputClass = `${loginInputClass} ps-[38px] pe-[38px]`

export const loginFieldErrorClass = 'mt-1 px-2 text-[10px] font-medium text-price'

export const loginPhoneIconClass =
  'pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-register-icon'

export const loginPasswordIconClass =
  'pointer-events-none absolute start-[14px] top-1/2 -translate-y-1/2 text-register-icon'

export const loginStatusClass =
  'mx-auto w-full max-w-[404px] rounded-xl border border-mint/25 bg-card-mint/60 px-2 py-1.5 text-center text-[10px] leading-relaxed text-register-muted'

export const loginFocusClass =
  'rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-register-link'
