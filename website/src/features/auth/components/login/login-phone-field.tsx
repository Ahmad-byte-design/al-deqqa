import type { UseFormRegisterReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { AppImage } from '@/shared/components/app-image'
import { FormError } from '@/shared/components/forms/form-error'
import { FormField } from '@/shared/components/forms/form-field'
import { FormLabel } from '@/shared/components/forms/form-label'
import { Input } from '@/shared/components/ui/input'
import { LOGIN_PHONE_INPUT_ID } from '../../constants/login'
import { REGISTER_ASSETS } from '../../data/register-content'
import { loginFieldErrorClass, loginInputClass, loginPhoneIconClass } from './login-styles'

interface LoginPhoneFieldProps {
  error?: string
  registration: UseFormRegisterReturn<'phone'>
}

export function LoginPhoneField({
  error,
  registration,
}: LoginPhoneFieldProps) {
  const { t } = useTranslation('auth')
  const errorId = `${LOGIN_PHONE_INPUT_ID}-error`

  return (
    <FormField>
      <FormLabel htmlFor={LOGIN_PHONE_INPUT_ID} srOnly>
        {t('login.phonePlaceholder')}
      </FormLabel>
      <div className="relative">
        <Input
          aria-describedby={error ? errorId : undefined}
          aria-invalid={Boolean(error)}
          autoComplete="tel"
          className={loginInputClass}
          id={LOGIN_PHONE_INPUT_ID}
          placeholder={t('login.phonePlaceholder')}
          type="tel"
          {...registration}
        />
        <AppImage
          alt=""
          aria-hidden="true"
          className={loginPhoneIconClass}
          height={22}
          loading="eager"
          src={REGISTER_ASSETS.phoneIcon}
          width={22}
        />
      </div>
      <FormError
        className={loginFieldErrorClass}
        id={errorId}
        message={error}
      />
    </FormField>
  )
}
