import { useTranslation } from 'react-i18next'
import { EVENT_DESIGN_STEPS } from '../data/event-design-content'
import type { EventDesignStepId } from '../types/event-design.types'

interface EventDesignStepperProps {
  currentStep?: EventDesignStepId
}

/**
 * Four-step progress indicator for the custom event wizard.
 * The active chip uses the deep brand colour; future steps stay neutral.
 */
export function EventDesignStepper({
  currentStep = 'preferences',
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
              <span
                aria-current={isCurrent ? 'step' : undefined}
                className={[
                  'flex h-9 shrink-0 items-center gap-2 rounded-full px-3 py-2 text-sm font-bold leading-5 whitespace-nowrap',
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
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
