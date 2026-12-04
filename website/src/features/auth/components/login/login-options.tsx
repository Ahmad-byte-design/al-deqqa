import { Check } from 'lucide-react'
import type { UseFormRegisterReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Checkbox } from '@/shared/components/ui/checkbox'
import { LOGIN_REMEMBER_INPUT_ID } from '../../constants/login'
import { loginFocusClass } from './login-styles'

interface LoginOptionsProps {
  onForgotPassword: () => void
  registration: UseFormRegisterReturn<'remember'>
}

export function LoginOptions({
  onForgotPassword,
  registration,
}: LoginOptionsProps) {
  const { t } = useTranslation('auth')

  return (
    <div className="flex min-h-11 items-center justify-between gap-3 px-1">
      <label
        className="flex cursor-pointer items-center gap-3 text-[14px] leading-[150%] text-[#2A5764]"
        htmlFor={LOGIN_REMEMBER_INPUT_ID}
      >
        <span>{t('login.rememberMe')}</span>
        <Checkbox
          className="peer size-[22px] cursor-pointer appearance-none rounded-[6px] border border-register-icon bg-white checked:border-register-heading checked:bg-register-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-register-heading"
          containerClassName="size-[22px]"
          id={LOGIN_REMEMBER_INPUT_ID}
          indicator={
            <Check
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 m-auto size-4 text-register-on-dark opacity-0 peer-checked:opacity-100"
              strokeWidth={3}
            />
          }
          {...registration}
        />
      </label>
      <button
        className={`${loginFocusClass} inline-flex min-h-11 items-center text-[14px] font-bold leading-[150%] text-register-link hover:underline hover:underline-offset-4`}
        onClick={onForgotPassword}
        type="button"
      >
        {t('login.forgotPassword')}
      </button>
    </div>
  )
}
