import type { ReactNode, RefObject } from 'react'
import { useTranslation } from 'react-i18next'
import { CalendarDays, Clock, MapPin, Pencil, Truck } from 'lucide-react'
import {
  occasionDateOptions,
  occasionDayOptions,
  occasionPricing,
  occasionTimeOptions,
  type OccasionOption,
} from '../data/occasion-content'
import { OccasionSectionHeading } from './occasion-section-heading'

interface OccasionScheduleCardProps {
  address: string
  area: string
  date: string
  day: string
  onAddressChange: (value: string) => void
  onAreaChange: (value: string) => void
  onDateChange: (value: string) => void
  onDayChange: (value: string) => void
  onTimeChange: (value: string) => void
  time: string
}

interface FieldShellProps {
  children: ReactNode
  htmlFor: string
  label: string
}

function FieldShell({ children, htmlFor, label }: FieldShellProps) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label className="text-[11px] font-semibold text-[#5A737E]" htmlFor={htmlFor}>
        {label}
      </label>
      {children}
    </div>
  )
}

interface SelectFieldProps {
  icon: ReactNode
  id: string
  label: string
  onChange: (value: string) => void
  options: readonly OccasionOption[]
  selectRef?: RefObject<HTMLSelectElement | null>
  value: string
}

function SelectField({
  icon,
  id,
  label,
  onChange,
  options,
  selectRef,
  value,
}: SelectFieldProps) {
  const { t } = useTranslation('common')

  return (
    <FieldShell htmlFor={id} label={label}>
      <div className="relative">
        <select
          className="h-[44px] w-full appearance-none rounded-[10px] border border-[#E3EAEC] bg-[#FCFDFD] px-3 pe-10 text-start text-[11px] text-[#244B59] transition-colors hover:border-[#B9D8D5] focus-visible:border-[#1AA7A1] focus-visible:outline-none"
          id={id}
          onChange={(event) => onChange(event.target.value)}
          ref={selectRef}
          value={value}
        >
          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {t(option.labelKey)}
            </option>
          ))}
        </select>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-[#8AA7B1]"
        >
          {icon}
        </span>
      </div>
    </FieldShell>
  )
}

interface TextFieldProps {
  icon: ReactNode
  id: string
  inputRef?: RefObject<HTMLInputElement | null>
  label: string
  onChange: (value: string) => void
  value: string
}

function TextField({ icon, id, inputRef, label, onChange, value }: TextFieldProps) {
  return (
    <FieldShell htmlFor={id} label={label}>
      <div className="relative">
        <input
          className="h-[44px] w-full rounded-[10px] border border-[#DFE7E9] bg-white px-3 pe-10 text-start text-[12px] text-[#3C5964] transition-colors hover:border-[#B9D8D5] focus-visible:border-[#1AA7A1] focus-visible:outline-none"
          id={id}
          onChange={(event) => onChange(event.target.value)}
          ref={inputRef}
          type="text"
          value={value}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-[#8AA7B1]"
        >
          {icon}
        </span>
      </div>
    </FieldShell>
  )
}

export function OccasionScheduleCard({
  address,
  area,
  date,
  day,
  onAddressChange,
  onAreaChange,
  onDateChange,
  onDayChange,
  onTimeChange,
  time,
}: OccasionScheduleCardProps) {
  const { t, i18n } = useTranslation('common')
  const locale = i18n.language?.toLowerCase().startsWith('ar') ? 'ar-EG' : 'en-US'

  const focusField = (id: string) => {
    document.getElementById(id)?.focus()
  }

  return (
    <section
      aria-labelledby="occasion-schedule-title"
      className="rounded-[22px] border border-[#EDF1F2] bg-white p-5 shadow-[0_10px_35px_rgba(22,62,76,0.016)] sm:p-7"
    >
      <OccasionSectionHeading
        action={
          <button
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DFECEA] bg-[#F4FBFA] px-3 py-1.5 text-[10px] font-medium text-[#399E9C] transition-colors hover:bg-[#EAF7F5]"
            onClick={() => focusField('occasion-time')}
            type="button"
          >
            <Pencil aria-hidden="true" size={12} strokeWidth={1.8} />
            {t('bandDetails.occasion.edit')}
          </button>
        }
        description={t('bandDetails.occasion.schedule.description')}
        icon={<CalendarDays aria-hidden="true" size={20} strokeWidth={1.7} />}
        title={t('bandDetails.occasion.schedule.title')}
        titleId="occasion-schedule-title"
      />

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.5fr]">
        <SelectField
          icon={<Clock size={17} strokeWidth={1.7} />}
          id="occasion-time"
          label={t('bandDetails.occasion.schedule.time')}
          onChange={onTimeChange}
          options={occasionTimeOptions}
          value={time}
        />
        <SelectField
          icon={<CalendarDays size={17} strokeWidth={1.7} />}
          id="occasion-day"
          label={t('bandDetails.occasion.schedule.day')}
          onChange={onDayChange}
          options={occasionDayOptions}
          value={day}
        />
        <SelectField
          icon={<CalendarDays size={17} strokeWidth={1.7} />}
          id="occasion-date"
          label={t('bandDetails.occasion.schedule.date')}
          onChange={onDateChange}
          options={occasionDateOptions}
          value={date}
        />
      </div>

      <div aria-hidden="true" className="my-6 h-px bg-[#EDF1F2]" />

      <OccasionSectionHeading
        action={
          <button
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DFECEA] bg-[#F4FBFA] px-3 py-1.5 text-[10px] font-medium text-[#399E9C] transition-colors hover:bg-[#EAF7F5]"
            onClick={() => focusField('occasion-address')}
            type="button"
          >
            <Pencil aria-hidden="true" size={12} strokeWidth={1.8} />
            {t('bandDetails.occasion.edit')}
          </button>
        }
        description={t('bandDetails.occasion.place.description')}
        icon={<MapPin aria-hidden="true" size={20} strokeWidth={1.7} />}
        title={t('bandDetails.occasion.place.title')}
        titleId="occasion-place-title"
      />

      <div className="mt-5 grid gap-3 sm:grid-cols-[1.6fr_1fr]">
        <TextField
          icon={<MapPin size={17} strokeWidth={1.7} />}
          id="occasion-address"
          label={t('bandDetails.occasion.place.address')}
          onChange={onAddressChange}
          value={address}
        />
        <TextField
          icon={<MapPin size={17} strokeWidth={1.7} />}
          id="occasion-area"
          label={t('bandDetails.occasion.place.area')}
          onChange={onAreaChange}
          value={area}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[#DFEEE9] bg-[#EDF8F5] px-3.5 py-2.5">
        <div className="flex items-start gap-2.5 text-end">
          <span className="mt-0.5 flex size-[18px] shrink-0 items-center justify-center text-[#48998E]">
            <Truck aria-hidden="true" size={18} strokeWidth={1.7} />
          </span>
          <div>
            <p className="text-[11px] font-bold leading-[16px] text-[#48998E]">
              {t('bandDetails.occasion.place.transport')}
            </p>
            <p className="mt-0.5 text-[9px] leading-[14px] text-[#89A39C]">
              {t('bandDetails.occasion.place.transportNote')}
            </p>
          </div>
        </div>
        <p className="text-[16px] font-bold leading-6 text-[#1C9186]">
          ${new Intl.NumberFormat(locale).format(occasionPricing.transport)}
        </p>
      </div>
    </section>
  )
}
