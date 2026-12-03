import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, type RenderResult } from 'vitest-browser-react'
import { type Locator, userEvent } from 'vitest/browser'
import { UserAuthForm } from './user-auth-form'

const FORM_MESSAGES = {
  phoneEmpty: 'الرجاء إدخال رقم الهاتف',
  phoneInvalid: 'الرجاء إدخال رقم هاتف صحيح',
  passwordEmpty: 'الرجاء إدخال كلمة المرور',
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
  describe('Rendering without redirectTo', () => {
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
        .element(screen.getByText(FORM_MESSAGES.passwordEmpty))
        .toBeInTheDocument()
    })

    it('authenticates and navigates on success', async () => {
      mutateAsync.mockResolvedValue({
        user: {
          id: 'user-123',
          phone: '+966500000000',
          fullName: 'Admin User',
          role: 'admin',
        },
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
      })

      await userEvent.fill(phoneInput, '+966500000000')
      await userEvent.fill(passwordInput, 'password123')

      await userEvent.click(signInButton)

      await vi.waitFor(() => expect(mutateAsync).toHaveBeenCalledOnce())
      expect(mutateAsync).toHaveBeenCalledWith({
        phone: '+966500000000',
        password: 'password123',
      })

      await vi.waitFor(() => expect(navigate).toHaveBeenCalled())
    })
  })

  it('navigates to redirectTo when provided', async () => {
    vi.clearAllMocks()
    
    mutateAsync.mockResolvedValue({
      user: {
        id: 'user-123',
        phone: '+966500000000',
        fullName: 'Admin User',
        role: 'admin',
      },
      accessToken: 'mock-access-token',
      refreshToken: 'mock-refresh-token',
    })

    const { getByLabelText, getByRole } = await render(
      <UserAuthForm redirectTo='/settings' />
    )

    await userEvent.fill(getByLabelText(/رقم الهاتف/i), '+966500000000')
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
