import { useTranslation } from 'react-i18next'
import { EVENT_DESIGN_STEPS } from '../data/event-design-content'
import type { EventDesignStepId } from '../types/event-design.types'

interface EventDesignStepperProps {
  currentStep?: EventDesignStepId
  onStepSelect?: (step: EventDesignStepId) => void
}

/**
 * Four-step progress indicator for the custom event wizard.
 * The active chip uses the deep brand colour; future steps stay neutral.
 */
export function EventDesignStepper({
  currentStep = 'preferences',
  onStepSelect,
}: EventDesignStepperProps) {
  const { t } = useTranslation('common')
  const currentIndex = Math.max(
    0,
    EVENT_DESIGN_STEPS.findIndex((step) => step.id === currentStep),
  )

  return (
    <nav
      aria-label={t('events.design.stepper.label')}
      className="mx-auto w-full max-w-[930px]"
    >
      <ol className="flex w-full items-center gap-2 overflow-x-auto pb-1 md:min-w-0 md:overflow-visible">
        {EVENT_DESIGN_STEPS.map((step, index) => {
          const isCurrent = index === currentIndex

          return (
            <li
              className="flex shrink-0 items-center gap-2 md:min-w-0 md:flex-1 last:flex-none"
              key={step.id}
            >
              {index > 0 ? (
                <span
                  aria-hidden="true"
                  className="h-px min-w-2 flex-1 bg-event-step-line"
                />
              ) : null}
              {onStepSelect && index < currentIndex ? (
                <button
                  aria-label={t(step.labelKey)}
                  className="flex h-9 shrink-0 items-center gap-2 rounded-full bg-[#ECECEC] px-3 py-2 text-sm leading-5 font-bold whitespace-nowrap text-[#6E777C] transition-colors hover:bg-[#DFE7E7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-event-heading"
                  onClick={() => onStepSelect(step.id)}
                  type="button"
                >
                  <span className="hidden md:inline">{t(step.labelKey)}</span>
                  <span className="flex size-5 items-center justify-center rounded-full bg-white/70 text-xs leading-4 text-[#6E777C]">
                    {index + 1}
                  </span>
                </button>
              ) : (
                <span
                  aria-current={isCurrent ? 'step' : undefined}
                  className={[
                    'flex h-9 shrink-0 items-center gap-2 rounded-full px-3 py-2 text-sm leading-5 font-bold whitespace-nowrap',
                    isCurrent
                      ? 'bg-event-heading text-white'
                      : 'bg-[#ECECEC] text-[#6E777C]',
                  ].join(' ')}
                >
                  <span className={isCurrent ? undefined : 'hidden md:inline'}>
                    {t(step.labelKey)}
                  </span>
                  <span
                    className={[
                      'flex size-5 items-center justify-center rounded-full text-xs leading-4',
                      isCurrent
                        ? 'bg-white text-event-heading'
                        : 'bg-white/70 text-[#6E777C]',
                    ].join(' ')}
                  >
                    {index + 1}
                  </span>
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
