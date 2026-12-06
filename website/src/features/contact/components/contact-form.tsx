import { zodResolver } from '@hookform/resolvers/zod'
import { useMemo, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { CheckCircle2 } from 'lucide-react'
import { AppImage } from '@/shared/components/app-image'
import { Button } from '@/shared/components/button'
import { Modal } from '@/shared/components/ui/modal'
import { CONTACT_ASSETS, contactInquiryTypes } from '../data/contact-content'

type Translate = (key: string) => string

function createContactSchema(t: Translate) {
  return z.object({
    name: z.string().trim().min(2, t('contact.form.errors.nameRequired')),
    phone: z
      .string()
      .trim()
      .min(1, t('contact.form.errors.phoneRequired'))
      .regex(/^[\d+\-()\s]{7,20}$/, t('contact.form.errors.phoneInvalid')),
    inquiry: z.string().min(1, t('contact.form.errors.inquiryRequired')),
    message: z.string().trim().optional(),
  })
}

type ContactValues = z.infer<ReturnType<typeof createContactSchema>>

const DEFAULT_VALUES: ContactValues = {
  name: '',
  phone: '',
  inquiry: '',
  message: '',
}

const labelClass = 'block text-[20px] font-medium leading-[30px] text-brand'
const controlClass =
  'w-full rounded-[10px] border border-contact-field-border bg-white text-[14px] leading-[30px] text-brand placeholder:text-contact-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand'
const inputClass = `${controlClass} h-[54px] px-3`
const errorClass = 'mt-1 text-xs font-medium text-price'

function FieldError({ id, message }: { id: string; message?: ReactNode }) {
  if (!message) return null
  return (
    <p className={errorClass} id={id} role="alert">
      {message}
    </p>
  )
}

/** Local-only contact form. It validates and shows a fake success popup. */
export function ContactForm() {
  const { t } = useTranslation('common')
  const [successOpen, setSuccessOpen] = useState(false)

  const schema = useMemo(() => createContactSchema((key) => t(key)), [t])
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm<ContactValues>({
    defaultValues: DEFAULT_VALUES,
    resolver: zodResolver(schema),
  })

  function submitForm(event: FormEvent<HTMLFormElement>) {
    void handleSubmit(() => {
      setSuccessOpen(true)
      reset(DEFAULT_VALUES)
    })(event)
  }

  return (
    <section
      aria-labelledby="contact-form-title"
      className="rounded-[20px] bg-white p-6 shadow-[0_12px_26px_-18px_rgba(64,51,51,0.75)] sm:p-8 lg:min-h-[562px]"
    >
      <h3 className="sr-only" id="contact-form-title">
        {t('contact.form.cardTitle')}
      </h3>

      <form className="flex flex-col gap-5" noValidate onSubmit={submitForm}>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="contact-name">
              {t('contact.form.name')}
            </label>
            <input
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              aria-invalid={Boolean(errors.name)}
              autoComplete="name"
              className={`${inputClass} mt-1.5`}
              id="contact-name"
              placeholder={t('contact.form.namePlaceholder')}
              type="text"
              {...register('name')}
            />
            <FieldError
              id="contact-name-error"
              message={errors.name?.message}
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="contact-phone">
              {t('contact.form.phone')}
            </label>
            <div className="relative mt-1.5">
              <input
                aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                aria-invalid={Boolean(errors.phone)}
                autoComplete="tel"
                className={`${inputClass} pe-14`}
                dir="ltr"
                id="contact-phone"
                inputMode="tel"
                placeholder={t('contact.form.phonePlaceholder')}
                type="tel"
                {...register('phone')}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-[14px] leading-[30px] text-contact-muted"
                dir="ltr"
              >
                {t('contact.form.phonePrefix')}
              </span>
            </div>
            <FieldError
              id="contact-phone-error"
              message={errors.phone?.message}
            />
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="contact-inquiry">
            {t('contact.form.inquiry')}
          </label>
          <div className="relative mt-1.5">
            <select
              aria-describedby={
                errors.inquiry ? 'contact-inquiry-error' : undefined
              }
              aria-invalid={Boolean(errors.inquiry)}
              className={`${controlClass} h-[52px] appearance-none px-3`}
              id="contact-inquiry"
              {...register('inquiry')}
            >
              <option disabled value="">
                {t('contact.form.inquiryPlaceholder')}
              </option>
              {contactInquiryTypes.map((type) => (
                <option key={type} value={type}>
                  {t(`contact.form.inquiryOptions.${type}`)}
                </option>
              ))}
            </select>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-[22px] leading-none text-brand"
            >
              ⌄
            </span>
          </div>
          <FieldError
            id="contact-inquiry-error"
            message={errors.inquiry?.message}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="contact-message">
            {t('contact.form.message')}
          </label>
          <textarea
            className={`${controlClass} mt-1.5 min-h-[176px] resize-y px-3 py-2`}
            id="contact-message"
            placeholder={t('contact.form.messagePlaceholder')}
            {...register('message')}
          />
        </div>

        <Button
          className="mt-1"
          disabled={isSubmitting}
          type="submit"
          variant="contact"
        >
          <span>{t('contact.form.submit')}</span>
          <AppImage
            alt=""
            aria-hidden="true"
            className="shrink-0"
            height={30}
            loading="eager"
            src={CONTACT_ASSETS.sendIcon}
            width={30}
          />
        </Button>
      </form>

      <Modal
        closeLabel={t('contact.form.success.close')}
        contentClassName="p-8 text-center"
        labelledBy="contact-success-title"
        onClose={() => setSuccessOpen(false)}
        open={successOpen}
        panelClassName="max-w-[420px] rounded-[24px]"
      >
        <div className="mx-auto flex size-[72px] items-center justify-center rounded-full bg-[#EDF8F5] text-[#1AABA3]">
          <CheckCircle2 aria-hidden="true" className="size-10" />
        </div>
        <h4 className="mt-5 text-[24px] font-bold text-[#244B59]" id="contact-success-title">
          {t('contact.form.success.title')}
        </h4>
        <p className="mt-2 text-[14px] leading-7 text-[#7D9199]">
          {t('contact.form.success.message')}
        </p>
        <button
          className="mt-6 inline-flex h-[46px] min-w-[160px] items-center justify-center rounded-[10px] bg-[#1AABA3] px-6 text-[14px] font-bold text-white transition-colors hover:bg-[#16938D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AABA3]"
          onClick={() => setSuccessOpen(false)}
          type="button"
        >
          {t('contact.form.success.ok')}
        </button>
      </Modal>
    </section>
  )
}
