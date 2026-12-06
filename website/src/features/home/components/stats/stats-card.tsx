import { motion, useInView, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AppImage } from '@/shared/components/app-image'
import { SectionTitle } from '@/shared/components/section-title'
import { stats as fallbackStats } from '../../data/home-content'
import { useHomeStatistics } from '../../hooks/use-home-statistics'

interface ParsedStatValue {
  prefix: string
  suffix: string
  target: number
  fractionDigits: number
}

function parseStatValue(value: string): ParsedStatValue {
  const match = value.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(\D*)$/)

  if (!match) {
    return { prefix: value, suffix: '', target: 0, fractionDigits: 0 }
  }

  const prefix = match[1] ?? ''
  const numericPart = match[2] ?? '0'
  const suffix = match[3] ?? ''
  const normalized = numericPart.replace(/,/g, '')
  const fractionDigits = normalized.includes('.')
    ? (normalized.split('.')[1]?.length ?? 0)
    : 0

  return {
    prefix,
    suffix,
    target: Number(normalized),
    fractionDigits,
  }
}

function formatStatValue(
  value: number,
  parsed: ParsedStatValue,
  formatter: Intl.NumberFormat,
) {
  return `${parsed.prefix}${formatter.format(value)}${parsed.suffix}`
}

interface CountUpProps {
  value: string
  className?: string
  /** Milliseconds to wait after the value enters the viewport. */
  delay?: number
}

interface StatIconProps {
  icon: string
  delay?: number
}

/** Scales the icon in from zero every time it enters view. */
function StatIcon({ icon, delay = 0 }: StatIconProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: false, amount: 0.6 })
  const reduceMotion = Boolean(useReducedMotion())
  const canObserve = typeof IntersectionObserver !== 'undefined'
  const active = !canObserve || inView

  return (
    <motion.span
      animate={{ scale: active || reduceMotion ? 1 : 0 }}
      className="flex size-16 items-center justify-center rounded-[22px] bg-[#eaf7f6] shadow-[0_1px_1px_rgba(0,0,0,0.05)]"
      initial={{ scale: reduceMotion ? 1 : 0 }}
      ref={ref}
      transition={{
        delay,
        damping: 17,
        mass: 0.65,
        stiffness: 190,
        type: 'spring',
      }}
    >
      <AppImage alt="" aria-hidden="true" className="size-8" src={icon} />
    </motion.span>
  )
}

interface CountUpTextProps {
  active: boolean
  delay: number
  format: (current: number) => string
  reduceMotion: boolean
  target: number
}

function CountUpText({
  active,
  delay,
  format,
  reduceMotion,
  target,
}: CountUpTextProps) {
  const [displayValue, setDisplayValue] = useState(() => format(0))

  useEffect(() => {
    if (!active || reduceMotion) return

    const duration = 1500
    const startedAt = performance.now() + delay
    let frame = 0

    const tick = (now: number) => {
      const progress = Math.min(Math.max((now - startedAt) / duration, 0), 1)
      const eased = 1 - (1 - progress) ** 3

      setDisplayValue(format(target * eased))

      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, delay, format, reduceMotion, target])

  return <>{reduceMotion && active ? format(target) : displayValue}</>
}

/** Counts from zero to the final stat every time it enters view. */
function CountUp({ value, className, delay = 0 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const parsed = useMemo(() => parseStatValue(value), [value])
  const formatter = useMemo(
    () =>
      new Intl.NumberFormat('en-US', {
        maximumFractionDigits: parsed.fractionDigits,
        minimumFractionDigits: parsed.fractionDigits,
      }),
    [parsed.fractionDigits],
  )
  const format = useCallback(
    (current: number) => formatStatValue(current, parsed, formatter),
    [formatter, parsed],
  )
  const inView = useInView(ref, { once: false, margin: '0px 0px -12% 0px' })
  const reduceMotion = Boolean(useReducedMotion())
  const canObserve = typeof IntersectionObserver !== 'undefined'
  const active = !canObserve || inView

  return (
    <>
      <span aria-hidden="true" className={className} ref={ref}>
        <CountUpText
          active={active}
          delay={delay}
          format={format}
          key={active ? 'counting' : 'idle'}
          reduceMotion={reduceMotion}
          target={parsed.target}
        />
      </span>
      <span className="sr-only">{value}</span>
    </>
  )
}

/** Floating proof card that overlaps the hero on the Figma frame. */
function formatCount(value: number): string {
  return `+${new Intl.NumberFormat('en-US').format(value)}`
}

export function StatsCard() {
  const { t } = useTranslation('common')
  const { data } = useHomeStatistics()

  const items = fallbackStats.map((stat) => {
    if (!data) return stat
    switch (stat.id) {
      case 'clients':
        return { ...stat, value: formatCount(data.totalCustomers) }
      case 'events':
        return { ...stat, value: formatCount(data.totalBookings) }
      case 'bands':
        return { ...stat, value: formatCount(data.totalBands) }
      case 'rating':
        return {
          ...stat,
          value: new Intl.NumberFormat('en-US', {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          }).format(data.averageRating),
        }
      default:
        return stat
    }
  })

  return (
    <section
      aria-labelledby="home-stats-title"
      className="relative z-10 mx-auto mt-10 w-full max-w-[1200px] px-3 sm:mt-12 sm:px-6"
    >
      <SectionTitle className="sr-only" id="home-stats-title">
        {t('home.stats.title')}
      </SectionTitle>
      <div className="relative isolate overflow-hidden rounded-[28px] border border-[#41bfb6]/25 bg-white/95 px-5 py-8 shadow-[0_15px_40px_-10px_rgba(42,87,100,0.12),0_4px_16px_-4px_rgba(65,191,183,0.1)] sm:rounded-[44px] sm:px-12 sm:py-6">
        <AppImage
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 left-0 -z-10 h-36 w-56 opacity-95"
          src="/images/home/stats/curve-top-left.svg"
        />
        <AppImage
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-6 right-0 -z-10 h-36 w-72 opacity-95"
          src="/images/home/stats/wave-bottom-right.svg"
        />

        <dl className="relative grid grid-cols-2 gap-y-8 sm:grid-cols-4">
          {items.map((stat, index) => (
            <div
              className={`flex flex-col items-center gap-2 px-2 text-center ${index > 0 ? 'sm:border-s sm:border-[#e2ddd6]' : ''}`}
              key={stat.id}
            >
              <dt className="sr-only">{t(stat.labelKey)}</dt>
              <dd className="flex flex-col items-center gap-2">
                <StatIcon delay={index * 0.08} icon={stat.icon} />
                <CountUp
                  className="font-latin text-2xl font-medium tracking-[-1.05px] text-brand-deep sm:text-[30px] sm:leading-10"
                  delay={index * 100}
                  value={stat.value}
                />
                <span className="text-sm leading-6 text-brand-muted sm:text-[18px] sm:leading-7">
                  {t(stat.labelKey)}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
