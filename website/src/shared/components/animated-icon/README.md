# AnimatedIcon

Reusable `.lottie` icon component for the Al-Daqqa website, built on `@lottiefiles/dotlottie-react`.

## Location

- Component: `website/src/shared/components/animated-icon/`
- Assets: `website/public/lottie/*.lottie` (served as static files)
- Registry: `website/src/shared/components/animated-icon/animation-registry.ts`

## Current registry

Only `logo` is currently registered. Other `.lottie` assets were removed to keep icon usage SVG-first unless a Lottie asset is explicitly needed.

## Registering a New Animation

1. Export the animation as `.lottie` and place it in `website/public/lottie/`.
2. Add a semantic entry to `animationRegistry` in `animation-registry.ts`:

```ts
export const animationRegistry = {
  logo: '/lottie/logo.lottie',
  'my-icon': '/lottie/my-icon.lottie',
} as const
```

3. Use the semantic name with `<AnimatedIcon name="my-icon" />`.

Only register animations that exist in `public/lottie/`. Keep names semantic (what the icon means), not visual.

## Usage

```tsx
import { AnimatedIcon } from '@/shared/components/animated-icon'

<AnimatedIcon name="logo" size={48} playWhenInView />

<AnimatedIcon
  name="logo"
  size={48}
  aria-label="Al-Daqqa logo"
  playWhenInView
/>
```

## Props

| Prop | Type | Default | Notes |
|------|------|---------|-------|
| `name` | `AnimationName` | - | Semantic key from `animationRegistry`. Preferred over `src`. |
| `src` | `string` | - | Direct `.lottie` URL/data. Use when not in registry. |
| `size` | `number \| string` | `24` | Applied to width and height when explicit dimensions are omitted. |
| `width` | `number \| string` | - | Overrides width. |
| `height` | `number \| string` | - | Overrides height. |
| `autoplay` | `boolean` | `false` | Plays on mount. Disabled when user prefers reduced motion. |
| `loop` | `boolean` | `true` | Loops playback. Disabled when user prefers reduced motion. |
| `speed` | `number` | `1` | Playback speed multiplier. |
| `playOnHover` | `boolean` | `false` | Plays on hover/focus, pauses on leave/blur. |
| `playWhenInView` | `boolean` | `false` | Plays while the icon is near/in the viewport; pauses when it leaves. |
| `playOnClick` | `boolean` | `false` | Toggles/replays on click and keyboard (Enter/Space). |
| `className` | `string` | - | Wrapper classes; use for layout/sizing compatibility. |
| `style` | `CSSProperties` | - | Wrapper inline styles. |
| `aria-label` | `string` | - | Provide for meaningful icons. |
| `aria-hidden` | `boolean` | `true` when no label | Decorative icons are hidden by default. |
| `dotLottieRefCallback` | `(DotLottie \| null) => void` | - | Access DotLottie instance for controlled playback. |
| `onReady` | `() => void` | - | Called when animation is loaded. |

## Playback Behavior

- **Default**: static first frame, no autoplay. Loop defaults to true for when playback is triggered.
- **In view**: use `playWhenInView` for subtle motion while visible.
- **Hover/click**: available for interaction-driven playback.
- **Reduced motion**: when `prefers-reduced-motion: reduce` is active, playback is suppressed and the icon stays on the first frame.
