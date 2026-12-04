import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { AUTH_ROUTES } from '@/app/router/routes'
import { loginFocusClass } from './login-styles'

export function LoginFooter() {
  const { t } = useTranslation('auth')

  return (
    <div className="mx-auto mt-1 flex w-full max-w-[250px] items-center justify-center gap-2 text-[15px] leading-[150%]">
      <span className="text-register-placeholder">
        {t('login.signupQuestion')}
      </span>
      <Link
        className={`${loginFocusClass} inline-flex min-h-11 items-center font-bold text-register-link underline hover:underline-offset-4`}
        to={AUTH_ROUTES.register}
      >
        {t('login.signupLink')}
      </Link>
    </div>
  )
}
