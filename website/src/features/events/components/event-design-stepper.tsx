import { CalendarDays, Check, ClipboardCheck, Music2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { EVENT_DESIGN_STEPS } from '../data/event-design-content'
import type { EventDesignStepId } from '../types/event-design.types'

interface EventDesignStepperProps {
  currentStep?: EventDesignStepId
  onStepSelect?: (step: EventDesignStepId) => void
}

const STEP_ICONS = {
  preferences: Check,
  program: Music2,
  details: CalendarDays,
  review: ClipboardCheck,
} as const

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
    <nav aria-label={t('events.design.stepper.label')} className="w-full">
      <ol className="flex w-full items-start">
        {EVENT_DESIGN_STEPS.map((step, index) => {
          const isCurrent = index === currentIndex
          const isCompleted = index < currentIndex
          const isUpcoming = index > currentIndex
          const Icon = STEP_ICONS[step.id]
          const canSelect = Boolean(onStepSelect) && isCompleted

          const circle = (
            <span
              className={[
                'relative flex size-[43px] shrink-0 items-center justify-center rounded-full border transition',
                isCompleted
                  ? 'border-[#1AA7A1] bg-[#1AA7A1] text-white'
                  : isCurrent
                    ? 'border-[#D8E0E2] bg-white text-[#1AA7A1] shadow-[0_0_0_6px_rgba(26,167,161,0.1)]'
                    : 'border-[#818080]/60 bg-[#F8FAFA] text-[#818080]',
              ].join(' ')}
            >
              <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
            </span>
          )

          return (
            <li
              className={['flex min-w-0 flex-1 items-start', index === EVENT_DESIGN_STEPS.length - 1 ? 'flex-none' : ''].join(' ')}
              key={step.id}
            >
              <div className="flex w-full min-w-0 items-start">
                <div className="flex shrink-0 flex-col items-center gap-3">
                  {canSelect ? (
                    <button
                      aria-label={t(step.labelKey)}
                      className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1AA7A1]"
                      onClick={() => onStepSelect?.(step.id)}
                      type="button"
                    >
                      {circle}
                    </button>
                  ) : (
                    <span aria-current={isCurrent ? 'step' : undefined}>{circle}</span>
                  )}
                  <span
                    className={[
                      'text-center text-[13px] font-medium leading-[18px] sm:text-[15px]',
                      isCompleted ? 'text-[#0C726F]' : isCurrent ? 'text-[#0C726F]' : 'text-[#727272]',
                      isUpcoming ? 'opacity-70' : '',
                    ].join(' ')}
                  >
                    {t(step.labelKey)}
                  </span>
                </div>

                {index < EVENT_DESIGN_STEPS.length - 1 ? (
                  <div className="mt-[21px] flex min-w-[16px] flex-1 items-center px-2 sm:px-4" aria-hidden="true">
                    <span className="relative h-px w-full bg-[#D8DEE0]">
                      <span
                        className={[
                          'absolute inset-y-0 right-0 h-full bg-[#1AA7A1] transition-all',
                          isCompleted ? 'w-full' : isCurrent ? 'w-1/2' : 'w-0',
                        ].join(' ')}
                      />
                    </span>
                  </div>
                ) : null}
              </div>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
