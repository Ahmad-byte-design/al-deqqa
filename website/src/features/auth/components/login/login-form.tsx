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
      className="mx-auto flex w-full max-w-[495px] flex-col gap-1 px-3 py-2 sm:px-6 sm:py-2 xl:max-w-[700px] xl:gap-[7px] xl:px-[38px] xl:py-0"
      stagger={0.08}
    >
      <RevealItem>
        <AppImage
          alt=""
          aria-hidden="true"
          className="mx-auto h-[67px] w-auto rounded-[14px] drop-shadow-[0_8px_17px_rgba(21,91,101,0.18)] xl:h-[112px]"
          height={112}
          loading="eager"
          src={LOGIN_ASSETS.logo}
          width={89}
        />
      </RevealItem>

      <RevealItem>
        <h1 className="text-center text-[clamp(21px,2.1vw,27px)] font-bold leading-[150%] text-register-heading">
          {t('login.title')}
        </h1>
      </RevealItem>

      <RevealItem>
        <p className="text-center text-[12px] leading-[150%] text-register-muted">
          {t('login.subtitle')}
        </p>
      </RevealItem>

      <RevealItem>
        <form
          className="flex w-full flex-col gap-[7px] px-[7px]"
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
                height={15}
                loading="eager"
                src={LOGIN_ASSETS.arrowIcon}
                width={15}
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
