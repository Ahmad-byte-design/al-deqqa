import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Reveal } from '@/shared/components/motion'
import { AppImage } from '@/shared/components/app-image'
import { Button } from '@/shared/components/button'
import { EventDesignSection } from '../components/event-design-section'
import { EventDesignStepper } from '../components/event-design-stepper'
import {
  IconOptionButton,
  TextOptionButton,
} from '../components/event-option-button'
import { useEventDesignOptions } from '../hooks/use-event-design-options'

function toggleValue(values: string[], id: string): string[] {
  return values.includes(id)
    ? values.filter((value) => value !== id)
    : [...values, id]
}

/** First step of the custom event-designer flow. */
export function EventDesignPage() {
  const { t } = useTranslation('common')
  const { occasions, regionalGroups, styles: styleOptions } = useEventDesignOptions()
  const [occasion, setOccasion] = useState('wedding')
  const [styles, setStyles] = useState<string[]>(['asian', 'arab'])
  const [regionalStyles, setRegionalStyles] = useState<string[]>([])
  const [scheduleUnknown, setScheduleUnknown] = useState(true)
  const [startTime, setStartTime] = useState('')
  const [eventDate, setEventDate] = useState('')
  const [saved, setSaved] = useState(false)

  const selectOccasion = (id: string) => {
    setOccasion(id)
    setSaved(false)
  }

  const selectStyle = (id: string) => {
    setStyles((current) => toggleValue(current, id))
    setSaved(false)
  }

  const selectRegionalStyle = (id: string) => {
    setRegionalStyles((current) => toggleValue(current, id))
    setSaved(false)
  }

  const updateSchedule = (value: string, setValue: (next: string) => void) => {
    setValue(value)
    setScheduleUnknown(false)
    setSaved(false)
  }

  return (
    <section
      aria-labelledby="event-design-title"
      className="relative min-h-screen overflow-hidden bg-event-canvas pb-10"
    >
      <div className="relative mx-auto flex w-full max-w-[1248px] flex-col gap-8 px-4 pt-10 sm:px-6 lg:pt-12">
        <Reveal distance={14}>
          <EventDesignStepper currentStep="preferences" />
        </Reveal>

        <Reveal distance={20}>
          <header className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex max-w-[420px] flex-col items-start gap-3 text-right">
              <p className="flex items-center gap-2 text-sm leading-5 font-bold text-[#27847F]">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-[#2CBCB6]"
                />
                {t('events.design.eyebrow')}
              </p>
              <h1
                className="text-3xl leading-tight font-bold text-event-heading sm:text-4xl sm:leading-[45px]"
                id="event-design-title"
              >
                {t('events.design.title')}
              </h1>
              <p className="max-w-[338px] text-lg leading-[29px] font-normal text-[#507780]">
                {t('events.design.subtitle')}
              </p>
            </div>

            <AppImage
              alt={t('events.design.heroAlt')}
              className="h-[150px] w-full max-w-[288px] self-start rounded-[24px] object-cover sm:h-[192px] sm:self-auto"
              height={192}
              src="/images/events/hero/darbuka.png"
              width={288}
            />
          </header>
        </Reveal>

        <form
          className="flex flex-col gap-6"
          onSubmit={(event) => {
            event.preventDefault()
            setSaved(true)
          }}
        >
          <Reveal distance={22}>
            <EventDesignSection
              headingId="event-occasion-heading"
              helper={t('events.design.sections.occasion.helper')}
              number={1}
              title={t('events.design.sections.occasion.title')}
            >
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {occasions.map((option) => (
                  <IconOptionButton
                    iconSrc={option.iconSrc}
                    key={option.id}
                    label={option.label ?? t(option.labelKey)}
                    onSelect={() => selectOccasion(option.id)}
                    selected={occasion === option.id}
                  />
                ))}
              </div>
            </EventDesignSection>
          </Reveal>

          <Reveal distance={22}>
            <EventDesignSection
              headingId="event-style-heading"
              helper={t('events.design.sections.style.helper')}
              number={2}
              title={t('events.design.sections.style.title')}
            >
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {styleOptions.map((option) => (
                  <IconOptionButton
                    iconSrc={option.iconSrc}
                    key={option.id}
                    label={option.label ?? t(option.labelKey)}
                    onSelect={() => selectStyle(option.id)}
                    selected={styles.includes(option.id)}
                  />
                ))}
              </div>
            </EventDesignSection>
          </Reveal>

          <Reveal distance={22}>
            <EventDesignSection
              headingId="event-regional-heading"
              helper={t('events.design.sections.regional.helper')}
              number={3}
              title={t('events.design.sections.regional.title')}
            >
              <div className="flex flex-col gap-5">
                {regionalGroups.map((group) => {
                  const labelId = `event-regional-${group.id}-label`

                  return (
                    <div
                      aria-labelledby={labelId}
                      className="flex flex-col gap-3"
                      key={group.id}
                      role="group"
                    >
                      <p
                        className="text-right text-sm leading-5 font-bold text-[#688087]"
                        id={labelId}
                      >
                        {t(group.labelKey)}
                      </p>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {group.options.map((option) => (
                          <TextOptionButton
                            key={option.id}
                            label={option.label ?? t(option.labelKey)}
                            onSelect={() => selectRegionalStyle(option.id)}
                            selected={regionalStyles.includes(option.id)}
                          />
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </EventDesignSection>
          </Reveal>

          <Reveal distance={22}>
            <EventDesignSection
              headingId="event-schedule-heading"
              helper={t('events.design.sections.schedule.helper')}
              number={5}
              title={t('events.design.sections.schedule.title')}
            >
              <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_296px_296px] lg:items-end">
                <label
                  className="flex min-h-12 cursor-pointer items-center justify-end gap-3 text-right text-base leading-6 font-normal text-event-heading"
                  htmlFor="event-date-unknown"
                >
                  <span>{t('events.design.sections.schedule.unknown')}</span>
                  <input
                    checked={scheduleUnknown}
                    className="size-5 shrink-0 rounded-[2.5px] border border-[#767676] accent-event-heading"
                    id="event-date-unknown"
                    onChange={() => setScheduleUnknown(true)}
                    type="radio"
                  />
                </label>

                <div className="flex flex-col gap-2">
                  <label
                    className="text-right text-sm leading-5 font-normal text-event-heading"
                    htmlFor="event-start-time"
                  >
                    {t('events.design.sections.schedule.startTime')}
                  </label>
                  <input
                    className="h-[49px] w-full rounded-xl border border-[#DCE5E4] bg-white px-3 text-base leading-6 text-event-heading outline-none transition focus:border-event-heading/60 focus:ring-2 focus:ring-event-heading/10"
                    dir="ltr"
                    id="event-start-time"
                    onChange={(event) =>
                      updateSchedule(event.target.value, setStartTime)
                    }
                    type="time"
                    value={startTime}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    className="text-right text-sm leading-5 font-normal text-event-heading"
                    htmlFor="event-date"
                  >
                    {t('events.design.sections.schedule.date')}
                  </label>
                  <input
                    className="h-[49px] w-full rounded-xl border border-[#DCE5E4] bg-white px-3 text-base leading-6 text-event-heading outline-none transition focus:border-event-heading/60 focus:ring-2 focus:ring-event-heading/10"
                    dir="ltr"
                    id="event-date"
                    onChange={(event) =>
                      updateSchedule(event.target.value, setEventDate)
                    }
                    type="date"
                    value={eventDate}
                  />
                </div>
              </div>
            </EventDesignSection>
          </Reveal>

          <div className="flex flex-wrap items-center justify-between gap-6 py-5">
            <AppImage
              alt=""
              aria-hidden="true"
              className="hidden h-[151px] w-[139px] object-contain sm:block"
              height={151}
              src="/images/register/plant-decoration.webp"
              width={139}
            />

            <Button
              className="w-full gap-8 sm:w-[256px]"
              type="submit"
              variant="primary"
            >
              <span aria-hidden="true">←</span>
              {t('events.design.cta')}
            </Button>
          </div>

          <p
            aria-live="polite"
            className="min-h-6 text-right text-sm leading-5 font-medium text-event-help"
            role="status"
          >
            {saved ? t('events.design.saved') : ''}
          </p>
        </form>
      </div>
    </section>
  )
}
