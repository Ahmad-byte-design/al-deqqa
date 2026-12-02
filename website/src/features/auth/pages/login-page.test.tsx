// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { AUTH_ROUTES } from '@/app/router/routes'
import { i18n } from '@/shared/lib/i18n'
import { LoginPage } from './login-page'

function renderPage(initialEntries = ['/auth/login']) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <LoginPage />
    </MemoryRouter>,
  )
}

describe('LoginPage', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('ar')
  })

  it('renders the Figma login copy and local social actions', () => {
    renderPage()

    expect(
      screen.getByRole('heading', { level: 1, name: 'تسجيل دخول' }),
    ).toBeInTheDocument()
    expect(screen.getByText('مرحبا بعودتك مجدداً')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('البريد الألكتروني')).toBeInTheDocument()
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

    await user.type(screen.getByPlaceholderText('البريد الألكتروني'), 'invalid')
    await user.click(screen.getByRole('button', { name: 'تسجيل دخول' }))

    expect(await screen.findByText('أدخل بريدًا إلكترونيًا صحيحًا')).toBeInTheDocument()
    expect(screen.getByText('أدخل كلمة المرور')).toBeInTheDocument()
  })

  it('announces the real integration boundary after a valid submission', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.type(
      screen.getByPlaceholderText('البريد الألكتروني'),
      'guest@example.com',
    )
    await user.type(screen.getByPlaceholderText('كلمة المرور'), 'secret123')
    await user.click(screen.getByRole('button', { name: 'تسجيل دخول' }))

    expect(await screen.findByRole('status')).toHaveTextContent(
      'تسجيل الدخول غير متصل بخدمة الهوية بعد.',
    )
  })

  it('handles forgot-password locally without faking a reset flow', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.click(screen.getByRole('button', { name: 'نسيت كلمة المرور؟' }))

    expect(await screen.findByRole('status')).toHaveTextContent(
      'استعادة كلمة المرور غير متصلة بخدمة الهوية بعد.',
    )
  })

  it('preserves the return notice only for a safe internal destination', async () => {
    const user = userEvent.setup()
    renderPage(['/auth/login?returnTo=/packages'])

    await user.type(
      screen.getByPlaceholderText('البريد الألكتروني'),
      'guest@example.com',
    )
    await user.type(screen.getByPlaceholderText('كلمة المرور'), 'secret123')
    await user.click(screen.getByRole('button', { name: 'تسجيل دخول' }))

    expect(await screen.findByRole('status')).toHaveTextContent(
      'بعد تسجيل الدخول ستعود إلى الصفحة التي طلبتها.',
    )
  })

  it('ignores an external returnTo value', async () => {
    const user = userEvent.setup()
    renderPage(['/auth/login?returnTo=https://example.com'])

    await user.type(
      screen.getByPlaceholderText('البريد الألكتروني'),
      'guest@example.com',
    )
    await user.type(screen.getByPlaceholderText('كلمة المرور'), 'secret123')
    await user.click(screen.getByRole('button', { name: 'تسجيل دخول' }))

    const status = await screen.findByRole('status')
    expect(status).not.toHaveTextContent(
      'بعد تسجيل الدخول ستعود إلى الصفحة التي طلبتها.',
    )
  })

  it('supports the English translation', async () => {
    await i18n.changeLanguage('en')
    renderPage()

    expect(
      screen.getByRole('heading', { level: 1, name: 'Log in' }),
    ).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Email address')).toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: 'Remember me' })).toBeChecked()
    expect(
      screen.getByRole('link', { name: 'Create a new account' }),
    ).toBeInTheDocument()
  })
})
