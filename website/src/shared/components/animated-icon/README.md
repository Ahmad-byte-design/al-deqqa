# Animated Icon

`AnimatedIcon` is a reusable wrapper for `.lottie` animations, implemented with `@lottiefiles/dotlottie-react`. Use it for icons that need animation while keeping assets registered by semantic name.

## Files and assets

- Component: `website/src/shared/components/animated-icon/`
- Animation assets: `website/public/lottie/`
- Animation registry: `website/src/shared/components/animated-icon/animation-registry.ts`

Only the `logo` animation is currently registered. The project otherwise prefers SVG icons; register a Lottie animation only when it is needed.

## Register an animation

1. Add the `.lottie` asset to `website/public/lottie/`.
2. Register its semantic name in `animation-registry.ts`:

   ```ts
   export const animationRegistry = {
     logo: '/lottie/logo.lottie',
     'my-icon': '/lottie/my-icon.lottie',
   } as const
   ```

3. Use the registered name with the component:

   ```tsx
   <AnimatedIcon name="my-icon" />
   ```

Register only assets that exist in `public/lottie/`. Choose names that describe the icon's meaning rather than its visual appearance.

## Usage

```tsx
import { AnimatedIcon } from '@/shared/components/animated-icon'

<AnimatedIcon name="logo" size={48} playWhenInView />

<AnimatedIcon
  name="logo"
  size={48}
  aria-label="Al-Deqqa logo"
  playWhenInView
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `AnimationName` | — | Semantic name from `animationRegistry`. Preferred over `src`. |
| `src` | `string` | — | Direct `.lottie` URL or data for an unregistered animation. |
| `size` | `number \| string` | `24` | Sets both dimensions unless `width` or `height` is provided. |
| `width` | `number \| string` | — | Overrides the width. |
| `height` | `number \| string` | — | Overrides the height. |
| `autoplay` | `boolean` | `false` | Start playback on mount. |
| `loop` | `boolean` | `true` | Loop playback when triggered. |
| `speed` | `number` | `1` | Playback speed multiplier. |
| `playOnHover` | `boolean` | `false` | Play on pointer hover or focus; pause on leave or blur. |
| `playWhenInView` | `boolean` | `false` | Play while near or within the viewport; pause when out of view. |
| `playOnClick` | `boolean` | `false` | Toggle playback on click or keyboard activation with Enter or Space. |
| `className` | `string` | — | CSS classes for the wrapper. |
| `style` | `CSSProperties` | — | Inline styles for the wrapper. |
| `aria-label` | `string` | — | Accessible label for meaningful icons. |
| `aria-hidden` | `boolean \| 'true' \| 'false'` | `true` when unlabeled | Whether to hide the icon from assistive technology. |
| `dotLottieRefCallback` | `(DotLottie \| null) => void` | — | Callback for accessing the DotLottie instance. |
| `onReady` | `() => void` | — | Callback invoked when the animation is ready. |

The component also accepts standard `HTMLDivElement` attributes.

## Playback and accessibility

- By default, the animation stays on its first frame and does not play automatically.
- Set `autoplay`, `playOnHover`, `playWhenInView`, or `playOnClick` to control playback.
- When `prefers-reduced-motion: reduce` is enabled, playback is suppressed and the icon stays on its first frame.
- Provide `aria-label` for meaningful icons. Unlabeled icons are hidden from assistive technology by default.
