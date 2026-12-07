import { useMemo, useState } from 'react'
import { AlertCircle, CalendarCheck, CheckCheck, ChevronLeft, CircleCheck, Mail } from 'lucide-react'
import { useTranslation } from 'react-i18next'

type NoticeTone = 'success' | 'info' | 'danger'

type Notice = {
  id: string
  title: string
  body: string
  time: string
  tone: NoticeTone
  unread: boolean
}

function toneIcon(tone: NoticeTone) {
  if (tone === 'danger') return AlertCircle
  if (tone === 'info') return Mail
  return CircleCheck
}

function toneStyles(tone: NoticeTone) {
  if (tone === 'danger') {
    return {
      iconWrap: 'border-[#ECCDD5] bg-[#FFF9FA] text-[#A6304D]',
      icon: 'text-[#A6304D]',
    }
  }
  if (tone === 'info') {
    return {
      iconWrap: 'border-[#CCE8E6] bg-white text-[#119B98]',
      icon: 'text-[#119B98]',
    }
  }
  return {
    iconWrap: 'border-[#CCE8E6] bg-white text-[#159E83]',
    icon: 'text-[#159E83]',
  }
}

export function NotificationsPage() {
  const { t } = useTranslation('common')
  const [filter, setFilter] = useState<'all' | 'unread'>('all')
  const [items, setItems] = useState<Notice[]>(() => [
    {
      id: 'approved',
      title: t('notifications.items.approvedTitle'),
      body: t('notifications.items.approvedBody'),
      time: t('notifications.items.approvedTime'),
      tone: 'success',
      unread: true,
    },
    {
      id: 'reminder',
      title: t('notifications.items.reminderTitle'),
      body: t('notifications.items.reminderBody'),
      time: t('notifications.items.reminderTime'),
      tone: 'info',
      unread: true,
    },
    {
      id: 'confirmed',
      title: t('notifications.items.confirmedTitle'),
      body: t('notifications.items.confirmedBody'),
      time: t('notifications.items.confirmedTime'),
      tone: 'success',
      unread: true,
    },
    {
      id: 'expired',
      title: t('notifications.items.expiredTitle'),
      body: t('notifications.items.expiredBody'),
      time: t('notifications.items.expiredTime'),
      tone: 'danger',
      unread: false,
    },
  ])

  const unreadCount = items.filter((i) => i.unread).length
  const visible = useMemo(
    () => (filter === 'unread' ? items.filter((i) => i.unread) : items),
    [items, filter],
  )

  function markAllRead() {
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })))
  }

  function markRead(id: string) {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)))
  }

  return (
    <section className="relative mx-auto w-full max-w-[1320px] px-4 pb-16 pt-8 sm:px-6 sm:pt-10">
      <div className="mx-auto flex w-full max-w-[1230px] flex-col gap-8">
        <header className="flex flex-col items-start gap-2 text-end">
          <h1 className="font-sans text-[34px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#123F49] sm:text-[42px]">
            {t('notifications.title')}
          </h1>
          <p className="max-w-[520px] text-[15px] font-light leading-7 text-[#718B92] sm:text-[17px]">
            {t('notifications.subtitle')}
          </p>
        </header>

        <div className="overflow-hidden rounded-[22px] border border-[#123F49]/10 bg-white shadow-[0_16px_42px_rgba(18,63,73,0.07)]" dir='ltr'>
          <div className="flex flex-col gap-4 border-b border-[#edf1f1] px-5 py-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
            <button
              type="button"
              onClick={markAllRead}
              className="inline-flex items-center gap-2 self-start text-[13px] font-medium text-[#119B98] transition-colors hover:text-[#0d7f7c] disabled:opacity-50"
              disabled={unreadCount === 0}
            >
              <CheckCheck className="size-4" aria-hidden="true" />
              <span>{t('notifications.markAllRead')}</span>
            </button>

            <div className="flex items-end gap-2 self-end" role="tablist" aria-label={t('notifications.title')}>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'unread'}
                onClick={() => setFilter('unread')}
                className={`relative inline-flex min-h-12 items-center gap-2 px-4 text-[14px] transition-colors ${
                  filter === 'unread' ? 'text-[#123F49]' : 'text-[#718B92] hover:text-[#123F49]'
                }`}
              >
                <span
                  className={`inline-flex min-w-6 items-center justify-center rounded-[9px] px-2 py-1 text-[10px] font-bold ${
                    unreadCount > 0 ? 'bg-[#E8F7F6] text-[#119B98]' : 'bg-[#f1f5f5] text-[#8aa0a3]'
                  }`}
                >
                  {unreadCount}
                </span>
                <span>{t('notifications.unread')}</span>
                {filter === 'unread' ? (
                  <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-t-full bg-[#27B9B4]" />
                ) : null}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'all'}
                onClick={() => setFilter('all')}
                className={`relative inline-flex min-h-12 items-center px-4 text-[14px] transition-colors ${
                  filter === 'all' ? 'font-semibold text-[#123F49]' : 'text-[#718B92] hover:text-[#123F49]'
                }`}
              >
                <span>{t('notifications.all')}</span>
                {filter === 'all' ? (
                  <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-t-full bg-[#27B9B4]" />
                ) : null}
              </button>
            </div>
          </div>

          <div className="space-y-3 p-3 sm:p-4">
            {visible.length === 0 ? (
              <div className="px-6 py-16 text-center text-[14px] text-[#718B92]">
                {t('notifications.empty')}
              </div>
            ) : (
              visible.map((item) => {
                const Icon = toneIcon(item.tone)
                const styles = toneStyles(item.tone)
                return (
                  <article
                    key={item.id}
                    className={`flex items-center gap-4 rounded-[14px] border px-4 py-5 sm:gap-5 sm:px-6 ${
                      item.unread
                        ? 'border-transparent bg-[linear-gradient(90deg,rgba(232,247,246,0.45)_0%,#E8F7F6_100%)]'
                        : 'border-[#E2E2E2] bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => markRead(item.id)}
                      className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-[#D4E5E7] text-[#6E969D] transition-colors hover:border-[#119B98] hover:text-[#119B98]"
                      aria-label={item.unread ? t('notifications.markAllRead') : t('notifications.all')}
                      title={item.unread ? t('notifications.markAllRead') : undefined}
                    >
                      <ChevronLeft className="size-5" aria-hidden="true" />
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col items-end gap-1.5 text-end">
                        <div className="flex items-center gap-2">
                          {item.unread ? (
                            <span className="size-[7px] rounded-full bg-[#27B9B4]" aria-hidden="true" />
                          ) : null}
                          <h2 className="text-[16px] font-semibold leading-7 text-[#123F49]">
                            {item.title}
                          </h2>
                        </div>
                        <p className="text-[13px] font-light leading-6 text-[#617E85]">{item.body}</p>
                        <p className="text-[10px] text-[#9AADB1]">{item.time}</p>
                      </div>
                    </div>

                    <span
                      className={`flex size-[52px] shrink-0 items-center justify-center rounded-[15px] border ${styles.iconWrap}`}
                    >
                      <Icon className={`size-[22px] ${styles.icon}`} aria-hidden="true" />
                    </span>
                  </article>
                )
              })
            )}
          </div>
        </div>

        <div className="hidden items-center justify-end gap-2 text-[11px] text-[#8BA0A2] sm:flex">
          <CalendarCheck className="size-3.5" aria-hidden="true" />
          <span>{t('navigation.myReservations')}</span>
        </div>
      </div>
    </section>
  )
}
