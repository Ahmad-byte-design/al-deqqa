// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { AUTH_ROUTES } from '@/app/router/routes'
import { ApiError } from '@/shared/api'
import { i18n } from '@/shared/lib/i18n'
import { useAuthStore } from '../store/auth-store'
import type { AuthSession } from '../types'
import { LoginPage } from './login-page'

vi.mock('@/features/auth/api/auth.api', () => ({
  login: vi.fn(),
}))

import { login } from '@/features/auth/api/auth.api'

const loginMock = vi.mocked(login)

const SESSION: AuthSession = {
  user: {
    id: 'user-1',
    fullName: 'Test Customer',
    phone: '0999000001',
    role: 'user',
  },
  accessToken: 'access-token',
  refreshToken: 'refresh-token',
  tokenType: 'Bearer',
  expiresIn: 900,
}

function renderPage(initialEntries = ['/auth/login']) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  })

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={initialEntries}>
        <LoginPage />
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

describe('LoginPage', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('ar')
    loginMock.mockReset()
    useAuthStore.getState().reset()
  })

  it('renders the Figma login copy and local social actions', () => {
    renderPage()

    expect(
      screen.getByRole('heading', { level: 1, name: 'تسجيل دخول' }),
    ).toBeInTheDocument()
    expect(screen.getByText('مرحبا بعودتك مجدداً')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('رقم الجوال')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('كلمة المرور')).toBeInTheDocument()
    expect(screen.getByText('نسيت كلمة المرور؟')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'تسجيل دخول' }),
    ).toBeInTheDocument()
    expect(screen.getByText('أو')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'المتابعة باستخدام Google' }),
    ).toBeDisabled()
    expect(
      screen.getByRole('button', { name: 'المتابعة باستخدام Apple' }),
    ).toBeDisabled()
    expect(screen.getByRole('link', { name: 'إنشاء حساب جديد' })).toHaveAttribute(
      'href',
      AUTH_ROUTES.register,
    )
  })

  it('keeps remember-me checked by default and lets the user change it', async () => {
    const user = userEvent.setup()
    renderPage()

    const checkbox = screen.getByRole('checkbox', { name: 'تذكرني' })
    expect(checkbox).toBeChecked()

    await user.click(checkbox)
    expect(checkbox).not.toBeChecked()
  })

  it('toggles password visibility with an accessible state', async () => {
    const user = userEvent.setup()
    renderPage()

    const password = screen.getByPlaceholderText('كلمة المرور')
    expect(password).toHaveAttribute('type', 'password')

    await user.click(screen.getByRole('button', { name: 'إظهار كلمة المرور' }))
    expect(password).toHaveAttribute('type', 'text')
    expect(
      screen.getByRole('button', { name: 'إخفاء كلمة المرور' }),
    ).toHaveAttribute('aria-pressed', 'true')
  })

  it('shows inline validation for invalid local input', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.type(screen.getByPlaceholderText('رقم الجوال'), 'invalid')
    await user.click(screen.getByRole('button', { name: 'تسجيل دخول' }))

    expect(await screen.findByText('أدخل رقم جوال صحيح')).toBeInTheDocument()
    expect(
      screen.getByText('يجب ألا تقل كلمة المرور عن ٨ أحرف'),
    ).toBeInTheDocument()
    expect(loginMock).not.toHaveBeenCalled()
  })

  it('signs in with phone and password and stores the session', async () => {
    const user = userEvent.setup()
    loginMock.mockResolvedValueOnce(SESSION)
    renderPage()

    await user.type(screen.getByPlaceholderText('رقم الجوال'), '0999000001')
    await user.type(screen.getByPlaceholderText('كلمة المرور'), 'password123')
    await user.click(screen.getByRole('button', { name: 'تسجيل دخول' }))

    await waitFor(() => {
      expect(loginMock).toHaveBeenCalledWith({
        phone: '0999000001',
        password: 'password123',
      })
    })
    expect(useAuthStore.getState().status).toBe('authenticated')
    expect(useAuthStore.getState().user?.fullName).toBe('Test Customer')
  })

  it('shows the server error when the credentials are rejected', async () => {
    const user = userEvent.setup()
    loginMock.mockRejectedValueOnce(
      new ApiError({ message: 'Invalid credentials', status: 401 }),
    )
    renderPage()

    await user.type(screen.getByPlaceholderText('رقم الجوال'), '0999000001')
    await user.type(screen.getByPlaceholderText('كلمة المرور'), 'password123')
    await user.click(screen.getByRole('button', { name: 'تسجيل دخول' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Invalid credentials',
    )
    expect(useAuthStore.getState().status).toBe('anonymous')
  })

  it('handles forgot-password locally without faking a reset flow', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.click(screen.getByRole('button', { name: 'نسيت كلمة المرور؟' }))

    expect(await screen.findByRole('status')).toHaveTextContent(
      'استعادة كلمة المرور غير متصلة بخدمة الهوية بعد.',
    )
  })

  it('shows the return notice only for a safe internal destination', () => {
    renderPage(['/auth/login?returnTo=/packages'])

    expect(screen.getByRole('status')).toHaveTextContent(
      'بعد تسجيل الدخول ستعود إلى الصفحة التي طلبتها.',
    )
  })

  it('ignores an external returnTo value', () => {
    renderPage(['/auth/login?returnTo=https://example.com'])

    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('supports the English translation', async () => {
    await i18n.changeLanguage('en')
    renderPage()

    expect(
      screen.getByRole('heading', { level: 1, name: 'Log in' }),
    ).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Mobile number')).toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: 'Remember me' })).toBeChecked()
    expect(
      screen.getByRole('link', { name: 'Create a new account' }),
    ).toBeInTheDocument()
  })
})
