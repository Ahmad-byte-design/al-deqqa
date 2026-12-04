import { useTranslation } from 'react-i18next'
import { AppImage } from '@/shared/components/app-image'
import { Button } from '@/shared/components/ui/button'
import { LOGIN_ASSETS } from '../../data/login-content'

export function LoginSocialAuth() {
  const { t } = useTranslation('auth')

  return (
    <>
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
    </>
  )
}
