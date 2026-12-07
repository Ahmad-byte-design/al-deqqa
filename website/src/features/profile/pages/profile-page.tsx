import { useEffect, useState } from 'react'
import { LogOut, Lock, Phone, UserRound } from 'lucide-react'
import { useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { PUBLIC_ROUTES } from '@/app/router/routes'
import { useAuth } from '@/features/auth/hooks/use-auth'
import { useLogoutMutation } from '@/features/auth/hooks/use-logout-mutation'
import { useAuthStore } from '@/features/auth/store/auth-store'

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  const first = parts[0]
  const second = parts[1]
  if (!first) return '؟'
  if (!second) return first.slice(0, 2)
  return `${first.charAt(0)} ${second.charAt(0)}`.trim()
}

export function ProfilePage() {
  const { t } = useTranslation('common')
  const { user } = useAuth()
  const setUser = useAuthStore((s) => s.setUser)
  const logoutMutation = useLogoutMutation()
  const navigate = useNavigate()

  const [fullName, setFullName] = useState(user?.fullName ?? '')
  const [phone, setPhone] = useState(user?.phone ?? '')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setFullName(user?.fullName ?? '')
    setPhone(user?.phone ?? '')
  }, [user?.fullName, user?.phone])

  async function handleLogout() {
    await logoutMutation.mutateAsync().catch(() => undefined)
    navigate(PUBLIC_ROUTES.home, { replace: true })
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (!user) return
    const nextName = fullName.trim() || user.fullName
    const nextPhone = phone.trim() || user.phone
    setUser({ ...user, fullName: nextName, phone: nextPhone })
    setSaved(true)
    window.setTimeout(() => setSaved(false), 1800)
  }

  return (
    <section className="relative mx-auto w-full max-w-[1120px] px-4 pb-16 pt-8 sm:px-6 sm:pt-10" dir='ltr'>
      <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-5">
        <header className="flex flex-col items-end gap-2 text-end">
          <p className="text-[13px] font-medium tracking-[0.02em] text-[#2BBDB8]">
            {t('profile.title')}
          </p>
          <h1 className="font-sans text-[32px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#073E46] sm:text-[40px]">
            {user?.fullName ? user.fullName : t('profile.title')}
          </h1>
          <p className="text-sm font-light text-[#758E91]">{t('profile.subtitle')}</p>
        </header>

        <div className="rounded-[22px] border border-[#155963]/[0.08] bg-white/95 p-5 shadow-[0_18px_52px_rgba(8,63,70,0.07)] sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <button
              type="button"
              onClick={() => void handleLogout()}
              disabled={logoutMutation.isPending}
              className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-[13px] border border-[#E7CBD6] bg-white px-5 text-[12px] font-semibold text-[#8C3152] transition-colors hover:bg-[#fff8fa] disabled:opacity-60 md:self-center"
            >
              <LogOut className="size-4" aria-hidden="true" />
              <span>{logoutMutation.isPending ? t('profile.loggingOut') : t('profile.logout')}</span>
            </button>

            <div className="flex items-center gap-5 self-end md:self-auto">
              <div className="flex flex-col items-end gap-1.5 text-end">
                <h2 className="text-[22px] font-semibold leading-tight text-[#073E46]">
                  {user?.fullName ?? t('profile.title')}
                </h2>
                <p className="text-[12px] font-light text-[#69868A]" dir="ltr">
                  {user?.phone ?? '—'}
                </p>
                <p className="inline-flex items-center gap-1 rounded-[7px] bg-[#EEF9F8] px-3 py-1 text-[10px] text-[#155963]">
                  <span>{t('profile.registeredVia')}</span>
                  <span className="font-medium">{t('profile.memberBadge')}</span>
                </p>
              </div>

              <div className="relative shrink-0">
                <div className="flex size-[84px] items-center justify-center rounded-full border-[3px] border-white bg-[linear-gradient(145deg,#36C7C2_0%,#12616B_100%)] text-[22px] font-semibold text-white shadow-[0_9px_25px_rgba(21,89,99,0.2)]">
                  <span aria-hidden="true">{getInitials(user?.fullName ?? '')}</span>
                  <span className="sr-only">{user?.fullName}</span>
                </div>
                <span className="absolute bottom-1 start-1 flex size-6 items-center justify-center rounded-full border-2 border-white bg-[#8C3152] text-white">
                  <UserRound className="size-3" aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSave}
          className="rounded-[22px] border border-[#155963]/[0.08] bg-white/95 p-5 shadow-[0_18px_52px_rgba(8,63,70,0.07)] sm:p-8"
        >
          <div className="flex flex-col items-end gap-2 border-b border-[#eef2f2] pb-6 text-end">
            <p className="text-[11px] font-semibold tracking-[0.05em] text-[#2BBDB8]">
              {t('profile.personalInfoEyebrow')}
            </p>
            <h2 className="text-[24px] font-semibold text-[#073E46] sm:text-[28px]">
              {t('profile.personalInfo')}
            </h2>
            <p className="text-[12px] font-light text-[#758E91]">{t('profile.personalInfoHint')}</p>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <label className="flex flex-col items-end gap-2 text-end">
              <span className="text-[11px] font-medium text-[#4E6E72]">{t('profile.fullName')}</span>
              <div className="flex w-full items-center rounded-[11px] border border-[#E4EBEA] bg-[#F7F9F9] px-4 focus-within:border-[#2BBDB8] focus-within:ring-2 focus-within:ring-[#2BBDB8]/15">
                <UserRound className="size-[18px] shrink-0 text-[#7D999C]" aria-hidden="true" />
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="min-h-[50px] w-full bg-transparent px-3 text-[13px] text-[#31575B] outline-none placeholder:text-[#9ab0b2]"
                  placeholder={t('profile.fullName')}
                  autoComplete="name"
                />
              </div>
            </label>

            <label className="flex flex-col items-end gap-2 text-end">
              <span className="text-[11px] font-medium text-[#4E6E72]">{t('profile.phone')}</span>
              <div className="flex w-full items-center rounded-[11px] border border-[#E4EBEA] bg-[#F7F9F9] px-4 focus-within:border-[#2BBDB8] focus-within:ring-2 focus-within:ring-[#2BBDB8]/15">
                <Phone className="size-[18px] shrink-0 text-[#7D999C]" aria-hidden="true" />
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="min-h-[50px] w-full bg-transparent px-3 text-[13px] text-[#31575B] outline-none placeholder:text-[#9ab0b2]"
                  placeholder={t('profile.phone')}
                  autoComplete="tel"
                  inputMode="tel"
                  dir="ltr"
                />
              </div>
            </label>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#eef2f2] pt-5">
            <p className={`text-[12px] text-[#159E83] transition-opacity ${saved ? 'opacity-100' : 'opacity-0'}`}>
              {t('profile.saved')}
            </p>
            <button
              type="submit"
              className="inline-flex min-h-11 items-center justify-center rounded-[13px] bg-[#119B98] px-6 text-[13px] font-semibold text-white transition-colors hover:bg-[#0d7f7c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#119B98]"
            >
              {t('profile.save')}
            </button>
          </div>
        </form>

        <div className="flex flex-col gap-4 rounded-[17px] border border-[#155963]/[0.08] bg-white/95 p-5 shadow-[0_18px_52px_rgba(8,63,70,0.07)] sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <button
            type="button"
            onClick={() => window.alert(t('profile.changePasswordSoon'))}
            className="inline-flex min-h-11 items-center justify-center self-start rounded-[10px] px-1 text-[12px] font-semibold text-[#155963] underline decoration-[#b9d6d8] underline-offset-4 transition-colors hover:text-[#119B98]"
          >
            {t('profile.changePassword')}
          </button>

          <div className="flex items-center gap-4 self-end sm:self-auto">
            <div className="flex flex-col items-end gap-1 text-end">
              <p className="text-[14px] font-semibold text-[#073E46]">{t('profile.password')}</p>
              <p className="text-[10px] text-[#8BA0A2]">{t('profile.passwordHint')}</p>
            </div>
            <span className="flex size-11 items-center justify-center rounded-[13px] bg-[#FAEDF2] text-[#8C3152]">
              <Lock className="size-5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
