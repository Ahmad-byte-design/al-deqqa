import { zodResolver } from '@hookform/resolvers/zod'
import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import { PUBLIC_ROUTES, isSafeReturnTo } from '@/app/router/routes'
import { getApiErrorMessage } from '@/shared/api'
import { DEFAULT_LOGIN_VALUES } from '../constants/login'
import { createLoginSchema } from '../schemas/login.schema'
import type { LoginFormValues } from '../types/login.types'
import { useLoginMutation } from './use-login-mutation'

interface UseLoginFormOptions {
  returnTo?: string | null
}

/**
 * Owns login form state, validation, submission, and post-login navigation.
 * Presentation components only render the returned values.
 */
export function useLoginForm({ returnTo = null }: UseLoginFormOptions = {}) {
  const { t } = useTranslation('auth')
  const navigate = useNavigate()
  const loginMutation = useLoginMutation()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [forgotRequested, setForgotRequested] = useState(false)
  const hasSafeReturnTo = isSafeReturnTo(returnTo)

  const schema = useMemo(() => createLoginSchema((key) => t(key)), [t])
  const form = useForm<LoginFormValues>({
    defaultValues: DEFAULT_LOGIN_VALUES,
    resolver: zodResolver(schema),
  })

  function submitForm(event: FormEvent<HTMLFormElement>) {
    setErrorMessage(null)
    setForgotRequested(false)
    void form.handleSubmit(async (values) => {
      try {
        await loginMutation.mutateAsync({
          credentials: { phone: values.phone, password: values.password },
          remember: values.remember,
        })
        const destination =
          hasSafeReturnTo && returnTo ? returnTo : PUBLIC_ROUTES.home
        navigate(destination, { replace: true })
      } catch (error) {
        setErrorMessage(getApiErrorMessage(error, t('login.errors.generic')))
      }
    })(event)
  }

  function requestPasswordRecovery() {
    setForgotRequested(true)
  }

  return {
    errorMessage,
    forgotRequested,
    form,
    hasSafeReturnTo,
    isPending: loginMutation.isPending,
    requestPasswordRecovery,
    submitForm,
  }
}
