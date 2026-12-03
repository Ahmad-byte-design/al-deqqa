import { zodResolver } from '@hookform/resolvers/zod'
import { Check, Eye, EyeOff } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { AUTH_ROUTES } from '@/app/router/routes'
import { AppImage } from '@/shared/components/app-image'
import { Button } from '@/shared/components/button'
import { RevealGroup, RevealItem } from '@/shared/components/motion'
import { LOGIN_ASSETS } from '../data/login-content'

type Translate = (key: string) => string

interface LoginFormProps {
  /** Shows the existing post-login return note for a safe internal returnTo. */
  hasSafeReturnTo?: boolean
}

function createLoginSchema(t: Translate) {
  return z.object({
    email: z.string().trim().email(t('login.errors.emailInvalid')),
    password: z.string().min(1, t('login.errors.passwordRequired')),
    remember: z.boolean(),
  })
}

type LoginValues = z.infer<ReturnType<typeof createLoginSchema>>

const DEFAULT_VALUES: LoginValues = {
  email: '',
  password: '',
  remember: true,
}

const inputClass =
  'h-[60px] w-full rounded-[30px] border border-transparent bg-login-field ps-[60px] pe-5 text-[15px] leading-[150%] text-brand shadow-[0_3px_9px_rgba(89,56,41,0.035)] placeholder:text-register-placeholder transition-all duration-200 hover:border-mint/50 focus:border-mint focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mint/20'
const passwordInputClass = `${inputClass} ps-[54px] pe-[54px]`
const errorClass = 'mt-1 px-3 text-xs font-medium text-price'
const emailIconClass =
  'pointer-events-none absolute start-6 top-1/2 -translate-y-1/2 text-register-icon'
const passwordIconClass =
  'pointer-events-none absolute start-5 top-1/2 -translate-y-1/2 text-register-icon'
const statusClass =
  'mx-auto w-full max-w-[577px] rounded-xl border border-mint/25 bg-card-mint/60 px-3 py-2 text-center text-xs leading-relaxed text-register-muted'
const focusClass =
  'rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-register-link'

function FieldError({ id, message }: { id: string; message?: ReactNode }) {
  if (!message) return null

  return (
    <p className={errorClass} id={id} role="alert">
      {message}
    </p>
  )
}

export function LoginForm({ hasSafeReturnTo = false }: LoginFormProps) {
  const { t } = useTranslation('auth')
  const [showPassword, setShowPassword] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [forgotRequested, setForgotRequested] = useState(false)

  const schema = useMemo(() => createLoginSchema((key) => t(key)), [t])
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
  } = useForm<LoginValues>({
    defaultValues: DEFAULT_VALUES,
    resolver: zodResolver(schema),
  })

  function submitForm(event: FormEvent<HTMLFormElement>) {
    setSubmitted(false)
    setForgotRequested(false)
    void handleSubmit(() => setSubmitted(true))(event)
  }

  return (
    <RevealGroup
      className="mx-auto flex w-full max-w-[707px] flex-col gap-[10px] px-5 py-10 sm:px-8 xl:px-[55px] xl:py-0"
      stagger={0.08}
    >
      <RevealItem>
        <AppImage
          alt=""
          aria-hidden="true"
          className="mx-auto h-[140px] w-auto rounded-[20px] drop-shadow-[0_12px_24px_rgba(21,91,101,0.18)] sm:h-[160px]"
          height={160}
          loading="eager"
          src={LOGIN_ASSETS.logo}
          width={127}
        />
      </RevealItem>

      <RevealItem>
        <h1 className="text-center text-[clamp(30px,3vw,38px)] font-bold leading-[150%] text-register-heading">
          {t('login.title')}
        </h1>
      </RevealItem>

      <RevealItem>
        <p className="text-center text-[17px] leading-[150%] text-register-muted">
          {t('login.subtitle')}
        </p>
      </RevealItem>

      <RevealItem>
        <form
          className="flex w-full flex-col gap-[10px] px-[10px]"
          noValidate
          onSubmit={submitForm}
        >
          <div className="flex flex-col">
            <label className="sr-only" htmlFor="login-email">
              {t('login.emailPlaceholder')}
            </label>
            <div className="relative">
              <input
                aria-describedby={errors.email ? 'login-email-error' : undefined}
                aria-invalid={Boolean(errors.email)}
                autoComplete="email"
                className={inputClass}
                id="login-email"
                placeholder={t('login.emailPlaceholder')}
                type="email"
                {...register('email')}
              />
              <AppImage
                alt=""
                aria-hidden="true"
                className={emailIconClass}
                height={24}
                loading="eager"
                src={LOGIN_ASSETS.emailIcon}
                width={24}
              />
            </div>
            <FieldError id="login-email-error" message={errors.email?.message} />
          </div>

          <div className="flex flex-col">
            <label className="sr-only" htmlFor="login-password">
              {t('login.passwordPlaceholder')}
            </label>
            <div className="relative">
              <input
                aria-describedby={
                  errors.password ? 'login-password-error' : undefined
                }
                aria-invalid={Boolean(errors.password)}
                autoComplete="current-password"
                className={passwordInputClass}
                id="login-password"
                placeholder={t('login.passwordPlaceholder')}
                type={showPassword ? 'text' : 'password'}
                {...register('password')}
              />
              <AppImage
                alt=""
                aria-hidden="true"
                className={passwordIconClass}
                height={22}
                loading="eager"
                src={LOGIN_ASSETS.lockIcon}
                width={22}
              />
              <button
                aria-label={
                  showPassword
                    ? t('login.hidePassword')
                    : t('login.showPassword')
                }
                aria-pressed={showPassword}
                className="absolute end-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full text-register-placeholder transition-colors hover:bg-card-mint/40 hover:text-register-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-register-heading"
                onClick={() => setShowPassword((value) => !value)}
                type="button"
              >
                {showPassword ? (
                  <EyeOff aria-hidden="true" className="size-[22px]" />
                ) : (
                  <Eye aria-hidden="true" className="size-[22px]" />
                )}
              </button>
            </div>
            <FieldError
              id="login-password-error"
              message={errors.password?.message}
            />
          </div>

          <div className="flex min-h-11 items-center justify-between gap-3 px-1">
            <label
              className="flex cursor-pointer items-center gap-3 text-[14px] leading-[150%] text-[#2A5764]"
              htmlFor="login-remember"
            >
              <span>{t('login.rememberMe')}</span>
              <span className="relative inline-flex size-[22px] shrink-0">
                <input
                  className="peer size-[22px] cursor-pointer appearance-none rounded-[6px] border border-register-icon bg-white checked:border-register-heading checked:bg-register-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-register-heading"
                  id="login-remember"
                  type="checkbox"
                  {...register('remember')}
                />
                <Check
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 m-auto size-4 text-register-on-dark opacity-0 peer-checked:opacity-100"
                  strokeWidth={3}
                />
              </span>
            </label>
            <button
              className={`${focusClass} inline-flex min-h-11 items-center text-[14px] font-bold leading-[150%] text-register-link hover:underline hover:underline-offset-4`}
              onClick={() => setForgotRequested(true)}
              type="button"
            >
              {t('login.forgotPassword')}
            </button>
          </div>

          <div className="flex justify-center">
            <Button
              className="transition-colors duration-200 hover:bg-brand-deep"
              disabled={isSubmitting}
              type="submit"
              variant="login"
            >
              <span>{t('login.submit')}</span>
              <AppImage
                alt=""
                aria-hidden="true"
                className="shrink-0"
                height={22}
                loading="eager"
                src={LOGIN_ASSETS.arrowIcon}
                width={22}
              />
            </Button>
          </div>

          <p className="sr-only" id="login-integration">
            {t('login.integrationNotice')}
          </p>

          {submitted && (
            <p className={statusClass} role="status">
              {t('login.integrationNotice')}
              {hasSafeReturnTo && ` ${t('login.returnNotice')}`}
            </p>
          )}

          {forgotRequested && (
            <p className={statusClass} role="status">
              {t('login.forgotPasswordNotice')}
            </p>
          )}

          <div
            aria-hidden="true"
            className="mx-auto flex w-full max-w-[500px] items-center gap-2"
          >
            <span className="h-px flex-1 bg-register-divider" />
            <span className="font-cairo text-[14px] font-bold leading-[150%] text-register-heading">
              {t('login.divider')}
            </span>
            <span className="h-px flex-1 bg-register-divider" />
          </div>

          <div className="mx-auto flex w-full max-w-[500px] flex-row justify-center gap-6 rtl:flex-row-reverse">
            <Button
              aria-describedby="login-integration"
              className="transition-colors hover:bg-register-canvas disabled:opacity-100 rtl:flex-row-reverse"
              disabled
              variant="loginSocial"
            >
              <AppImage
                alt=""
                aria-hidden="true"
                height={22}
                loading="eager"
                src={LOGIN_ASSETS.googleIcon}
                width={22}
              />
              <span>{t('login.social.google')}</span>
            </Button>
            <Button
              aria-describedby="login-integration"
              className="transition-colors hover:bg-register-canvas disabled:opacity-100 rtl:flex-row-reverse"
              disabled
              variant="loginSocial"
            >
              <AppImage
                alt=""
                aria-hidden="true"
                height={21}
                loading="eager"
                src={LOGIN_ASSETS.appleIcon}
                width={21}
              />
              <span>{t('login.social.apple')}</span>
            </Button>
          </div>
        </form>
      </RevealItem>

      <RevealItem>
        <div className="mx-auto mt-1 flex w-full max-w-[250px] items-center justify-center gap-2 text-[15px] leading-[150%]">
          <span className="text-register-placeholder">
            {t('login.signupQuestion')}
          </span>
          <Link
            className={`${focusClass} inline-flex min-h-11 items-center font-bold text-register-link underline hover:underline-offset-4`}
            to={AUTH_ROUTES.register}
          >
            {t('login.signupLink')}
          </Link>
        </div>
      </RevealItem>
    </RevealGroup>
  )
}
