// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import {
  buttonVariantBannerOutline,
  buttonVariantContact,
  buttonVariantContinue,
  buttonVariantHeroOutline,
  buttonVariantHeroPrimary,
  buttonVariantLogin,
  buttonVariantLoginSocial,
  buttonVariantOutline,
  buttonVariantOutlineTinted,
  buttonVariantPanelOutline,
  buttonVariantPrimary,
  buttonVariantPrimaryCompact,
  buttonVariantRegister,
  buttonVariantRegisterSocial,
  buttonVariantSecondary,
  buttonVariantSecondaryCompact,
  buttonVariantWhatsapp,
} from '@/shared/styles/classes'
import { Button } from './ui/button/button'
import { buttonVariants } from './ui/button/button-variants'

describe('Button', () => {
  it('defaults to the primary variant and a safe button type', () => {
    render(<Button>Save</Button>)

    const button = screen.getByRole('button', { name: 'Save' })
    expect(button).toHaveAttribute('type', 'button')
    expect(button.className).toContain(buttonVariantPrimary)
  })

  it.each([
    ['primary', buttonVariantPrimary],
    ['secondary', buttonVariantSecondary],
    ['outline', buttonVariantOutline],
    ['outlineTinted', buttonVariantOutlineTinted],
    ['primaryCompact', buttonVariantPrimaryCompact],
    ['secondaryCompact', buttonVariantSecondaryCompact],
    ['heroOutline', buttonVariantHeroOutline],
    ['heroPrimary', buttonVariantHeroPrimary],
    ['panelOutline', buttonVariantPanelOutline],
    ['bannerOutline', buttonVariantBannerOutline],
    ['continue', buttonVariantContinue],
    ['register', buttonVariantRegister],
    ['registerSocial', buttonVariantRegisterSocial],
    ['login', buttonVariantLogin],
    ['loginSocial', buttonVariantLoginSocial],
    ['contact', buttonVariantContact],
    ['whatsapp', buttonVariantWhatsapp],
  ] as const)('applies the %s variant classes', (variant, expected) => {
    render(<Button variant={variant}>{variant}</Button>)

    expect(screen.getByRole('button', { name: variant }).className).toContain(
      expected,
    )
  })

  it('merges caller classes and forwards native props', () => {
    render(
      <Button className="custom-class" disabled type="submit">
        Submit
      </Button>,
    )

    const button = screen.getByRole('button', { name: 'Submit' })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('type', 'submit')
    expect(button.className).toContain('custom-class')
  })

  it('exposes every recovered Figma style', () => {
    expect(buttonVariants).toHaveLength(17)
  })
})
