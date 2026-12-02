import { REGISTER_ASSETS } from './register-content'

/**
 * Local assets recovered from frame 318:609.
 *
 * The supplied login and register frames reuse identical image hashes and SVG
 * geometry for the brand mark, artwork and field icons, so the login page points
 * at the already optimized register assets instead of duplicating them.
 */
export const LOGIN_ASSETS = {
  logo: REGISTER_ASSETS.logo,
  hero: REGISTER_ASSETS.hero,
  ribbons: REGISTER_ASSETS.ribbons,
  cornerDecoration: REGISTER_ASSETS.plantDecoration,
  topDecoration: REGISTER_ASSETS.topDecoration,
  emailIcon: REGISTER_ASSETS.emailIcon,
  lockIcon: REGISTER_ASSETS.lockIcon,
  arrowIcon: REGISTER_ASSETS.arrowIcon,
  googleIcon: REGISTER_ASSETS.googleIcon,
  appleIcon: REGISTER_ASSETS.appleIcon,
} as const
