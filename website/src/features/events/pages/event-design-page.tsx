import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, ArrowRight, LoaderCircle } from 'lucide-react'
import { buildLoginUrl, PUBLIC_ROUTES } from '@/app/router/routes'
import { useAuthStore } from '@/features/auth/store/auth-store'
import { useCreateBookingMutation } from '@/features/band-details/hooks/use-create-booking-mutation'
import { AppImage } from '@/shared/components/app-image'
import { Button } from '@/shared/components/button'
import { BandCustomizeHero } from '@/shared/components/band-customize-hero'
import { ReservationPhoneModal } from '@/shared/components/reservation-phone-modal'
import { apiNumber } from '@/shared/api'
import type { ApiBand } from '@/shared/api'
import { addLocalReservation } from '@/features/reservations/data/local-reservations'
import type { Reservation } from '@/features/reservations/data/reservations-content'
import { EventDesignSection } from '../components/event-design-section'
import { EventDesignStepper } from '../components/event-design-stepper'
import { EventDesignSummary } from '../components/event-design-summary'
import { EventProgramStep } from '../components/event-program-step'
import { EventOccasionStep } from '../components/event-occasion-step'
import { IconOptionButton, TextOptionButton } from '../components/event-option-button'
import { useEventDesignOptions } from '../hooks/use-event-design-options'
import { useEventProgramOptions } from '../hooks/use-event-program-options'
import { useEventDesignStore } from '../store/event-design-store'
import { getEventThemeOptions } from '../data/event-design-content'
import { buildEventReservationDesign } from '../data/event-reservation-design'
import { MOCK_BANDS, MOCK_PERFORMANCES } from '../data/event-design-mock-data'
import { packageFilters } from '@/features/packages/data/packages-content'

function toggleValue(values: string[], id: string): string[] {
  return values.includes(id) ? values.filter((value) => value !== id) : [...values, id]
}

export function EventDesignPage() {
  const { i18n, t } = useTranslation('common')
  const location = useLocation()
  const navigate = useNavigate()
  const draft = useEventDesignStore()
  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken))
  const { occasions, typeOptions, eventTypesQuery } = useEventDesignOptions()
  const { bandsQuery, performancesQuery } = useEventProgramOptions(draft.currentStep !== 'preferences')
  const createBooking = useCreateBookingMutation()
  const [flowError, setFlowError] = useState<string | null>(null)
  const [phoneModalOpen, setPhoneModalOpen] = useState(false)
  const [, setCreatedBookingId] = useState<string | null>(null)

  const selectedBand = useMemo(
    () =>
      (bandsQuery.data ?? []).find((band) => band.id === draft.selectedBandId) ??
      MOCK_BANDS.find((band) => band.id === draft.selectedBandId),
    [bandsQuery.data, draft.selectedBandId],
  )
  const selectedOccasion = occasions.find((option) => option.id === draft.occasionId)
  const occasionLabel = selectedOccasion ? (selectedOccasion.label ?? t(selectedOccasion.labelKey)) : ''

  const selectedTypeOptions = typeOptions.filter((option) =>
    draft.selectedTypeIds.includes(option.id),
  )
  const typeLabels = selectedTypeOptions.map(
    (option) => option.label ?? t(option.labelKey),
  )

  const themeOptionsAll = useMemo(() => getEventThemeOptions(draft.selectedTypeIds), [draft.selectedTypeIds])
  const selectedThemeOptions = themeOptionsAll.filter((opt) =>
    draft.selectedThemeIds.includes(opt.id),
  )
  const themeLabels = selectedThemeOptions.map((opt) => t(opt.labelKey))

  const performanceSource = performancesQuery.data?.length ? performancesQuery.data : MOCK_PERFORMANCES
  const selectedPerformances = performanceSource.filter((item) => draft.selectedPerformanceIds.includes(item.id))
  const performanceNames = selectedPerformances.map((item) => item.name)
  const selectedSongs = (selectedBand?.songs ?? []).filter((song) =>
    draft.selectedSongIds.includes(song.id),
  )
  const selectedAddons = (selectedBand?.addons ?? []).filter(
    (addon) =>
      addon.isActive !== false && draft.selectedAddonIds.includes(addon.id),
  )

  const updateDraft = useEventDesignStore((state) => state.updateDraft)

  // If themes were chosen in step 1, ensure performances are selected once the
  // program step is active and the real catalog (not the placeholder) is ready.
  useEffect(() => {
    if (draft.currentStep !== 'program') return
    if (performancesQuery.isPlaceholderData) return
    if (draft.selectedThemeIds.length > 0 && draft.selectedPerformanceIds.length === 0 && performanceSource.length > 0) {
      updateDraft({ selectedPerformanceIds: performanceSource.map((p) => p.id) })
    }
  }, [
    draft.currentStep,
    draft.selectedThemeIds.length,
    draft.selectedPerformanceIds.length,
    performanceSource,
    performancesQuery.isPlaceholderData,
    updateDraft,
  ])

  // (removed auto-sync by theme ids because UI theme ids don't map to backend style ids)
  const canShowSummary = draft.currentStep !== 'preferences'
  const title = draft.currentStep === 'preferences' ? t('events.design.title') : t(`events.design.stepper.${draft.currentStep}`)

  const goToStep = (step: typeof draft.currentStep) => {
    setFlowError(null)
    updateDraft({ currentStep: step })
  }

  const handleToggleType = (typeId: string) => {
    const nextTypes = toggleValue(draft.selectedTypeIds, typeId)
    const allowedThemeIds = new Set(
      packageFilters
        .filter((f) => f.group === 'theme' && f.parentId && nextTypes.includes(f.parentId))
        .map((f) => f.id),
    )
    const nextThemes = draft.selectedThemeIds.filter((id) => allowedThemeIds.has(id))
    updateDraft({ selectedTypeIds: nextTypes, selectedThemeIds: nextThemes })
  }

  const handleNext = () => {
    setFlowError(null)
    if (draft.currentStep === 'preferences') {
      if (!selectedOccasion) {
        setFlowError(t('events.design.flow.errors.occasionRequired'))
        return
      }
      goToStep('program')
      return
    }
    if (draft.currentStep === 'program') {
      goToStep('review')
    }
  }

  const handleBandSelect = (band: ApiBand) => {
    updateDraft({
      selectedBandId: band.id,
      selectedSongIds: [],
      selectedAddonIds: [],
      addonQuantities: {},
      performanceCustomizations: {},
    })
  }

  const handleSubmit = async () => {
    setFlowError(null)

    // The review step is the point of confirmation: signed-in customers finish
    // the request, while visitors are sent to sign in and return to this draft.
    if (!isAuthenticated) {
      navigate(buildLoginUrl(`${location.pathname}${location.search}`))
      return
    }

    const submitToday = new Date()
    const defaultDate = new Date(submitToday)
    defaultDate.setDate(defaultDate.getDate() + 7)
    const defaultDateValue = [
      defaultDate.getFullYear(),
      String(defaultDate.getMonth() + 1).padStart(2, '0'),
      String(defaultDate.getDate()).padStart(2, '0'),
    ].join('-')
    const todayValue = [
      submitToday.getFullYear(),
      String(submitToday.getMonth() + 1).padStart(2, '0'),
      String(submitToday.getDate()).padStart(2, '0'),
    ].join('-')

    const guestCountRaw = Number(draft.guestCount)
    const durationMinutesRaw = Number(draft.durationMinutes)
    const guestCount = Number.isInteger(guestCountRaw) && guestCountRaw > 0 ? guestCountRaw : 100
    const durationMinutes = Number.isInteger(durationMinutesRaw) && durationMinutesRaw > 0 ? durationMinutesRaw : 120
    const eventDate =
      draft.eventDate && /^\d{4}-\d{2}-\d{2}$/.test(draft.eventDate) && draft.eventDate >= todayValue
        ? draft.eventDate
        : defaultDateValue
    const startTime = draft.startTime && /^([01]\d|2[0-3]):[0-5]\d$/.test(draft.startTime) ? draft.startTime : '18:00'
    const venueAddress =
      [draft.venueAddress.trim(), draft.venueArea.trim()].filter(Boolean).join(' - ') || 'دمشق'
    const venueType = draft.venueType === 'outdoor' ? 'outdoor' : 'indoor'

    const addonQuantity = (id: string) =>
      Math.max(1, Number.parseInt(String(draft.addonQuantities[id] ?? 1), 10) || 1)

    const validSongIds = selectedSongs.map((song) => song.id)
    const validAddons = selectedAddons.map((addon) => ({
      addonId: addon.id,
      quantity: addonQuantity(addon.id),
    }))

    const bandPrice = apiNumber(selectedBand?.basePrice) ?? 0
    const performancesTotal = selectedPerformances.reduce(
      (sum, performance) => sum + (apiNumber(performance.estimatedPrice) ?? 0),
      0,
    )
    const totalPrice = Math.round(bandPrice + performancesTotal)
    const locale = i18n.language?.toLowerCase().startsWith('ar')
      ? 'ar-EG'
      : 'en-US'

    const design = buildEventReservationDesign({
      occasion: selectedOccasion
        ? {
            label: selectedOccasion.label,
            labelKey: selectedOccasion.labelKey,
          }
        : undefined,
      types: selectedTypeOptions,
      themes: selectedThemeOptions,
      bandName: selectedBand?.name,
      performances: selectedPerformances.map((performance) => ({
        name: performance.name,
        customization: draft.performanceCustomizations[performance.id],
      })),
      songs: selectedSongs.map((song) => song.title),
      addons: selectedAddons.map((addon) => ({
        name: addon.name,
        quantity: addonQuantity(addon.id),
      })),
      guestCount: String(guestCount),
      durationMinutes: String(durationMinutes),
      eventDate,
      startTime,
      venueType,
      venueAddress: draft.venueAddress,
      venueArea: draft.venueArea,
      outdoorPlace: draft.outdoorPlace,
      permitChoice: draft.permitChoice,
      specialRequest: draft.specialRequest,
      extraSongRequest: draft.extraSongRequest,
      locale,
      t,
    })

    const reservationBase = {
      bandNameKey: 'reservations.bands.custom',
      custom: true,
      dateKey: 'reservations.dates.tueFeb17',
      date: eventDate,
      design,
      id: '',
      payable: false,
      image: {
        altKey: 'reservations.images.leiali',
        height: 941,
        src: '/images/home/bands/leiali-al-sham.png',
        width: 1672,
      },
      locationKey: 'reservations.locations.rifDimashq',
      location: venueAddress,
      price: totalPrice,
      reference: '',
      status: 'processing' as const,
      timeKey: 'reservations.times.730pm',
      time: startTime,
    } satisfies Omit<Reservation, 'id' | 'reference'> & {
      id: string
      reference: string
    }

    const saveLocalReservation = (bookingId: string) => {
      addLocalReservation({
        ...reservationBase,
        id: bookingId,
        reference: `#${bookingId.slice(-6).toUpperCase()}`,
      })
      updateDraft({ completedBookingId: bookingId })
      setCreatedBookingId(bookingId)
      setPhoneModalOpen(true)
    }

    // Mock catalog fallback: keep the flow usable when the backend cannot
    // provide an event type or band id.
    if (!selectedOccasion?.backendId || !selectedBand?.id) {
      saveLocalReservation(`mock-${Date.now()}`)
      return
    }

    const designNotes = [
      typeLabels.length ? t('events.design.flow.review.styleNote', { items: typeLabels.join('، ') }) : '',
      themeLabels.length ? t('events.design.flow.review.regionalNote', { items: themeLabels.join('، ') }) : '',
      performanceNames.length ? t('events.design.flow.review.performanceNote', { items: performanceNames.join('، ') }) : '',
      draft.specialRequest.trim(),
    ].filter(Boolean)
    const specialRequest = designNotes.length ? designNotes.join('\n') : undefined

    try {
      const booking = await createBooking.mutateAsync({
        bookingType: 'custom',
        bandId: selectedBand.id,
        eventTypeId: selectedOccasion.backendId,
        eventDate,
        startTime,
        guestCount,
        durationMinutes,
        venueType,
        venueAddress,
        specialRequest,
        extraSongRequest: draft.extraSongRequest.trim() || undefined,
        songIds: validSongIds.length ? validSongIds : undefined,
        addons: validAddons.length ? validAddons : undefined,
      })

      if (!booking?.id) {
        setFlowError(t('events.design.flow.errors.bookingResponse'))
        return
      }

      saveLocalReservation(booking.id)
    } catch {
      // Mock-data fallback: complete the flow even when backend is unavailable.
      saveLocalReservation(`mock-${Date.now()}`)
    }
  }

  const submitLabel =
    draft.currentStep === 'review'
      ? t('events.design.flow.actions.submit')
      : draft.currentStep === 'preferences'
        ? t('events.design.cta')
        : t('events.design.flow.actions.next')

  const goToSuccess = () => {
    navigate(PUBLIC_ROUTES.eventDesignSuccess)
  }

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
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 end-24 size-[300px] rounded-full border-[33px] border-[rgba(43,189,184,0.065)]" />
      <div aria-hidden="true" className="pointer-events-none absolute top-16 -start-24 size-[230px] rounded-full border-[39px] border-[rgba(43,189,184,0.065)]" />

      <div className="relative mx-auto flex w-full max-w-[1248px] flex-col gap-7 px-4 pt-8 sm:px-6 sm:pt-10">
        <EventDesignStepper currentStep={draft.currentStep} onStepSelect={goToStep} />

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
              <h1 className="text-3xl leading-tight font-bold text-event-heading sm:text-4xl sm:leading-[45px]" id="event-design-title">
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
          <div className={canShowSummary ? 'grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_300px]' : ''}>
            <div className="flex min-w-0 flex-col gap-6">
              {draft.currentStep === 'preferences' ? (
                <>
                  {eventTypesQuery.isError && !occasions.length ? (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E8DCCB] bg-[#FFF9F1] px-4 py-3 text-sm text-[#675C50]">
                      <p>{t('events.design.flow.errors.eventTypesUnavailable')}</p>
                      <button className="font-bold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-event-heading" onClick={() => void eventTypesQuery.refetch()} type="button">
                        {t('events.design.flow.actions.retry')}
                      </button>
                    </div>
                  ) : null}

                  <EventDesignSection headingId="event-occasion-heading" helper={t('events.design.sections.occasion.helper')} number={1} title={t('events.design.sections.occasion.title')}>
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

                  <EventDesignSection headingId="event-style-heading" helper={t('events.design.sections.style.helper')} number={2} title={t('events.design.sections.style.title')}>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                      {typeOptions.map((option) => (
                        <IconOptionButton
                          iconSrc={option.iconSrc}
                          key={option.id}
                          label={option.label ?? t(option.labelKey)}
                          onSelect={() => handleToggleType(option.id)}
                          selected={draft.selectedTypeIds.includes(option.id)}
                        />
                      ))}
                    </div>
                  </EventDesignSection>

                  {draft.selectedTypeIds.length > 0 ? (
                    <EventDesignSection headingId="event-regional-heading" helper={t('events.design.sections.regional.helper')} number={3} title={t('events.design.sections.regional.title')}>
                      <div className="flex flex-col gap-5">
                        {draft.selectedTypeIds.map((typeId) => {
                          const typeOpt = typeOptions.find((o) => o.id === typeId)
                          const themes = getEventThemeOptions([typeId])
                          if (themes.length === 0) return null
                          const labelId = `event-theme-${typeId}-label`
                          return (
                            <div aria-labelledby={labelId} className="flex flex-col gap-3" key={typeId} role="group">
                              <p className="text-right text-sm leading-5 font-bold text-[#688087]" id={labelId}>
                                {typeOpt ? (typeOpt.label ?? t(typeOpt.labelKey)) : typeId}
                              </p>
                              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                                {themes.map((opt) => (
                                  <TextOptionButton
                                    key={opt.id}
                                    label={t(opt.labelKey)}
                                    onSelect={() =>
                                      updateDraft({
                                        selectedThemeIds: toggleValue(draft.selectedThemeIds, opt.id),
                                      })
                                    }
                                    selected={draft.selectedThemeIds.includes(opt.id)}
                                  />
                                ))}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </EventDesignSection>
                  ) : null}
                </>
              ) : null}

              {draft.currentStep === 'program' ? (
                <EventProgramStep
                  bands={bandsQuery.data?.length ? bandsQuery.data : MOCK_BANDS}
                  addonQuantities={draft.addonQuantities}
                  onSelectBand={handleBandSelect}
                  onToggleAddon={(id) => updateDraft({ selectedAddonIds: toggleValue(draft.selectedAddonIds, id) })}
                  onChangeAddonQuantity={(id, quantity) => updateDraft({ addonQuantities: { ...draft.addonQuantities, [id]: quantity } })}
                  onTogglePerformance={(id) => updateDraft({ selectedPerformanceIds: toggleValue(draft.selectedPerformanceIds, id) })}
                  onToggleSong={(id) => updateDraft({ selectedSongIds: toggleValue(draft.selectedSongIds, id) })}
                  onReorderPerformances={(ids) => updateDraft({ selectedPerformanceIds: ids })}
                  onSavePerformanceCustomization={(performanceId, value) =>
                    updateDraft({
                      performanceCustomizations: {
                        ...draft.performanceCustomizations,
                        [performanceId]: value,
                      },
                    })
                  }
                  performanceCustomizations={draft.performanceCustomizations}
                  performances={performancesQuery.data?.length ? performancesQuery.data : MOCK_PERFORMANCES}
                  selectedAddonIds={draft.selectedAddonIds}
                  selectedBandId={draft.selectedBandId}
                  selectedPerformanceIds={draft.selectedPerformanceIds}
                  selectedSongIds={draft.selectedSongIds}
                />
              ) : null}

              {draft.currentStep === 'review' ? <EventOccasionStep /> : null}
            </div>

            {canShowSummary ? (
              <div className="xl:sticky xl:top-6">
                <EventDesignSummary
                  band={selectedBand}
                  draft={draft}
                  occasionLabel={occasionLabel}
                  performances={performanceSource}
                />
              </div>
            ) : null}
          </div>

          {flowError ? (
            <p className="rounded-xl border border-[#E7C6C9] bg-[#FFF5F5] px-4 py-3 text-sm leading-6 text-[#8E3448]" role="alert">
              {flowError}
            </p>
          ) : null}

          <div className="flex flex-col-reverse items-stretch justify-between gap-4 border-t border-[#DEE7E6] pt-5 sm:flex-row sm:items-center">
            {draft.currentStep !== 'preferences' ? (
              <Button
                className="w-full gap-3 sm:w-auto"
                disabled={createBooking.isPending}
                onClick={() => {
                  const previousStep = draft.currentStep === 'review' ? 'program' : 'preferences'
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
              className="min-h-[54px] w-full gap-3 rounded-[14px] bg-[linear-gradient(97.43deg,#2BC0BB_0%,#138B93_100%)] px-11 text-[15px] font-medium text-white shadow-[0_10px_24px_rgba(36,85,99,0.18)] hover:opacity-95 sm:w-auto sm:min-w-[225px]"
              disabled={createBooking.isPending}
              type="submit"
              variant="primary"
            >
              {createBooking.isPending ? <LoaderCircle aria-hidden="true" className="size-4 animate-spin" /> : <ArrowLeft aria-hidden="true" className="size-4" />}
              {createBooking.isPending ? t('events.design.flow.actions.submitting') : submitLabel}
            </Button>
          </div>
        </form>

        {draft.currentStep === 'preferences' ? (
          <AppImage alt="" aria-hidden="true" className="hidden h-[112px] w-[103px] self-end object-contain sm:block" height={151} src="/images/register/plant-decoration.webp" width={139} />
        ) : null}
      </div>

      <ReservationPhoneModal
        open={phoneModalOpen}
        initialPhone={useAuthStore.getState().user?.phone ?? ''}
        onClose={() => {
          setPhoneModalOpen(false)
          goToSuccess()
        }}
        onConfirm={() => {
          setPhoneModalOpen(false)
          goToSuccess()
        }}
      />
    </section>
  )
}
