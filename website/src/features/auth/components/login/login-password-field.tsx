import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import type { UseFormRegisterReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { AppImage } from '@/shared/components/app-image'
import { FormError } from '@/shared/components/forms/form-error'
import { FormField } from '@/shared/components/forms/form-field'
import { FormLabel } from '@/shared/components/forms/form-label'
import { Input } from '@/shared/components/ui/input'
import { LOGIN_PASSWORD_INPUT_ID } from '../../constants/login'
import { LOGIN_ASSETS } from '../../data/login-content'
import {
  loginFieldErrorClass,
  loginPasswordIconClass,
  loginPasswordInputClass,
} from './login-styles'

interface LoginPasswordFieldProps {
  error?: string
  registration: UseFormRegisterReturn<'password'>
}

export function LoginPasswordField({
  error,
  registration,
}: LoginPasswordFieldProps) {
  const { t } = useTranslation('auth')
  const [showPassword, setShowPassword] = useState(false)
  const errorId = `${LOGIN_PASSWORD_INPUT_ID}-error`

  return (
    <FormField>
      <FormLabel htmlFor={LOGIN_PASSWORD_INPUT_ID} srOnly>
        {t('login.passwordPlaceholder')}
      </FormLabel>
      <div className="relative">
        <Input
          aria-describedby={error ? errorId : undefined}
          aria-invalid={Boolean(error)}
          autoComplete="current-password"
          className={loginPasswordInputClass}
          id={LOGIN_PASSWORD_INPUT_ID}
          placeholder={t('login.passwordPlaceholder')}
          type={showPassword ? 'text' : 'password'}
          {...registration}
        />
        <AppImage
          alt=""
          aria-hidden="true"
          className={loginPasswordIconClass}
          height={22}
          loading="eager"
          src={LOGIN_ASSETS.lockIcon}
          width={22}
        />
        <button
          aria-label={
            showPassword ? t('login.hidePassword') : t('login.showPassword')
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
      <FormError
        className={loginFieldErrorClass}
        id={errorId}
        message={error}
      />
    </FormField>
  )
}
