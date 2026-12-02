import { useTranslation } from 'react-i18next'

type StepState = 'complete' | 'current' | 'upcoming'

export type BandStepId = 'preview' | 'details' | 'occasion' | 'confirm'

interface Step {
  id: BandStepId
  labelKey: string
}

interface BandStepperProps {
  /** The step the visitor is currently on. Earlier steps render as complete. */
  currentStep?: BandStepId
}

const STEPS: Step[] = [
  { id: 'preview', labelKey: 'bandDetails.steps.preview' },
  { id: 'details', labelKey: 'bandDetails.steps.details' },
  { id: 'occasion', labelKey: 'bandDetails.steps.occasion' },
  { id: 'confirm', labelKey: 'bandDetails.steps.confirm' },
]

function StepIcon({ state, id }: { state: StepState; id: BandStepId }) {
  const stroke = state === 'complete' ? '#FFFFFF' : state === 'current' ? '#1AA7A1' : '#708087'

  return (
    <span
      aria-hidden="true"
      className={[
        'relative flex size-11 items-center justify-center rounded-full border',
        state === 'complete' ? 'border-[#1AA7A1] bg-[#1AA7A1]' : '',
        state === 'current'
          ? 'border-[#1AA7A1] bg-white shadow-[0_0_0_6px_rgba(26,167,161,0.1)]'
          : '',
        state === 'upcoming' ? 'border-[#DCE3E5] bg-[#F8FAFA]' : '',
      ].join(' ')}
    >
      <svg fill="none" height="20" viewBox="0 0 20 20" width="20">
        {id === 'preview' && (
          <path d="M4.167 6.667h11.666M4.167 5h11.666v8.333H4.167z" stroke={stroke} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        )}
        {id === 'details' && (
          <>
            <path d="M4.167 17.5v-3.333A3.333 3.333 0 0 1 7.5 10.833h1.667a3.333 3.333 0 0 1 3.333 3.334V17.5" stroke={stroke} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d="M8.333 7.5a3.333 3.333 0 1 0 0-6.667 3.333 3.333 0 0 0 0 6.667Z" stroke={stroke} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d="M14.167 10.833 15.833 12.5l2.5-2.5" stroke={stroke} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </>
        )}
        {id === 'occasion' && (
          <>
            <path d="M2.5 8.333h15M2.5 5.833A1.667 1.667 0 0 1 4.167 4.167h11.666A1.667 1.667 0 0 1 17.5 5.833v10a1.667 1.667 0 0 1-1.667 1.667H4.167A1.667 1.667 0 0 1 2.5 15.833z" stroke={stroke} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d="M13.333 2.5v3.333M6.667 2.5v3.333" stroke={stroke} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </>
        )}
        {id === 'confirm' && (
          <path d="M4.167 10.417 7.5 13.75l8.333-8.333" stroke={stroke} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        )}
      </svg>
    </span>
  )
}

export function BandStepper({ currentStep = 'details' }: BandStepperProps) {
  const { t } = useTranslation('common')
  const currentIndex = Math.max(
    0,
    STEPS.findIndex((step) => step.id === currentStep),
  )

  return (
    <nav aria-label={t('bandDetails.steps.label')}>
      <ol className="relative mx-auto grid max-w-[1279px] grid-cols-4 gap-3 sm:gap-6">
        <div
          aria-hidden="true"
          className="absolute inset-x-[8%] top-5 hidden h-px bg-[#D8E0E2] sm:block"
        />
        {currentIndex > 0 ? (
          <div
            aria-hidden="true"
            className="absolute top-5 hidden h-0.5 bg-[#1AA7A1] sm:block"
            style={{
              insetInlineEnd: `${75 - currentIndex * 25}%`,
              insetInlineStart: '8%',
            }}
          />
        ) : null}
        {STEPS.map((step, index) => {
          const state: StepState =
            index < currentIndex ? 'complete' : index === currentIndex ? 'current' : 'upcoming'

          return (
            <li className="relative flex flex-col items-center gap-3 text-center" key={step.id}>
              <StepIcon id={step.id} state={state} />
              <span
                aria-current={state === 'current' ? 'step' : undefined}
                className={[
                  'text-[11px] leading-5 sm:text-xs',
                  state === 'current' ? 'font-bold text-[#0C726F]' : '',
                  state === 'complete' ? 'font-medium text-[#0C726F]' : '',
                  state === 'upcoming' ? 'font-medium text-[#727272]' : '',
                ].join(' ')}
              >
                {t(step.labelKey)}
              </span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
