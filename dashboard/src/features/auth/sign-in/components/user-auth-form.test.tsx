import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, type RenderResult } from 'vitest-browser-react'
import { type Locator, userEvent } from 'vitest/browser'
import { UserAuthForm } from './user-auth-form'

const FORM_MESSAGES = {
  phoneEmpty: 'الرجاء إدخال رقم الهاتف',
  phoneMax: 'رقم الهاتف يجب ألا يتجاوز 30 حرفاً',
  passwordMin: 'كلمة المرور يجب أن تكون 8 أحرف على الأقل',
} as const

const navigate = vi.fn()
const mutateAsync = vi.fn()

vi.mock('@/features/auth/hooks', () => ({
  useLoginMutation: () => ({
    mutateAsync,
    isPending: false,
  }),
}))

vi.mock('@tanstack/react-router', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@tanstack/react-router')>()
  return {
    ...actual,
    useNavigate: () => navigate,
    useSearch: () => ({ redirect: undefined }),
    Link: ({
      children,
      to,
      className,
      ...rest
    }: {
      children?: React.ReactNode
      to: string
      className?: string
    }) => (
      <a href={to} className={className} {...rest}>
        {children}
      </a>
    ),
  }
})

describe('UserAuthForm', () => {
  describe('Rendering and validation', () => {
    let screen: RenderResult
    let phoneInput: Locator
    let passwordInput: Locator
    let signInButton: Locator

    beforeEach(async () => {
      vi.clearAllMocks()
      screen = await render(<UserAuthForm />)
      phoneInput = screen.getByLabelText(/رقم الهاتف/i)
      passwordInput = screen.getByLabelText(/كلمة المرور/i)
      signInButton = screen.getByRole('button', { name: /تسجيل الدخول/i })
    })

    it('renders fields and submit button', async () => {
      await expect.element(phoneInput).toBeInTheDocument()
      await expect.element(passwordInput).toBeInTheDocument()
      await expect.element(signInButton).toBeInTheDocument()
    })

    it('shows validation messages when submitting empty form', async () => {
      await userEvent.click(signInButton)

      await expect
        .element(screen.getByText(FORM_MESSAGES.phoneEmpty))
        .toBeInTheDocument()
      await expect
        .element(screen.getByText(FORM_MESSAGES.passwordMin))
        .toBeInTheDocument()
    })

    it('validates phone max length', async () => {
      await userEvent.fill(phoneInput, '0'.repeat(31))
      await userEvent.fill(passwordInput, 'password123')
      await userEvent.click(signInButton)

      await expect
        .element(screen.getByText(FORM_MESSAGES.phoneMax))
        .toBeInTheDocument()
    })

    it('validates password minimum length', async () => {
      await userEvent.fill(phoneInput, '0501234567')
      await userEvent.fill(passwordInput, 'short')
      await userEvent.click(signInButton)

      await expect
        .element(screen.getByText(FORM_MESSAGES.passwordMin))
        .toBeInTheDocument()
    })
  })

  describe('Redirect handling', () => {
    beforeEach(() => {
      vi.clearAllMocks()
      mutateAsync.mockResolvedValue({
        user: {
          id: 'user-123',
          phone: '0501234567',
          fullName: 'Admin User',
          role: 'admin',
        },
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
      })
    })

    it('navigates to default home when no redirect provided', async () => {
      const { getByLabelText, getByRole } = await render(<UserAuthForm />)

      await userEvent.fill(getByLabelText(/رقم الهاتف/i), '0501234567')
      await userEvent.fill(getByLabelText(/كلمة المرور/i), 'password123')

      await userEvent.click(getByRole('button', { name: /تسجيل الدخول/i }))

      await vi.waitFor(() => expect(mutateAsync).toHaveBeenCalledOnce())
      await vi.waitFor(() =>
        expect(navigate).toHaveBeenCalledWith({
          to: '/',
        })
      )
    })

    it('navigates to explicit redirectTo prop', async () => {
      const { getByLabelText, getByRole } = await render(
        <UserAuthForm redirectTo='/settings' />
      )

      await userEvent.fill(getByLabelText(/رقم الهاتف/i), '0501234567')
      await userEvent.fill(getByLabelText(/كلمة المرور/i), 'password123')

      await userEvent.click(getByRole('button', { name: /تسجيل الدخول/i }))

      await vi.waitFor(() => expect(mutateAsync).toHaveBeenCalledOnce())

      await vi.waitFor(() =>
        expect(navigate).toHaveBeenCalledWith({
          to: '/settings',
        })
      )
    })
  })

  describe('Redirect handling with router search param', () => {
    it('navigates to router search redirect when no prop provided', async () => {
      vi.clearAllMocks()
      mutateAsync.mockResolvedValue({
        user: {
          id: 'user-123',
          phone: '0501234567',
          fullName: 'Admin User',
          role: 'admin',
        },
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
      })

      // Reset the mock to return a redirect
      const mockUseSearch = vi.fn(() => ({ redirect: '/bands' }))
      vi.mocked(await import('@tanstack/react-router')).useSearch =
        mockUseSearch as never

      const { getByLabelText, getByRole } = await render(<UserAuthForm />)

      await userEvent.fill(getByLabelText(/رقم الهاتف/i), '0501234567')
      await userEvent.fill(getByLabelText(/كلمة المرور/i), 'password123')

      await userEvent.click(getByRole('button', { name: /تسجيل الدخول/i }))

      await vi.waitFor(() => expect(mutateAsync).toHaveBeenCalledOnce())

      await vi.waitFor(() =>
        expect(navigate).toHaveBeenCalledWith({
          to: '/bands',
        })
      )
    })

    it('prioritizes explicit prop over router search param', async () => {
      vi.clearAllMocks()
      mutateAsync.mockResolvedValue({
        user: {
          id: 'user-123',
          phone: '0501234567',
          fullName: 'Admin User',
          role: 'admin',
        },
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
      })

      // Reset the mock to return a redirect
      const mockUseSearch = vi.fn(() => ({ redirect: '/bands' }))
      vi.mocked(await import('@tanstack/react-router')).useSearch =
        mockUseSearch as never

      const { getByLabelText, getByRole } = await render(
        <UserAuthForm redirectTo='/settings' />
      )

      await userEvent.fill(getByLabelText(/رقم الهاتف/i), '0501234567')
      await userEvent.fill(getByLabelText(/كلمة المرور/i), 'password123')

      await userEvent.click(getByRole('button', { name: /تسجيل الدخول/i }))

      await vi.waitFor(() => expect(mutateAsync).toHaveBeenCalledOnce())

      // Should use explicit prop, not search param
      await vi.waitFor(() =>
        expect(navigate).toHaveBeenCalledWith({
          to: '/settings',
        })
      )
    })
  })
})
