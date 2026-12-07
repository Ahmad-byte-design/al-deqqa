/** Reusable Tailwind utility recipes. Keep directional spacing logical for RTL. */

export const brandClass = 'whitespace-nowrap text-lg font-bold'

export const buttonBase =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-transparent px-5 py-2 text-center text-sm font-semibold transition-colors duration-150 active:translate-y-px'

export const buttonPrimary = `${buttonBase} rounded-2xl border-event-option-border bg-event-heading text-white hover:bg-brand-deep`

export const buttonSecondary = `${buttonBase} rounded-2xl border-event-option-border bg-white text-event-heading hover:bg-event-canvas`

export const buttonText = `${buttonBase} px-0 text-primary hover:bg-transparent hover:underline hover:underline-offset-4`

export const heroButtonPrimary = `${buttonBase} bg-primary-contrast text-primary hover:bg-surface-muted hover:text-text focus-visible:outline-primary-contrast`

export const heroButtonSecondary = `${buttonBase} border-current text-primary-contrast hover:bg-primary-contrast hover:text-primary focus-visible:outline-primary-contrast`

/* Figma button styles: event wizard, home, header and shared calls to action. */
const figmaButtonBase =
  'inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl border border-transparent px-5 font-sans leading-normal transition-colors duration-150 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60 hover:text-white'

export const buttonVariantPrimary = `${figmaButtonBase} h-14 min-w-[256px] bg-event-heading px-6 text-[18px] font-bold text-white hover:bg-brand-deep focus-visible:outline-event-heading`

export const buttonVariantSecondary = `${figmaButtonBase} h-14 min-w-[256px] border-event-option-border bg-white px-6 text-[18px] font-medium text-event-heading hover:bg-event-canvas focus-visible:outline-event-heading`

export const buttonVariantOutline = `${figmaButtonBase} h-14 min-w-[172px] border-event-option-border bg-white text-[18px] font-medium text-event-heading hover:bg-event-canvas focus-visible:outline-event-heading`

export const buttonVariantOutlineTinted = `${figmaButtonBase} h-14 min-w-[172px] border-event-option-border bg-event-canvas text-[18px] font-medium text-event-heading hover:bg-white focus-visible:outline-event-heading`

/* Figma home hero and panel buttons (nodes 3:3 hero / 389:14 / 234:...). */
export const buttonVariantHeroOutline = `${figmaButtonBase} h-[47px] min-w-[172px] rounded-[15px] border-white/80 bg-transparent px-5 text-[18px] font-normal tracking-[0.03em] text-white hover:bg-white/10 focus-visible:outline-white`

export const buttonVariantHeroPrimary = `${figmaButtonBase} h-[47px] min-w-[204px] rounded-[15px] border-mint bg-mint px-5 text-[18px] font-normal tracking-[0.03em] text-white hover:bg-mint-light focus-visible:outline-mint`

export const buttonVariantPanelOutline = `${figmaButtonBase} h-[46px] min-w-[184px] rounded-[12px] border-white bg-transparent px-4 text-[18px] font-normal tracking-[0.03em] text-white hover:bg-white/10 focus-visible:outline-white`

export const buttonVariantBannerOutline = `${figmaButtonBase} h-[46px] min-w-[184px] rounded-[12px] border-brand bg-transparent px-4 text-[18px] font-normal tracking-[0.03em] text-brand hover:bg-brand/5 focus-visible:outline-brand`

export const buttonVariantPrimaryCompact = `${figmaButtonBase} h-11 min-w-[167px] rounded-[15px] bg-mint px-3 text-[18px] font-normal tracking-[0.03em] text-white hover:bg-mint-light focus-visible:outline-mint`

export const buttonVariantSecondaryCompact = `${figmaButtonBase} h-11 min-w-[106px] rounded-[15px] bg-transparent px-3 text-[18px] font-normal tracking-[0.03em] text-brand hover:bg-brand/5 focus-visible:outline-brand`

export const buttonVariantContinue = `${figmaButtonBase} h-14 min-w-[256px] bg-event-heading px-6 text-[18px] font-bold text-white hover:bg-brand-deep focus-visible:outline-event-heading`

/* Figma register frame (node 317:2097). */
const registerButtonBase =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-transparent font-sans transition-colors duration-150 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60'

export const buttonVariantRegister = `${registerButtonBase} h-[43px] w-full bg-register-heading px-4 text-[12px] font-bold leading-none text-register-on-dark shadow-[0_4px_10px_rgba(21,91,101,0.15)] hover:bg-brand-deep focus-visible:outline-register-heading`

export const buttonVariantRegisterSocial = `${registerButtonBase} h-[41px] w-[167px] max-w-full bg-white px-2 text-[10px] font-medium leading-tight text-brand hover:bg-register-canvas focus-visible:outline-brand`

/* Figma login frame (node 318:609). */
export const buttonVariantLogin = buttonVariantRegister

export const buttonVariantLoginSocial = `${registerButtonBase} h-[41px] w-[167px] max-w-full border-transparent bg-login-social px-2 text-[10px] font-medium leading-tight text-brand hover:bg-register-canvas focus-visible:outline-brand`

/* Figma contact frame (node 398:1326). */
const contactButtonBase =
  'inline-flex items-center justify-center gap-3 rounded-[10px] border border-transparent font-sans transition-colors duration-150 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60'

export const buttonVariantContact = `${contactButtonBase} h-[56px] w-full bg-brand px-4 text-[22px] font-medium leading-none text-button-on-dark hover:bg-brand-deep focus-visible:outline-brand`

export const buttonVariantWhatsapp = `${contactButtonBase} min-h-[60px] min-w-[219px] rounded-full border-white/80 bg-transparent px-6 text-[20px] font-bold leading-[30px] text-white hover:bg-white/10 focus-visible:outline-white`

export const publicAction =
  'inline-flex min-h-11 items-center justify-center gap-1 rounded-md border border-border px-3 py-1.5 text-sm whitespace-nowrap hover:text-text'

export const publicActionAccount = `${publicAction} border-transparent text-text-muted hover:underline hover:underline-offset-4`

export const publicActionLoading =
  'inline-flex min-h-11 min-w-[6.5rem] items-center text-sm text-text-muted'

export const pageSection = 'mx-auto grid w-full max-w-6xl justify-items-start gap-4 px-5 py-6'

export const pageNote = 'max-w-[62ch] border-s-4 border-border bg-surface px-4 py-3 text-sm text-text-muted'

export const sectionHeading = 'mb-5 text-2xl'

export const navLinkClass =
  'inline-flex min-h-11 items-center border-b-2 border-transparent py-1 text-brand/80 hover:text-event-heading'

export const activeNavLinkClass = 'border-brand text-brand font-semibold'

export const carouselButtonClass =
  'inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-text hover:border-text'

export const appShellClass = 'flex min-h-screen flex-col'

export const appMainClass = 'flex-1 p-6  '

export const dashboardShellClass = 'flex min-h-screen flex-col md:flex-row'

export const dashboardSidebarClass =
  'flex w-full flex-col gap-6 border-b border-border bg-surface p-6 md:w-[min(18rem,100%)] md:border-e md:border-b-0'

export const dashboardNavClass = 'flex flex-wrap gap-4'

export const dashboardContentClass = 'flex min-w-0 flex-1 flex-col'

export const dashboardHeaderClass = 'border-b border-border bg-surface px-6 py-4'

export const publicHeaderClass = 'fixed inset-x-0 top-0 z-50 w-full'

export const publicHeaderInnerClass =
  'mx-auto w-full max-w-[1200px] px-3 py-2 sm:px-6'

export const publicNavClass =
  'relative z-10 flex flex-col gap-3 rounded-[10px] border border-[#40bab2] bg-[#f9f3ed]/95 px-4 py-3 shadow-[0_10px_30px_-18px_rgba(42,87,100,0.35)] backdrop-blur-md lg:h-[66px] lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-0'

export const publicHeaderActionsClass = 'hidden items-center gap-[18px] lg:flex'

export const publicMenuButtonClass =
  'inline-flex size-11 items-center justify-center rounded-md border border-teal text-brand lg:hidden'

export const publicMobileNavClass =
  'relative z-10 mt-2 flex flex-col gap-3 rounded-[10px] border border-[#40bab2] bg-cream px-4 py-3 shadow-[0_10px_30px_-18px_rgba(42,87,100,0.35)] lg:hidden'

export const publicMobileNavActionsClass = 'mt-2 flex flex-col gap-2 border-t border-border pt-3'

const footerFocusClass =
  'rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-footer-mint'

export const footerClass = 'bg-footer-deep text-footer-ink '

export const footerInnerClass =
  'mx-auto w-full max-w-[1200px] px-5 pt-12 pb-6 sm:px-8 sm:pt-12 sm:pb-[23px]'

export const footerRowClass =
  'flex flex-col gap-10 xl:flex-row xl:items-center xl:justify-end xl:gap-[52px]'

export const footerDividerClass =
  'hidden h-[128px] w-px shrink-0 bg-footer-divider xl:block'

export const footerGridClass =
  'grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 xl:grid-cols-[minmax(0,1fr)_283px_259px_minmax(0,1fr)] xl:gap-6'

export const footerColumnClass = 'flex min-w-0 flex-col gap-3 text-start'

export const footerBrandColumnClass = 'flex min-w-0 flex-col gap-2 text-start '

export const footerHeadingClass = 'text-[20px] font-bold leading-[30px] text-footer-ink'

export const footerBodyClass = 'max-w-[282px] text-sm leading-[22px] text-footer-body'

export const footerBadgesClass = 'flex  flex-wrap  gap-1.5 pt-1.5'

export const footerBadgeClass = `${footerFocusClass} inline-flex h-7 items-center gap-1.5 rounded-lg bg-footer-chip px-3 text-xs font-medium leading-4 text-footer-ink lg:text-[11px]`

export const footerContactRowClass =
  'flex w-full min-h-[22px] items-center   gap-2 text-sm leading-[22px] text-footer-body'

export const footerContactLinkClass = `${footerFocusClass} inline-flex min-h-11 min-w-0 items-center hover:text-footer-ink hover:underline hover:underline-offset-4 lg:min-h-[22px]`

export const footerLinkClass = `${footerFocusClass} inline-flex min-h-11 w-full items-center text-start text-sm leading-[22px] text-footer-body-muted transition-colors hover:text-footer-ink hover:underline hover:underline-offset-4 lg:min-h-[22px]`

export const footerBrandTitleClass = `${footerFocusClass} inline-flex w-full text-start text-[24px] font-bold leading-[34px] tracking-[-0.6px] text-footer-ink`

export const footerBrandLinkClass = `${footerFocusClass} inline-flex w-full justify-center`

export const footerDescriptionClass =
  'max-w-[267px] text-sm leading-[22.75px] text-footer-body'

export const footerLicensedClass =
  'inline-flex h-7 items-center gap-1 self-start rounded-full px-3 py-1 text-xs font-medium leading-4 text-footer-mint lg:h-6 lg:text-[11px]'

export const footerCreditsClass =
  'w-full max-w-[384px] pt-1 text-xs leading-4 text-footer-body-muted lg:text-[11px]'

export const footerCreditsSummaryClass = `${footerFocusClass} flex min-h-11 cursor-pointer list-none items-center hover:text-footer-ink hover:underline hover:underline-offset-4 lg:min-h-4`

export const footerCreditsListClass = 'mt-2 grid gap-1 text-start'

export const contactMethodsClass = 'flex flex-wrap gap-3'

export const homeActionsClass = 'flex flex-wrap items-center gap-3'
