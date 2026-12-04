// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError } from '@/shared/api'
import { i18n } from '@/shared/lib/i18n'
import { useAuthStore } from '../store/auth-store'
import type { AuthSession } from '../types'
import { RegisterPage } from './register-page'

vi.mock('@/features/auth/api/auth.api', () => ({
  register: vi.fn(),
}))

import { register } from '@/features/auth/api/auth.api'

const registerMock = vi.mocked(register)

const SESSION: AuthSession = {
  user: {
    id: 'user-2',
    fullName: 'أحمد العلي',
    phone: '0551234567',
    role: 'user',
  },
  accessToken: 'access-token',
  refreshToken: 'refresh-token',
  tokenType: 'Bearer',
  expiresIn: 900,
}

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  })

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

describe('RegisterPage', () => {
  beforeAll(async () => {
    await i18n.changeLanguage('ar')
  })

  beforeEach(() => {
    registerMock.mockReset()
    useAuthStore.getState().reset()
  })

  it('renders the Figma register copy and local social actions', () => {
    renderPage()

    expect(
      screen.getByRole('heading', { level: 1, name: 'إنشاء حساب جديد' }),
    ).toBeInTheDocument()
    expect(screen.getByText('انضم إلينا الأن')).toBeInTheDocument()
    expect(screen.getByLabelText('الاسم الكامل')).toBeInTheDocument()
    expect(screen.getByLabelText('رقم الجوال')).toBeInTheDocument()
    expect(screen.queryByLabelText('البريد الإلكتروني')).not.toBeInTheDocument()
    expect(screen.getByLabelText('كلمة المرور')).toBeInTheDocument()
    expect(screen.getByLabelText('تأكيد كلمة السر')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'إنشاء حساب' })).toBeEnabled()
    expect(
      screen.getByRole('button', { name: 'المتابعة باستخدام Google' }),
    ).toBeDisabled()
    expect(
      screen.getByRole('button', { name: 'المتابعة باستخدام Apple' }),
    ).toBeDisabled()
    expect(screen.getByRole('link', { name: 'تسجيل دخول' })).toHaveAttribute(
      'href',
      '/auth/login',
    )
  })

  it('shows field errors for an empty submission', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.click(screen.getByRole('button', { name: 'إنشاء حساب' }))

    expect(await screen.findByText('أدخل الاسم الكامل')).toBeInTheDocument()
    expect(screen.getByText('أدخل رقم جوال صحيح')).toBeInTheDocument()
    expect(
      screen.getByText('يجب ألا تقل كلمة المرور عن ٨ أحرف'),
    ).toBeInTheDocument()
    expect(
      screen.getByText('وافق على الشروط والأحكام للمتابعة'),
    ).toBeInTheDocument()
    expect(
      screen.queryByText('تعذر إنشاء الحساب. تحقق من بياناتك وحاول مجدداً.'),
    ).not.toBeInTheDocument()
    expect(registerMock).not.toHaveBeenCalled()
  })

  it('creates the account with the backend fields and stores the session', async () => {
    const user = userEvent.setup()
    registerMock.mockResolvedValueOnce(SESSION)
    renderPage()

    await user.type(screen.getByLabelText('الاسم الكامل'), 'أحمد العلي')
    await user.type(screen.getByLabelText('رقم الجوال'), '0551234567')
    await user.type(screen.getByLabelText('كلمة المرور'), 'password123')
    await user.type(screen.getByLabelText('تأكيد كلمة السر'), 'password123')
    await user.click(screen.getByLabelText('أوافق على الشروط والأحكام'))
    await user.click(screen.getByRole('button', { name: 'إنشاء حساب' }))

    await waitFor(() => {
      expect(registerMock).toHaveBeenCalledWith({
        fullName: 'أحمد العلي',
        phone: '0551234567',
        password: 'password123',
      })
    })
    expect(useAuthStore.getState().status).toBe('authenticated')
    expect(useAuthStore.getState().user?.phone).toBe('0551234567')
  })

  it('shows the server error when registration is rejected', async () => {
    const user = userEvent.setup()
    registerMock.mockRejectedValueOnce(
      new ApiError({ message: 'Phone already exists', status: 409 }),
    )
    renderPage()

    await user.type(screen.getByLabelText('الاسم الكامل'), 'أحمد العلي')
    await user.type(screen.getByLabelText('رقم الجوال'), '0551234567')
    await user.type(screen.getByLabelText('كلمة المرور'), 'password123')
    await user.type(screen.getByLabelText('تأكيد كلمة السر'), 'password123')
    await user.click(screen.getByLabelText('أوافق على الشروط والأحكام'))
    await user.click(screen.getByRole('button', { name: 'إنشاء حساب' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Phone already exists',
    )
  })

  it('toggles password visibility with distinct accessible labels', async () => {
    const user = userEvent.setup()
    renderPage()

    const password = screen.getByLabelText('كلمة المرور')
    const confirmation = screen.getByLabelText('تأكيد كلمة السر')
    expect(password).toHaveAttribute('type', 'password')
    expect(confirmation).toHaveAttribute('type', 'password')

    await user.click(screen.getByRole('button', { name: 'إظهار كلمة المرور' }))
    await user.click(
      screen.getByRole('button', { name: 'إظهار تأكيد كلمة المرور' }),
    )

    expect(password).toHaveAttribute('type', 'text')
    expect(confirmation).toHaveAttribute('type', 'text')
    expect(
      screen.getByRole('button', { name: 'إخفاء كلمة المرور' }),
    ).toHaveAttribute('aria-pressed', 'true')
    expect(
      screen.getByRole('button', { name: 'إخفاء تأكيد كلمة المرور' }),
    ).toHaveAttribute('aria-pressed', 'true')
  })
})
