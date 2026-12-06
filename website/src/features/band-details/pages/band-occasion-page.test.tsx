// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { i18n } from '@/shared/lib/i18n'
import { BandOccasionPage } from './band-occasion-page'
import { BandSuccessPage } from './band-success-page'

function renderPage(path = '/packages/leiali-al-sham/occasion') {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  })

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/packages/:bandId/occasion" element={<BandOccasionPage />} />
          <Route path="/packages/:bandId/success" element={<BandSuccessPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

describe('BandOccasionPage', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('ar')
  })

  it('renders the occasion step with schedule, place, and pricing', () => {
    renderPage()

    expect(
      screen.getByRole('heading', { level: 1, name: 'تفاصيل المناسبة' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 3, name: 'موعد المناسبة' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 3, name: 'مكان المناسبة' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 3, name: 'نوع المكان' }),
    ).toBeInTheDocument()
    expect(screen.getByLabelText('الوقت')).toBeInTheDocument()
    expect(screen.getByLabelText('اليوم')).toBeInTheDocument()
    expect(screen.getByLabelText('التاريخ')).toBeInTheDocument()
    expect(screen.getByLabelText('العنوان')).toBeInTheDocument()
    expect(screen.getByLabelText('المنطقة')).toBeInTheDocument()
    expect(screen.getByText('تفاصيل التكلفة')).toBeInTheDocument()
    expect(screen.getByText('الإجمالي')).toBeInTheDocument()
    expect(screen.getByText('العربون')).toBeInTheDocument()
  })

  it('shows outdoor-specific fields by default and hides them for indoor venues', async () => {
    const user = userEvent.setup()
    renderPage()

    expect(screen.getByText('تفاصيل المكان الخارجي')).toBeInTheDocument()
    expect(screen.getByText('التصاريح')).toBeInTheDocument()

    await user.click(screen.getByRole('radio', { name: /داخلي/ }))

    expect(screen.queryByText('تفاصيل المكان الخارجي')).not.toBeInTheDocument()
    expect(screen.queryByText('التصاريح')).not.toBeInTheDocument()
  })

  it('redirects unauthenticated users to login when continuing', async () => {
    const user = userEvent.setup()
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
    })

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/packages/leiali-al-sham/occasion']}>
          <Routes>
            <Route path="/packages/:bandId/occasion" element={<BandOccasionPage />} />
            <Route path="/auth/login" element={<div>login-page</div>} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>,
    )

    await user.click(screen.getByRole('button', { name: /متابعة التأكيد/ }))

    expect(await screen.findByText('login-page')).toBeInTheDocument()
  })

  it('supports the English translation', async () => {
    await i18n.changeLanguage('en')
    renderPage()

    expect(
      screen.getByRole('heading', { level: 1, name: 'Occasion details' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Occasion schedule')).toBeInTheDocument()
    expect(screen.getByText('Cost breakdown')).toBeInTheDocument()
  })
})
