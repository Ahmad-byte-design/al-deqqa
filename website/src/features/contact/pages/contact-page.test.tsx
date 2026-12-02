// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { i18n } from '@/shared/lib/i18n'
import { ContactPage } from './contact-page'

function renderPage() {
  return render(<ContactPage />)
}

describe('ContactPage', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('ar')
  })

  it('renders the Figma contact structure and sample-details notice', () => {
    renderPage()

    expect(
      screen.getByRole('heading', { level: 1, name: 'تواصل معنا' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'ماذا تقدم منصة عالدقة؟' }),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(9)
    expect(
      screen.getByRole('heading', { level: 2, name: 'خلّينا نسمع منك!' }),
    ).toBeInTheDocument()
    expect(screen.getByText('معلومات التواصل')).toBeInTheDocument()
    expect(screen.getByText('+963 912345678')).toBeInTheDocument()
    expect(screen.getByText('info@gmail.com')).toBeInTheDocument()
    expect(screen.getByText('Syria , Damascus')).toBeInTheDocument()
    expect(
      screen.getByText(/بيانات العرض مأخوذة من التصميم/),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'تواصل معنا مباشرة عبر واتساب',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'تواصل عبر واتساب' }),
    ).toBeInTheDocument()
  })

  it('validates required fields and reports the real integration boundary', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.click(screen.getByRole('button', { name: 'إرسال' }))
    expect(await screen.findAllByRole('alert')).toHaveLength(3)

    await user.type(screen.getByLabelText('الاسم *'), 'ليان العباس')
    await user.type(screen.getByLabelText('رقم الهاتف *'), '+963 912345678')
    await user.selectOptions(screen.getByLabelText('نوع الاستفسار *'), 'customer')
    await user.click(screen.getByRole('button', { name: 'إرسال' }))

    expect(await screen.findByRole('status')).toHaveTextContent(
      'إرسال الرسالة غير متصل بخدمة الخلفية بعد.',
    )
  })

  it('does not fake a WhatsApp handoff', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.click(screen.getByRole('button', { name: 'تواصل عبر واتساب' }))

    expect(await screen.findByRole('status')).toHaveTextContent(
      'واتساب غير متصل برقم موثق بعد.',
    )
  })

  it('supports the English translation', async () => {
    await i18n.changeLanguage('en')
    renderPage()

    expect(
      screen.getByRole('heading', { level: 1, name: 'Contact us' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'What does Al-Daqqa offer?' }),
    ).toBeInTheDocument()
    expect(screen.getByLabelText('Name *')).toBeInTheDocument()
    expect(screen.getByLabelText('Phone number *')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Chat on WhatsApp' }),
    ).toBeInTheDocument()
  })
})
