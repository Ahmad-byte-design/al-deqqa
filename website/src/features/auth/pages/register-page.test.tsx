// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { beforeAll, describe, expect, it } from 'vitest'
import { i18n } from '@/shared/lib/i18n'
import { RegisterPage } from './register-page'

function renderPage() {
  return render(
    <MemoryRouter>
      <RegisterPage />
    </MemoryRouter>,
  )
}

describe('RegisterPage', () => {
  beforeAll(async () => {
    await i18n.changeLanguage('ar')
  })

  it('renders the Figma register copy and local social actions', () => {
    renderPage()

    expect(
      screen.getByRole('heading', { level: 1, name: 'إنشاء حساب جديد' }),
    ).toBeInTheDocument()
    expect(screen.getByText('انضم إلينا الأن')).toBeInTheDocument()
    expect(screen.getByLabelText('الاسم الكامل')).toBeInTheDocument()
    expect(screen.getByLabelText('رقم الجوال')).toBeInTheDocument()
    expect(screen.getByLabelText('البريد الإلكتروني')).toBeInTheDocument()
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
    expect(screen.getByText('أدخل بريدًا إلكترونيًا صحيحًا')).toBeInTheDocument()
    expect(
      screen.getByText('يجب ألا تقل كلمة المرور عن ٨ أحرف'),
    ).toBeInTheDocument()
    expect(
      screen.getByText('وافق على الشروط والأحكام للمتابعة'),
    ).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('announces the local-only result after a valid submission', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.type(screen.getByLabelText('الاسم الكامل'), 'أحمد العلي')
    await user.type(screen.getByLabelText('رقم الجوال'), '0551234567')
    await user.type(screen.getByLabelText('البريد الإلكتروني'), 'ahmad@example.com')
    await user.type(screen.getByLabelText('كلمة المرور'), 'password123')
    await user.type(screen.getByLabelText('تأكيد كلمة السر'), 'password123')
    await user.click(screen.getByLabelText('أوافق على الشروط والأحكام'))
    await user.click(screen.getByRole('button', { name: 'إنشاء حساب' }))

    expect(await screen.findByRole('status')).toHaveTextContent(
      'إنشاء الحساب غير متصل بخدمة الهوية بعد.',
    )
    expect(screen.queryByText('أدخل الاسم الكامل')).not.toBeInTheDocument()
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
