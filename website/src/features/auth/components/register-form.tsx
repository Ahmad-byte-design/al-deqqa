import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { AUTH_ROUTES, PUBLIC_ROUTES } from '@/app/router/routes'
import { AppImage } from '@/shared/components/app-image'
import { Button } from '@/shared/components/button'
import { RevealGroup, RevealItem } from '@/shared/components/motion'
import { getApiErrorMessage } from '@/shared/api'
import { useRegisterMutation } from '../hooks/use-register-mutation'
import { REGISTER_ASSETS } from '../data/register-content'

type Translate = (key: string) => string

function createRegisterSchema(t: Translate) {
  return z
    .object({
      fullName: z.string().trim().min(2, t('register.errors.fullNameRequired')),
      phone: z
        .string()
        .trim()
        .regex(/^[\d+\-()\s]{7,20}$/, t('register.errors.phoneInvalid')),
      password: z.string().min(8, t('register.errors.passwordShort')),
      confirmPassword: z.string().min(1, t('register.errors.passwordMatch')),
      terms: z.boolean().refine(Boolean, t('register.errors.termsRequired')),
    })
    .refine((values) => values.password === values.confirmPassword, {
      message: t('register.errors.passwordMatch'),
      path: ['confirmPassword'],
    })
}

type RegisterValues = z.infer<ReturnType<typeof createRegisterSchema>>

const DEFAULT_VALUES: RegisterValues = {
  fullName: '',
  phone: '',
  password: '',
  confirmPassword: '',
  terms: false,
}

const TEXT_FIELDS = [
  {
    autoComplete: 'name',
    icon: REGISTER_ASSETS.accountIcon,
    name: 'fullName',
    type: 'text',
  },
  {
    autoComplete: 'tel',
    icon: REGISTER_ASSETS.phoneIcon,
    name: 'phone',
    type: 'tel',
  },
] as const

const fieldClass =
  'h-[42px] w-full rounded-[21px] border bg-register-field ps-[34px] pe-4 text-[11px] leading-[150%] text-brand shadow-[0_2px_6px_rgba(89,56,41,0.035)] placeholder:text-register-placeholder transition-all duration-200 hover:border-mint/60 focus:border-mint focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mint/20'
const inputClass = `${fieldClass} border-transparent`
const passwordInputClass = `${fieldClass} border-register-border pe-[34px]`
const errorClass = 'mt-1 px-2 text-[10px] font-medium text-price'
const iconClass =
  'pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-register-icon'

function FieldError({ id, message }: { id: string; message?: ReactNode }) {
  if (!message) return null

  return (
    <p className={errorClass} id={id} role="alert">
      {message}
    </p>
  )
}

export function RegisterForm() {
  const { t } = useTranslation('auth')
  const navigate = useNavigate()
  const registerMutation = useRegisterMutation()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const schema = useMemo(() => createRegisterSchema((key) => t(key)), [t])
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
  } = useForm<RegisterValues>({
    defaultValues: DEFAULT_VALUES,
    resolver: zodResolver(schema),
  })

  function submitForm(event: FormEvent<HTMLFormElement>) {
    setErrorMessage(null)
    void handleSubmit(async (values) => {
      try {
        await registerMutation.mutateAsync({
          fullName: values.fullName,
          phone: values.phone,
          password: values.password,
        })
        navigate(PUBLIC_ROUTES.home, { replace: true })
      } catch (error) {
        setErrorMessage(getApiErrorMessage(error, t('register.errors.generic')))
      }
    })(event)
  }

  function renderPasswordField(
    name: 'password' | 'confirmPassword',
    visible: boolean,
    onToggle: () => void,
  ) {
    const error = errors[name]
    const errorId = `register-${name}-error`

    return (
      <div className="flex flex-col" key={name}>
        <label className="sr-only" htmlFor={name}>
          {t(`register.fields.${name}`)}
        </label>
        <div className="relative">
          <input
            aria-describedby={error ? errorId : undefined}
            aria-invalid={Boolean(error)}
            autoComplete="new-password"
            className={passwordInputClass}
            id={name}
            placeholder={t(`register.fields.${name}`)}
            type={visible ? 'text' : 'password'}
            {...register(name)}
          />
          <AppImage
            alt=""
            aria-hidden="true"
            className={iconClass}
            height={15}
            loading="eager"
            src={REGISTER_ASSETS.lockIcon}
            width={15}
          />
          <button
            aria-label={t(
              name === 'password'
                ? visible
                  ? 'register.fields.hidePassword'
                  : 'register.fields.showPassword'
                : visible
                  ? 'register.fields.hideConfirmPassword'
                  : 'register.fields.showConfirmPassword',
            )}
            aria-pressed={visible}
            className="absolute end-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-register-placeholder transition-colors hover:bg-card-mint/40 hover:text-register-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-register-heading"
            onClick={onToggle}
            type="button"
          >
            {visible ? (
              <EyeOff aria-hidden="true" className="size-[15px]" />
            ) : (
              <Eye aria-hidden="true" className="size-[15px]" />
            )}
          </button>
        </div>
        <FieldError id={errorId} message={error?.message} />
      </div>
    )
  }

  return (
    <RevealGroup
      className="mx-auto flex w-full max-w-[495px] flex-col gap-1 px-3 py-2 sm:px-6 sm:py-2 xl:max-w-[700px] xl:gap-[7px] xl:px-[38px] xl:py-0"
      stagger={0.07}
    >
      <RevealItem>
        <AppImage
          alt=""
          aria-hidden="true"
          className="mx-auto h-[67px] w-auto rounded-[14px] drop-shadow-[0_8px_17px_rgba(21,91,101,0.18)] [@media(max-height:850px)]:hidden xl:h-[112px]"
          height={112}
          loading="eager"
          src={REGISTER_ASSETS.logo}
          width={89}
        />
      </RevealItem>

      <RevealItem>
        <h1 className="text-center text-[clamp(21px,2.1vw,27px)] font-bold leading-[150%] text-register-heading">
          {t('register.title')}
        </h1>
      </RevealItem>

      <RevealItem>
        <p className="text-center text-[12px] leading-[150%] text-register-muted">
          {t('register.subtitle')}
        </p>
      </RevealItem>

      <RevealItem>
        <form
          className="flex w-full flex-col gap-[7px] px-[7px]"
          noValidate
          onSubmit={submitForm}
        >
          {TEXT_FIELDS.map(({ autoComplete, icon, name, type }) => {
            const error = errors[name]
            const errorId = `register-${name}-error`

            return (
              <div className="flex flex-col" key={name}>
                <label className="sr-only" htmlFor={name}>
                  {t(`register.fields.${name}`)}
                </label>
                <div className="relative">
                  <input
                    aria-describedby={error ? errorId : undefined}
                    aria-invalid={Boolean(error)}
                    autoComplete={autoComplete}
                    className={inputClass}
                    id={name}
                    placeholder={t(`register.fields.${name}`)}
                    type={type}
                    {...register(name)}
                  />
                  <AppImage
                    alt=""
                    aria-hidden="true"
                    className={iconClass}
                    height={15}
                    loading="eager"
                    src={icon}
                    width={15}
                  />
                </div>
                <FieldError id={errorId} message={error?.message} />
              </div>
            )
          })}

          {renderPasswordField('password', showPassword, () =>
            setShowPassword((value) => !value),
          )}
          {renderPasswordField('confirmPassword', showConfirmation, () =>
            setShowConfirmation((value) => !value),
          )}

          <div className="flex items-center justify-start gap-4 px-1">
            <label
              className="flex min-h-8 cursor-pointer items-center gap-3 text-[10px] leading-[150%] text-[#2A5764]"
              htmlFor="register-terms"
            >
              <span>{t('register.terms')}</span>
              <input
                aria-describedby={errors.terms ? 'register-terms-error' : undefined}
                aria-invalid={Boolean(errors.terms)}
                className="size-[15px] shrink-0 cursor-pointer rounded-[4px] border-register-icon accent-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-register-heading"
                id="register-terms"
                type="checkbox"
                {...register('terms')}
              />
            </label>
          </div>
          <FieldError
            id="register-terms-error"
            message={errors.terms?.message}
          />

          <Button
            className="mt-1 transition-colors duration-200 hover:bg-brand-deep"
            disabled={isSubmitting || registerMutation.isPending}
            type="submit"
            variant="register"
          >
            <span>{t('register.submit')}</span>
            <AppImage
              alt=""
              aria-hidden="true"
              className="shrink-0"
              height={15}
              loading="eager"
              src={REGISTER_ASSETS.arrowIcon}
              width={15}
            />
          </Button>

          {errorMessage && (
            <p
              className="rounded-xl border border-mint/25 bg-card-mint/60 px-2 py-1.5 text-center text-[10px] leading-relaxed text-register-muted"
              role="alert"
            >
              {errorMessage}
            </p>
          )}
        </form>
      </RevealItem>

      <RevealItem>
        <div
          aria-hidden="true"
          className="mx-auto flex w-full max-w-[350px] items-center gap-2"
        >
          <span className="h-px flex-1 bg-register-divider" />
          <span className="text-[10px] font-bold leading-[150%] text-register-heading">
            {t('register.divider')}
          </span>
          <span className="h-px flex-1 bg-register-divider" />
        </div>
      </RevealItem>

      <RevealItem>
        <div className="mx-auto flex w-full max-w-[350px] flex-row justify-center gap-4 rtl:flex-row-reverse">
          <Button
            aria-describedby="register-integration"
            className="transition-colors hover:bg-register-canvas disabled:opacity-100 rtl:flex-row-reverse"
            disabled
            variant="registerSocial"
          >
            <AppImage
              alt=""
              aria-hidden="true"
              height={15}
              loading="eager"
              src={REGISTER_ASSETS.googleIcon}
              width={15}
            />
            <span>{t('register.social.google')}</span>
          </Button>
          <Button
            aria-describedby="register-integration"
            className="transition-colors hover:bg-register-canvas disabled:opacity-100 rtl:flex-row-reverse"
            disabled
            variant="registerSocial"
          >
            <AppImage
              alt=""
              aria-hidden="true"
              height={15}
              loading="eager"
              src={REGISTER_ASSETS.appleIcon}
              width={15}
            />
            <span>{t('register.social.apple')}</span>
          </Button>
        </div>
      </RevealItem>

      <RevealItem>
        <div className="mx-auto mt-1 flex w-full max-w-[175px] items-center justify-center gap-2 text-[11px] leading-[150%]">
          <span className="text-register-placeholder">
            {t('register.loginQuestion')}
          </span>
          <Link
            className="inline-flex min-h-8 items-center rounded-sm font-bold text-register-link underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-register-link"
            to={AUTH_ROUTES.login}
          >
            {t('register.loginLink')}
          </Link>
        </div>
      </RevealItem>
    </RevealGroup>
  )
}
