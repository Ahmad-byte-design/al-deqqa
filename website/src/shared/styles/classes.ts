/** Reusable Tailwind utility recipes. Keep directional spacing logical for RTL. */

export const brandClass = 'whitespace-nowrap text-lg font-bold'

export const buttonBase =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-transparent px-5 py-2 text-center text-sm font-semibold transition-colors duration-150 active:translate-y-px'

export const buttonPrimary = `${buttonBase} bg-primary text-primary-contrast hover:bg-text hover:text-bg`

export const buttonSecondary = `${buttonBase} border-primary text-primary hover:bg-primary hover:text-primary-contrast`

export const buttonText = `${buttonBase} px-0 text-primary hover:bg-transparent hover:underline hover:underline-offset-4`

export const heroButtonPrimary = `${buttonBase} bg-primary-contrast text-primary hover:bg-surface-muted hover:text-text focus-visible:outline-primary-contrast`

export const heroButtonSecondary = `${buttonBase} border-current text-primary-contrast hover:bg-primary-contrast hover:text-primary focus-visible:outline-primary-contrast`

export const publicAction =
  'inline-flex min-h-11 items-center justify-center gap-1 rounded-md border border-border px-3 py-1.5 text-sm whitespace-nowrap hover:text-text'

export const publicActionAccount = `${publicAction} border-transparent text-text-muted hover:underline hover:underline-offset-4`

export const publicActionLoading =
  'inline-flex min-h-11 min-w-[6.5rem] items-center text-sm text-text-muted'

export const pageSection = 'mx-auto grid w-full max-w-6xl justify-items-start gap-4 px-5 py-6'

export const pageNote = 'max-w-[62ch] border-s-4 border-border bg-surface px-4 py-3 text-sm text-text-muted'

export const sectionHeading = 'mb-5 text-2xl'

export const navLinkClass =
  'inline-flex min-h-11 items-center border-b-2 border-transparent py-1 text-text-muted hover:text-text'

export const activeNavLinkClass = 'border-primary text-primary'

export const footerLinkClass =
  'inline-flex min-h-9 items-center text-sm text-text-muted hover:text-text hover:underline hover:underline-offset-4'

export const carouselButtonClass =
  'inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-text hover:border-text'

export const appShellClass = 'flex min-h-screen flex-col'

export const appMainClass = 'flex-1 p-6'

export const dashboardShellClass = 'flex min-h-screen flex-col md:flex-row'

export const dashboardSidebarClass =
  'flex w-full flex-col gap-6 border-b border-border bg-surface p-6 md:w-[min(18rem,100%)] md:border-e md:border-b-0'

export const dashboardNavClass = 'flex flex-wrap gap-4'

export const dashboardContentClass = 'flex min-w-0 flex-1 flex-col'

export const dashboardHeaderClass = 'border-b border-border bg-surface px-6 py-4'

export const publicHeaderClass = 'sticky top-0 z-40 border-b border-border bg-bg'

export const publicHeaderInnerClass =
  'mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-5 py-3'

export const publicNavClass = 'hidden flex-wrap items-center gap-2 lg:flex lg:gap-4'

export const publicHeaderActionsClass = 'hidden items-center gap-2 lg:flex lg:ms-auto'

export const publicMenuButtonClass =
  'inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-text lg:hidden'

export const publicMobileNavClass =
  'flex flex-col gap-1 border-b border-border bg-surface px-5 py-3 lg:hidden'

export const publicMobileNavActionsClass = 'mt-2 flex flex-col gap-2 border-t border-border pt-3'

export const footerClass = 'border-t border-border bg-surface'

export const footerInnerClass =
  'mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]'

export const footerBrandClass = 'flex flex-col gap-2'

export const footerGroupClass = 'flex flex-col items-start gap-1'

export const footerHeadingClass = 'mb-1 text-sm font-bold'

export const footerCreditsClass = 'mx-auto max-w-6xl px-5 pb-4 text-xs text-text-muted'

export const footerCopyrightClass =
  'mx-auto max-w-6xl border-t border-border px-5 py-4 text-xs text-text-muted'

export const contactMethodsClass = 'flex flex-wrap gap-3'

export const homeActionsClass = 'flex flex-wrap items-center gap-3'
