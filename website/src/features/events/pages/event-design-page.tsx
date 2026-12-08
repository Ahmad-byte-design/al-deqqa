import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, ArrowRight, LoaderCircle } from 'lucide-react'
import { buildLoginUrl, PUBLIC_ROUTES } from '@/app/router/routes'
import { useAuthStore } from '@/features/auth/store/auth-store'
import { useCreateBookingMutation } from '@/features/band-details/hooks/use-create-booking-mutation'
import { AppImage } from '@/shared/components/app-image'
import { Button } from '@/shared/components/button'
import { getApiErrorMessage } from '@/shared/api'
import { BandCustomizeHero } from '@/shared/components/band-customize-hero'
import type { ApiBand } from '@/shared/api'
import { EventDesignSection } from '../components/event-design-section'
import { EventDesignStepper } from '../components/event-design-stepper'
import { EventDesignSummary } from '../components/event-design-summary'
import { EventDetailsStep } from '../components/event-details-step'
import { EventProgramStep } from '../components/event-program-step'
import { EventReviewStep } from '../components/event-review-step'
import {
  IconOptionButton,
  TextOptionButton,
} from '../components/event-option-button'
import { useEventDesignOptions } from '../hooks/use-event-design-options'
import { useEventProgramOptions } from '../hooks/use-event-program-options'
import { useEventDesignStore } from '../store/event-design-store'

function toggleValue(values: string[], id: string): string[] {
  return values.includes(id)
    ? values.filter((value) => value !== id)
    : [...values, id]
}

export function EventDesignPage() {
  const { t } = useTranslation('common')
  const navigate = useNavigate()
  const draft = useEventDesignStore()
  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken))
  const {
    occasions,
    regionalGroups,
    styles: styleOptions,
    eventTypesQuery,
  } = useEventDesignOptions()
  const programEnabled =
    isAuthenticated && draft.currentStep !== 'preferences'
  const { bandsQuery, performancesQuery } =
    useEventProgramOptions(programEnabled)
  const createBooking = useCreateBookingMutation()
  const [flowError, setFlowError] = useState<string | null>(null)

  const selectedBand = useMemo(
    () => bandsQuery.data?.find((band) => band.id === draft.selectedBandId),
    [bandsQuery.data, draft.selectedBandId],
  )
  const selectedOccasion = occasions.find(
    (option) => option.id === draft.occasionId,
  )
  const occasionLabel = selectedOccasion
    ? selectedOccasion.label ?? t(selectedOccasion.labelKey)
    : ''
  const styleLabels = styleOptions
    .filter((option) => draft.styleIds.includes(option.id))
    .map((option) => option.label ?? t(option.labelKey))
  const regionalOptions = regionalGroups.flatMap((group) => group.options)
  const regionalLabels = regionalOptions
    .filter((option) => draft.regionalStyleIds.includes(option.id))
    .map((option) => option.label ?? t(option.labelKey))
  const selectedPerformances =
    performancesQuery.data?.filter((item) =>
      draft.selectedPerformanceIds.includes(item.id),
    ) ?? []
  const performanceNames = selectedPerformances.map((item) => item.name)

  const updateDraft = useEventDesignStore((state) => state.updateDraft)
  const canShowSummary = draft.currentStep !== 'preferences'
  const title =
    draft.currentStep === 'preferences'
      ? t('events.design.title')
      : t(`events.design.stepper.${draft.currentStep}`)

  const goToStep = (step: typeof draft.currentStep) => {
    setFlowError(null)
    updateDraft({ currentStep: step })
  }

  const handleNext = () => {
    setFlowError(null)

    if (draft.currentStep === 'preferences') {
      if (!selectedOccasion) {
        setFlowError(t('events.design.flow.errors.occasionRequired'))
        return
      }

      if (!isAuthenticated) {
        updateDraft({ currentStep: 'program' })
        navigate(buildLoginUrl(PUBLIC_ROUTES.eventDesign))
        return
      }

      goToStep('program')
      return
    }

    if (draft.currentStep === 'program') {
      if (bandsQuery.isLoading || performancesQuery.isLoading) return
      if (bandsQuery.isError) {
        setFlowError(t('events.design.flow.errors.bandsUnavailable'))
        return
      }
      if (!selectedBand) {
        setFlowError(t('events.design.flow.errors.bandRequired'))
        return
      }

      goToStep('details')
      return
    }

    if (draft.currentStep === 'details') {
      const guestCount = Number(draft.guestCount)
      const durationMinutes = Number(draft.durationMinutes)
      const today = new Date()
      const todayValue = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, '0'),
        String(today.getDate()).padStart(2, '0'),
      ].join('-')
      if (
        !draft.eventDate ||
        !draft.startTime ||
        draft.eventDate < todayValue ||
        !/^\d{4}-\d{2}-\d{2}$/.test(draft.eventDate) ||
        !/^([01]\d|2[0-3]):[0-5]\d$/.test(draft.startTime)
      ) {
        setFlowError(t('events.design.flow.errors.scheduleRequired'))
        return
      }
      if (!draft.venueAddress.trim()) {
        setFlowError(t('events.design.flow.errors.addressRequired'))
        return
      }
      if (draft.venueType.length > 50) {
        setFlowError(t('events.design.flow.errors.venueTypeRequired'))
        return
      }
      if (!Number.isInteger(guestCount) || guestCount < 1) {
        setFlowError(t('events.design.flow.errors.guestCountRequired'))
        return
      }
      if (
        !Number.isInteger(durationMinutes) ||
        durationMinutes < 1
      ) {
        setFlowError(t('events.design.flow.errors.durationRequired'))
        return
      }

      updateDraft({ currentStep: 'review', scheduleUnknown: false })
    }
  }

  const handleSubmit = async () => {
    setFlowError(null)

    if (!isAuthenticated) {
      navigate(buildLoginUrl(PUBLIC_ROUTES.eventDesign))
      return
    }

    if (eventTypesQuery.isError) {
      setFlowError(t('events.design.flow.errors.eventTypesUnavailable'))
      return
    }
    if (!selectedOccasion?.backendId) {
      setFlowError(t('events.design.flow.errors.occasionUnavailable'))
      return
    }
    if (!selectedBand?.id) {
      setFlowError(t('events.design.flow.errors.bandRequired'))
      return
    }

    const guestCount = Number(draft.guestCount)
    const durationMinutes = Number(draft.durationMinutes)
    const submitToday = new Date()
    const submitTodayValue = [
      submitToday.getFullYear(),
      String(submitToday.getMonth() + 1).padStart(2, '0'),
      String(submitToday.getDate()).padStart(2, '0'),
    ].join('-')
    const validSongIds = (selectedBand.songs ?? [])
      .map((song) => song.id)
      .filter((songId) => draft.selectedSongIds.includes(songId))
    const validAddons = (selectedBand.addons ?? [])
      .filter(
        (addon) =>
          addon.isActive !== false &&
          draft.selectedAddonIds.includes(addon.id),
      )
      .map((addon) => ({
        addonId: addon.id,
        quantity: Math.max(
          1,
          Number.parseInt(
            String(draft.addonQuantities[addon.id] ?? 1),
            10,
          ) || 1,
        ),
      }))
    if (
      !draft.eventDate ||
      !draft.startTime ||
      !draft.venueAddress.trim() ||
      draft.eventDate < submitTodayValue ||
      draft.venueType.length > 50 ||
      !Number.isInteger(guestCount) ||
      guestCount < 1 ||
      !Number.isInteger(durationMinutes) ||
      durationMinutes < 1 ||
      !/^([01]\d|2[0-3]):[0-5]\d$/.test(draft.startTime)
    ) {
      setFlowError(t('events.design.flow.errors.detailsRequired'))
      goToStep('details')
      return
    }

    const designNotes = [
      styleLabels.length
        ? t('events.design.flow.review.styleNote', {
            items: styleLabels.join('، '),
          })
        : '',
      regionalLabels.length
        ? t('events.design.flow.review.regionalNote', {
            items: regionalLabels.join('، '),
          })
        : '',
      performanceNames.length
        ? t('events.design.flow.review.performanceNote', {
            items: performanceNames.join('، '),
          })
        : '',
      draft.specialRequest.trim(),
    ].filter(Boolean)
    const specialRequest = designNotes.length
      ? designNotes.join('\n')
      : undefined

    try {
      const booking = await createBooking.mutateAsync({
        bookingType: 'custom',
        bandId: selectedBand.id,
        eventTypeId: selectedOccasion.backendId,
        eventDate: draft.eventDate,
        startTime: draft.startTime,
        guestCount,
        durationMinutes,
        venueType: draft.venueType,
        venueAddress: draft.venueAddress.trim(),
        specialRequest,
        extraSongRequest: draft.extraSongRequest.trim() || undefined,
        songIds: validSongIds.length ? validSongIds : undefined,
        addons: validAddons.length ? validAddons : undefined,
      })

      if (!booking?.id) {
        setFlowError(t('events.design.flow.errors.bookingResponse'))
        return
      }

      updateDraft({ completedBookingId: booking.id })
      navigate(PUBLIC_ROUTES.eventDesignSuccess)
    } catch (error: unknown) {
      if (!useAuthStore.getState().accessToken) {
        navigate(buildLoginUrl(PUBLIC_ROUTES.eventDesign))
        return
      }
      setFlowError(getApiErrorMessage(error, t('errors.generic')))
    }
  }

  const handleBandSelect = (band: ApiBand) => {
    updateDraft({
      selectedBandId: band.id,
      selectedSongIds: [],
      selectedAddonIds: [],
      addonQuantities: {},
    })
  }

  const submitLabel =
    draft.currentStep === 'review'
      ? t('events.design.flow.actions.submit')
      : draft.currentStep === 'preferences'
        ? t('events.design.cta')
        : t('events.design.flow.actions.next')

  return (
    <section
      aria-labelledby="event-design-title"
      className="relative min-h-screen overflow-hidden pb-12"
      dir="rtl"
      style={{
        background:
          'radial-gradient(116.66% 150.89% at 90% 4%, rgba(43, 189, 184, 0.12) 0%, rgba(43, 189, 184, 0) 25%), linear-gradient(180deg, rgba(244, 246, 246, 0.984314) 99.99%, #F4F6F6 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 end-24 size-[300px] rounded-full border-[33px] border-[rgba(43,189,184,0.065)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -start-24 size-[230px] rounded-full border-[39px] border-[rgba(43,189,184,0.065)]"
      />

      <div className="relative mx-auto flex w-full max-w-[1248px] flex-col gap-7 px-4 pt-8 sm:px-6 sm:pt-10">
        <EventDesignStepper
          currentStep={draft.currentStep}
          onStepSelect={goToStep}
        />

        {draft.currentStep === 'preferences' ? (
          <BandCustomizeHero
            eyebrow={t('events.design.eyebrow')}
            subtitle={t('events.design.subtitle')}
            title={t('events.design.title')}
            titleAccent={t('events.design.titleAccent')}
            titleId="event-design-title"
          />
        ) : (
          <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex max-w-[550px] flex-col items-start gap-2 text-right">
              <h1
                className="text-3xl leading-tight font-bold text-event-heading sm:text-4xl sm:leading-[45px]"
                id="event-design-title"
              >
                {title}
              </h1>
              <p className="max-w-[440px] text-base leading-7 text-[#507780] sm:text-lg">
                {t(`events.design.flow.${draft.currentStep}.subtitle`)}
              </p>
            </div>
          </header>
        )}

        <form
          className="flex flex-col gap-6"
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            if (draft.currentStep === 'review') {
              void handleSubmit()
            } else {
              handleNext()
            }
          }}
        >
          <div
            className={
              canShowSummary
                ? 'grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_300px]'
                : ''
            }
          >
            <div className="flex min-w-0 flex-col gap-6">
              {draft.currentStep === 'preferences' ? (
                <>
                  {eventTypesQuery.isError ? (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E8DCCB] bg-[#FFF9F1] px-4 py-3 text-sm text-[#675C50]">
                      <p>{t('events.design.flow.errors.eventTypesUnavailable')}</p>
                      <button
                        className="font-bold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-event-heading"
                        onClick={() => void eventTypesQuery.refetch()}
                        type="button"
                      >
                        {t('events.design.flow.actions.retry')}
                      </button>
                    </div>
                  ) : null}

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
                          onSelect={() => {
                            setFlowError(null)
                            updateDraft({ occasionId: option.id })
                          }}
                          selected={draft.occasionId === option.id}
                        />
                      ))}
                    </div>
                  </EventDesignSection>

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
                          onSelect={() =>
                            updateDraft({
                              styleIds: toggleValue(draft.styleIds, option.id),
                            })
                          }
                          selected={draft.styleIds.includes(option.id)}
                        />
                      ))}
                    </div>
                  </EventDesignSection>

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
                                  label={
                                    option.label ?? t(option.labelKey)
                                  }
                                  onSelect={() =>
                                    updateDraft({
                                      regionalStyleIds: toggleValue(
                                        draft.regionalStyleIds,
                                        option.id,
                                      ),
                                    })
                                  }
                                  selected={draft.regionalStyleIds.includes(
                                    option.id,
                                  )}
                                />
                              ))}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </EventDesignSection>

                  <EventDesignSection
                    headingId="event-schedule-heading"
                    helper={t('events.design.sections.schedule.helper')}
                    number={4}
                    title={t('events.design.sections.schedule.title')}
                  >
                    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_240px_240px] lg:items-end">
                      <label
                        className="flex min-h-12 cursor-pointer items-center justify-end gap-3 text-right text-base leading-6 text-event-heading"
                        htmlFor="event-date-unknown"
                      >
                        <span>
                          {t('events.design.sections.schedule.unknown')}
                        </span>
                        <input
                          checked={draft.scheduleUnknown}
                          className="size-5 shrink-0 accent-event-heading"
                          id="event-date-unknown"
                          onChange={() =>
                            updateDraft({ scheduleUnknown: true })
                          }
                          type="checkbox"
                        />
                      </label>

                      <label className="flex flex-col gap-2 text-sm text-event-heading">
                        {t('events.design.sections.schedule.startTime')}
                        <input
                          className="h-[49px] w-full rounded-xl border border-[#DCE5E4] bg-white px-3 text-base text-event-heading outline-none transition focus:border-event-heading/60 focus:ring-2 focus:ring-event-heading/10"
                          dir="ltr"
                          onChange={(event) =>
                            updateDraft({
                              startTime: event.target.value,
                              scheduleUnknown: false,
                            })
                          }
                          type="time"
                          value={draft.startTime}
                        />
                      </label>

                      <label className="flex flex-col gap-2 text-sm text-event-heading">
                        {t('events.design.sections.schedule.date')}
                        <input
                          className="h-[49px] w-full rounded-xl border border-[#DCE5E4] bg-white px-3 text-base text-event-heading outline-none transition focus:border-event-heading/60 focus:ring-2 focus:ring-event-heading/10"
                          dir="ltr"
                          onChange={(event) =>
                            updateDraft({
                              eventDate: event.target.value,
                              scheduleUnknown: false,
                            })
                          }
                          type="date"
                          value={draft.eventDate}
                        />
                      </label>
                    </div>
                  </EventDesignSection>
                </>
              ) : null}

              {draft.currentStep === 'program' ? (
                !isAuthenticated ? (
                  <section className="rounded-2xl border border-event-border bg-white p-6 text-right shadow-[0_8px_24px_rgba(27,62,73,0.04)]">
                    <h2 className="text-xl font-bold text-event-heading">
                      {t('events.design.flow.auth.title')}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-[#657A80]">
                      {t('events.design.flow.auth.description')}
                    </p>
                    <Link
                      className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[#1AA7A1] px-6 text-sm font-bold text-white transition-colors hover:bg-[#17938E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-event-heading"
                      to={buildLoginUrl(PUBLIC_ROUTES.eventDesign)}
                    >
                      {t('events.design.flow.auth.login')}
                    </Link>
                  </section>
                ) : bandsQuery.isLoading || performancesQuery.isLoading ? (
                  <div
                    aria-live="polite"
                    className="flex min-h-44 items-center justify-center gap-3 rounded-2xl border border-event-border bg-white text-event-heading"
                    role="status"
                  >
                    <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />
                    {t('events.design.flow.loading')}
                  </div>
                ) : bandsQuery.isError || performancesQuery.isError ? (
                  <div className="rounded-2xl border border-[#E8DCCB] bg-[#FFF9F1] p-5 text-sm leading-6 text-[#675C50]">
                    <p>{t('events.design.flow.errors.catalogUnavailable')}</p>
                    <button
                      className="mt-3 font-bold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-event-heading"
                      onClick={() => {
                        if (bandsQuery.isError) void bandsQuery.refetch()
                        if (performancesQuery.isError) {
                          void performancesQuery.refetch()
                        }
                      }}
                      type="button"
                    >
                      {t('events.design.flow.actions.retry')}
                    </button>
                  </div>
                ) : (
                  <EventProgramStep
                    bands={bandsQuery.data ?? []}
                    addonQuantities={draft.addonQuantities}
                    performanceCustomizations={draft.performanceCustomizations}
                    onSelectBand={handleBandSelect}
                    onToggleAddon={(id) =>
                      updateDraft({
                        selectedAddonIds: toggleValue(
                          draft.selectedAddonIds,
                          id,
                        ),
                      })
                    }
                    onChangeAddonQuantity={(id, quantity) =>
                      updateDraft({
                        addonQuantities: {
                          ...draft.addonQuantities,
                          [id]: quantity,
                        },
                      })
                    }
                    onTogglePerformance={(id) =>
                      updateDraft({
                        selectedPerformanceIds: toggleValue(
                          draft.selectedPerformanceIds,
                          id,
                        ),
                      })
                    }
                    onReorderPerformances={(ids) =>
                      updateDraft({ selectedPerformanceIds: ids })
                    }
                    onToggleSong={(id) =>
                      updateDraft({
                        selectedSongIds: toggleValue(
                          draft.selectedSongIds,
                          id,
                        ),
                      })
                    }
                    onSavePerformanceCustomization={(performanceId, value) =>
                      updateDraft({
                        performanceCustomizations: {
                          ...draft.performanceCustomizations,
                          [performanceId]: value,
                        },
                      })
                    }
                    performances={performancesQuery.data ?? []}
                    selectedAddonIds={draft.selectedAddonIds}
                    selectedBandId={draft.selectedBandId}
                    selectedPerformanceIds={draft.selectedPerformanceIds}
                    selectedSongIds={draft.selectedSongIds}
                  />
                )
              ) : null}

              {draft.currentStep === 'details' ? (
                <EventDetailsStep draft={draft} onChange={updateDraft} />
              ) : null}

              {draft.currentStep === 'review' ? (
                <EventReviewStep
                  band={selectedBand}
                  draft={draft}
                  occasionLabel={occasionLabel}
                  onEditStep={goToStep}
                  performances={performancesQuery.data ?? []}
                  regionalLabels={regionalLabels}
                  styleLabels={styleLabels}
                />
              ) : null}
            </div>

            {canShowSummary ? (
              <div className="xl:sticky xl:top-6">
                <EventDesignSummary
                  band={selectedBand}
                  draft={draft}
                  occasionLabel={occasionLabel}
                  performances={performancesQuery.data ?? []}
                />
              </div>
            ) : null}
          </div>

          {flowError ? (
            <p
              className="rounded-xl border border-[#E7C6C9] bg-[#FFF5F5] px-4 py-3 text-sm leading-6 text-[#8E3448]"
              role="alert"
            >
              {flowError}
            </p>
          ) : null}

          <div className="flex flex-col-reverse items-stretch justify-between gap-4 border-t border-[#DEE7E6] pt-5 sm:flex-row sm:items-center">
            {draft.currentStep !== 'preferences' ? (
              <Button
                className="w-full gap-3 sm:w-auto"
                disabled={createBooking.isPending}
                onClick={() => {
                  const previousStep =
                    draft.currentStep === 'review'
                      ? 'details'
                      : draft.currentStep === 'details'
                        ? 'program'
                        : 'preferences'
                  goToStep(previousStep)
                }}
                type="button"
                variant="secondary"
              >
                <ArrowRight aria-hidden="true" className="size-4" />
                {t('events.design.flow.actions.back')}
              </Button>
            ) : (
              <span className="hidden sm:block" />
            )}

            <Button
              className="w-full gap-3 sm:w-auto sm:min-w-[220px]"
              disabled={
                createBooking.isPending ||
                (draft.currentStep === 'review' &&
                  eventTypesQuery.isLoading) ||
                (draft.currentStep === 'program' &&
                  (bandsQuery.isLoading || performancesQuery.isLoading))
              }
              type="submit"
              variant="primary"
            >
              {createBooking.isPending ? (
                <LoaderCircle
                  aria-hidden="true"
                  className="size-4 animate-spin"
                />
              ) : (
                <ArrowLeft aria-hidden="true" className="size-4" />
              )}
              {createBooking.isPending
                ? t('events.design.flow.actions.submitting')
                : submitLabel}
            </Button>
          </div>

          {draft.currentStep === 'review' && !isAuthenticated ? (
            <p className="text-sm text-[#657A80]">
              {t('events.design.flow.auth.loginPrompt')}{' '}
              <Link
                className="font-bold text-[#218E91] underline underline-offset-4"
                to={buildLoginUrl(PUBLIC_ROUTES.eventDesign)}
              >
                {t('events.design.flow.auth.login')}
              </Link>
            </p>
          ) : null}

          {draft.currentStep === 'review' && eventTypesQuery.isError ? (
            <p className="text-sm text-[#8E3448]" role="status">
              {t('events.design.flow.errors.eventTypesUnavailable')}{' '}
              <button
                className="font-bold underline underline-offset-4"
                onClick={() => void eventTypesQuery.refetch()}
                type="button"
              >
                {t('events.design.flow.actions.retry')}
              </button>
            </p>
          ) : null}

          {draft.currentStep === 'review' && eventTypesQuery.isLoading ? (
            <p
              aria-live="polite"
              className="flex items-center gap-2 text-sm text-[#657A80]"
              role="status"
            >
              <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
              {t('events.design.flow.loading')}
            </p>
          ) : null}
        </form>

        {draft.currentStep === 'preferences' ? (
          <AppImage
            alt=""
            aria-hidden="true"
            className="hidden h-[112px] w-[103px] self-end object-contain sm:block"
            height={151}
            src="/images/register/plant-decoration.webp"
            width={139}
          />
        ) : null}
      </div>
    </section>
  )
}
