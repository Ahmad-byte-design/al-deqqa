import { useTranslation } from 'react-i18next'
import { AppImage } from '@/shared/components/app-image'
import { RevealGroup, RevealItem } from '@/shared/components/motion'
import { Button } from '@/shared/components/ui/button'
import { LOGIN_ASSETS } from '../../data/login-content'
import { useLoginForm } from '../../hooks/use-login-form'
import type { LoginFormProps } from '../../types/login.types'
import { LoginFooter } from './login-footer'
import { LoginOptions } from './login-options'
import { LoginPasswordField } from './login-password-field'
import { LoginPhoneField } from './login-phone-field'
import { LoginSocialAuth } from './login-social-auth'
import { loginStatusClass } from './login-styles'

export function LoginForm({ returnTo = null }: LoginFormProps) {
  const { t } = useTranslation('auth')
  const {
    errorMessage,
    forgotRequested,
    form,
    hasSafeReturnTo,
    isPending,
    requestPasswordRecovery,
    submitForm,
  } = useLoginForm({ returnTo })

  const {
    formState: { errors, isSubmitting },
    register,
  } = form

  return (
    <RevealGroup
      className="mx-auto flex w-full max-w-[707px] flex-col gap-1.5 px-4 py-3 sm:px-8 sm:py-3 xl:max-w-[1000px] xl:gap-[10px] xl:px-[55px] xl:py-0"
      stagger={0.08}
    >
      <RevealItem>
        <AppImage
          alt=""
          aria-hidden="true"
          className="mx-auto h-24 w-auto rounded-[20px] drop-shadow-[0_12px_24px_rgba(21,91,101,0.18)] xl:h-[160px]"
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
          <LoginPhoneField
            error={errors.phone?.message}
            registration={register('phone')}
          />
          <LoginPasswordField
            error={errors.password?.message}
            registration={register('password')}
          />

          <LoginOptions
            onForgotPassword={requestPasswordRecovery}
            registration={register('remember')}
          />

          <div className="flex justify-center">
            <Button
              className="transition-colors duration-200 hover:bg-brand-deep"
              disabled={isSubmitting || isPending}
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

          {errorMessage && (
            <p className={loginStatusClass} role="alert">
              {errorMessage}
            </p>
          )}

          {hasSafeReturnTo && (
            <p className={loginStatusClass} role="status">
              {t('login.returnNotice')}
            </p>
          )}

          {forgotRequested && (
            <p className={loginStatusClass} role="status">
              {t('login.forgotPasswordNotice')}
            </p>
          )}

          <LoginSocialAuth />
        </form>
      </RevealItem>

      <RevealItem>
        <LoginFooter />
      </RevealItem>
    </RevealGroup>
  )
}
