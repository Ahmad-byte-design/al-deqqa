import type { CoreValue, PerformerImage } from '../types/about.types'

/** Local copies of every static asset referenced by Figma node 134:1850. */
export const aboutAssets = {
  diamondSmall: '/images/about/hero/diamond-small.svg',
  diamondLarge: '/images/about/hero/diamond-large.svg',
  takhtEnsemble: '/images/about/story/takht-ensemble.png',
  calendarIcon: '/images/about/story/calendar-icon.svg',
  gemIcon: '/images/about/cards/gem-icon.svg',
  targetIcon: '/images/about/cards/target-icon.svg',
  eyeIcon: '/images/about/cards/eye-icon.svg',
  arabesque: '/images/about/banner/arabesque.svg',
  lanterns: '/images/about/banner/lanterns.png',
  dividerWaveA: '/images/about/dividers/divider-wave-a.svg',
  dividerWaveB: '/images/about/dividers/divider-wave-b.svg',
  navUnderline: '/images/about/nav/underline.svg',
} as const

/** Right-to-left order: percussion → oud → folkloric performer → dervish. */
export const heroPerformers: PerformerImage[] = [
  {
    id: 'percussionist',
    src: '/images/about/hero/percussionist.png',
    altKey: 'about.figma.alts.percussionist',
    cropWidth: '376.76%',
    cropLeft: '-138.38%',
    frameHeight: 300,
    wrapperHeight: 300,
    wrapperPaddingBottom: 0,
  },
  {
    id: 'oud',
    src: '/images/about/hero/oud-musician.png',
    altKey: 'about.figma.alts.oud',
     cropWidth: '376.76%',
    cropLeft: '-138.38%',
    frameHeight: 300,
    wrapperHeight: 300,
    wrapperPaddingBottom: 0,
  },
  {
    id: 'folkloric',
    src: '/images/about/hero/folkloric-performer.png',
    altKey: 'about.figma.alts.folkloric',
    cropWidth: '376.76%',
    cropLeft: '-138.38%',
    frameHeight: 300,
    wrapperHeight: 300,
    wrapperPaddingBottom: 0,
  },
  {
    id: 'dervish',
    src: '/images/about/hero/whirling-dervish.png',
    altKey: 'about.figma.alts.dervish',
    cropWidth: '376.76%',
    cropLeft: '-138.38%',
    frameHeight: 300,
    wrapperHeight: 300,
    wrapperPaddingBottom: 0,
  },
]

/** Layer offsets mirror the Figma vector groups inside each 24×24 icon. */
export const coreValues: CoreValue[] = [
  {
    id: 'professionalism',
    labelKey: 'about.figma.values.professionalism',
    iconParts: [
      {
        src: '/images/about/cards/professionalism-1.svg',
        inset: '45.83% 22.92% 12.5% -2.08%',
      },
      {
        src: '/images/about/cards/professionalism-2.svg',
        inset: '0% 33.33% 66.67% 8.33%',
      },
      {
        src: '/images/about/cards/professionalism-3.svg',
        inset: '46.55% -29.16% 12.5% 75%',
      },
      {
        src: '/images/about/cards/professionalism-4.svg',
        inset: '0.54% -12.45% 42.17% 58.42%',
      },
    ],
  },
  {
    id: 'quality',
    labelKey: 'about.figma.values.quality',
    iconParts: [
      {
        src: '/images/about/cards/quality-1.svg',
        inset: '4.17% 16.67% 45.83% 16.67%',
      },
      {
        src: '/images/about/cards/quality-2.svg',
        inset: '57.81% 14.93% 35.27% 14.93%',
      },
    ],
  },
  {
    id: 'authenticity',
    labelKey: 'about.figma.values.authenticity',
    iconParts: [
      {
        src: '/images/about/cards/authenticity.svg',
        inset: '3.07% 13.04% 19.06% 2.62%',
      },
    ],
  },
]
