import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { X } from 'lucide-react'
import { apiNumber } from '@/shared/api'
import type { ApiBand, ApiPerformance } from '@/shared/api'
import type { PerformanceCustomization } from '../store/event-design-store'

interface Props {
  open: boolean
  performance: ApiPerformance | null
  band: ApiBand | undefined
  value: PerformanceCustomization | undefined
  selectedAddonIds: string[]
  addonQuantities: Record<string, number>
  onClose: () => void
  onSave: (value: PerformanceCustomization) => void
  onToggleAddon: (id: string) => void
  onChangeAddonQuantity: (id: string, quantity: number) => void
}

const defaultValue = (performance: ApiPerformance | null): PerformanceCustomization => ({
  lineup: 'any',
  durationMinutes: String(performance?.durationMinutes ?? 30),
  performersCount: String(performance?.defaultPerformersCount ?? 6),
  startTime: '',
  songRequest: '',
  shoutout: '',
  notes: '',
  addonIds: [],
})

function formatMoney(value: number | null) {
  if (value === null) return '—'
  return `$${new Intl.NumberFormat('en-US').format(value)}`
}

export function EventSegmentCustomizeDialog({
  open,
  performance,
  band,
  value,
  selectedAddonIds,
  addonQuantities,
  onClose,
  onSave,
  onToggleAddon,
  onChangeAddonQuantity,
}: Props) {
  const { t } = useTranslation('common')
  const [draft, setDraft] = useState<PerformanceCustomization>(defaultValue(null))

  useEffect(() => {
    if (open) setDraft({ ...defaultValue(performance), ...(value ?? {}) })
  }, [open, performance, value])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open || !performance) return null

  const price = apiNumber(performance.estimatedPrice)
  const lineupOptions: Array<{ id: PerformanceCustomization['lineup']; label: string }> = [
    { id: 'any', label: t('events.design.flow.program.customize.lineupAny') },
    { id: 'mixed', label: t('events.design.flow.program.customize.lineupMixed') },
    { id: 'female', label: t('events.design.flow.program.customize.lineupFemale') },
    { id: 'male', label: t('events.design.flow.program.customize.lineupMale') },
  ]

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-[#163C4D]/20 p-0 backdrop-blur-[2px] sm:items-center sm:p-6" dir="rtl" role="dialog" aria-modal="true" aria-label={t('events.design.flow.program.customize.title', { name: performance.name })}>
      <button aria-label={t('events.design.flow.actions.back')} className="absolute inset-0" onClick={onClose} type="button" />
      <div className="relative z-10 flex max-h-[92vh] w-full max-w-[640px] flex-col overflow-hidden rounded-t-[26px] bg-[linear-gradient(180deg,rgba(244,246,246,0.984314)_99.99%,#F4F6F6_100%)] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] sm:rounded-[26px]">
        <div className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
          <div className="flex items-start justify-between gap-4">
            <div className="text-right">
              <p className="text-[14px] leading-[23px] text-[#30867E]">{t('events.design.flow.program.customize.eyebrow')}</p>
              <h2 className="mt-1 text-[22px] font-medium leading-[33px] text-[#285967]">
                {t('events.design.flow.program.customize.title', { name: performance.name })}
              </h2>
            </div>
            <button
              aria-label={t('events.design.flow.program.customize.close')}
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#ECF1ED] text-[#285967] transition hover:bg-[#DFEAE7]"
              onClick={onClose}
              type="button"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="mt-6 flex flex-col gap-5">
            <fieldset className="flex flex-col gap-3">
              <legend className="text-right text-[16px] font-medium leading-6 text-[#285967]">{t('events.design.flow.program.customize.lineup')}</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {lineupOptions.map((option) => {
                  const selected = draft.lineup === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setDraft((d) => ({ ...d, lineup: option.id }))}
                      className={[
                        'min-h-[48px] rounded-[12px] border px-3 text-[14px] leading-[23px] transition',
                        selected ? 'border-[#285967] bg-[#285967] text-white' : 'border-[#DCE5DF] bg-white text-[#285967] hover:border-[#94B3B5]',
                      ].join(' ')}
                    >
                      {option.label}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-right">
                <span className="text-[16px] font-medium leading-6 text-[#285967]">{t('events.design.flow.program.customize.duration')}</span>
                <select
                  className="h-[49px] rounded-[12px] border border-[#DCE5E4] bg-white px-4 text-[14px] text-[#285967] outline-none focus:border-[#229A97]"
                  value={draft.durationMinutes}
                  onChange={(e) => setDraft((d) => ({ ...d, durationMinutes: e.target.value }))}
                >
                  {[15, 20, 30, 45, 60, 90].map((m) => (
                    <option key={m} value={String(m)}>{t('events.design.flow.program.customize.minutesOption', { count: m })}</option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-2 text-right">
                <span className="text-[16px] font-medium leading-6 text-[#285967]">{t('events.design.flow.program.customize.performers')}</span>
                <input
                  className="h-[49px] rounded-[12px] border border-[#DCE5E4] bg-white px-4 text-[14px] text-[#285967] outline-none focus:border-[#229A97]"
                  min={1}
                  type="number"
                  value={draft.performersCount}
                  onChange={(e) => setDraft((d) => ({ ...d, performersCount: e.target.value }))}
                />
              </label>
            </div>

            <label className="flex flex-col gap-2 text-right">
              <span className="text-[16px] font-medium leading-6 text-[#285967]">{t('events.design.flow.program.customize.startTime')}</span>
              <input
                className="h-[49px] rounded-[12px] border border-[#DCE5E4] bg-white px-4 text-[14px] text-[#285967] outline-none focus:border-[#229A97]"
                dir="ltr"
                type="time"
                value={draft.startTime}
                onChange={(e) => setDraft((d) => ({ ...d, startTime: e.target.value }))}
              />
              <span className="text-[13px] leading-5 text-[#6B7E80]">{t('events.design.flow.program.customize.timeHint')}</span>
            </label>

            <div className="pt-2">
              <h3 className="text-right text-[16px] font-medium leading-6 text-[#285967]">{t('events.design.flow.program.customize.personalTouch')}</h3>
              <div className="mt-3 flex flex-col gap-3">
                <details className="rounded-[12px] border border-[#E0E7E0] bg-white" open>
                  <summary className="cursor-pointer list-none px-4 py-4 text-right text-[16px] text-[#285967]">{t('events.design.flow.program.customize.songRequest')}</summary>
                  <div className="px-4 pb-4">
                    <textarea
                      className="min-h-[96px] w-full rounded-[12px] border border-[#DCE5E4] bg-white px-4 py-3 text-[14px] text-[#285967] outline-none placeholder:text-[rgba(40,89,103,0.5)] focus:border-[#229A97]"
                      placeholder={t('events.design.flow.program.customize.songRequestPlaceholder')}
                      value={draft.songRequest}
                      onChange={(e) => setDraft((d) => ({ ...d, songRequest: e.target.value }))}
                    />
                  </div>
                </details>
                <details className="rounded-[12px] border border-[#E0E7E0] bg-white">
                  <summary className="cursor-pointer list-none px-4 py-4 text-right text-[16px] text-[#285967]">{t('events.design.flow.program.customize.shoutout')}</summary>
                  <div className="px-4 pb-4">
                    <textarea
                      className="min-h-[96px] w-full rounded-[12px] border border-[#DCE5E4] bg-white px-4 py-3 text-[14px] text-[#285967] outline-none placeholder:text-[rgba(40,89,103,0.5)] focus:border-[#229A97]"
                      placeholder={t('events.design.flow.program.customize.shoutoutPlaceholder')}
                      value={draft.shoutout}
                      onChange={(e) => setDraft((d) => ({ ...d, shoutout: e.target.value }))}
                    />
                  </div>
                </details>
                <details className="rounded-[12px] border border-[#E0E7E0] bg-white">
                  <summary className="cursor-pointer list-none px-4 py-4 text-right text-[16px] text-[#285967]">{t('events.design.flow.program.customize.addons')}</summary>
                  <div className="flex flex-col px-4 pb-2">
                    {(band?.addons ?? []).filter((a) => a.isActive !== false).length ? (
                      (band?.addons ?? []).filter((a) => a.isActive !== false).map((addon) => {
                        const selected = selectedAddonIds.includes(addon.id)
                        const addonPrice = apiNumber(addon.price)
                        return (
                          <label key={addon.id} className="flex min-h-[48px] items-center justify-between gap-3 border-b border-[#F0F3F1] py-3 last:border-b-0">
                            <span className="flex items-center gap-3">
                              <input
                                checked={selected}
                                className="size-5 rounded border-[#767676] accent-[#229A97]"
                                onChange={() => onToggleAddon(addon.id)}
                                type="checkbox"
                              />
                              <span className="text-[14px] text-[#285967]">{addon.name}</span>
                            </span>
                            <span className="flex items-center gap-3">
                              {selected ? (
                                <input
                                  className="h-8 w-14 rounded-md border border-[#DCE5E4] px-1 text-center text-xs text-[#285967]"
                                  min={1}
                                  type="number"
                                  value={addonQuantities[addon.id] ?? 1}
                                  onChange={(e) => onChangeAddonQuantity(addon.id, Math.max(1, Number.parseInt(e.target.value, 10) || 1))}
                                />
                              ) : null}
                              <span className="text-[14px] text-[#89394F]" dir="ltr">{addonPrice !== null ? `+$${new Intl.NumberFormat('en-US').format(addonPrice)}` : ''}</span>
                            </span>
                          </label>
                        )
                      })
                    ) : (
                      <p className="py-3 text-sm text-[#6B7E80]">{t('events.design.flow.program.noAddons')}</p>
                    )}
                  </div>
                </details>
              </div>
            </div>

            <label className="flex flex-col gap-2 text-right">
              <span className="text-[16px] font-medium leading-6 text-[#285967]">{t('events.design.flow.program.customize.notes')}</span>
              <textarea
                className="min-h-[72px] w-full rounded-[12px] border border-[#DCE5E4] bg-white px-4 py-3 text-[14px] text-[#285967] outline-none placeholder:text-[rgba(40,89,103,0.5)] focus:border-[#229A97]"
                placeholder={t('events.design.flow.program.customize.notesPlaceholder')}
                value={draft.notes}
                onChange={(e) => setDraft((d) => ({ ...d, notes: e.target.value }))}
              />
            </label>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#E2E9E1] pt-5">
            <button
              type="button"
              onClick={() => onSave(draft)}
              className="inline-flex min-h-[52px] items-center justify-center rounded-[12px] bg-[linear-gradient(97.43deg,#2BC0BB_0%,#138B93_100%)] px-7 text-[18px] font-medium text-white shadow-[0_10px_24px_rgba(36,85,99,0.18)] transition hover:brightness-105"
            >
              {t('events.design.flow.program.customize.save')}
            </button>
            <div className="text-right">
              <p className="text-[14px] leading-[23px] text-[#285967]">{t('events.design.flow.program.customize.estimatedPrice')}</p>
              <p className="text-[22px] font-medium leading-[33px] text-[#89394F]" dir="ltr">{formatMoney(price)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
