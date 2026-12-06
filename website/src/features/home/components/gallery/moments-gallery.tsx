import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { AppImage } from '@/shared/components/app-image'
import { moments } from '../../data/home-content'
import { SectionHeading } from '../shared/section-heading'

const AUTO_ADVANCE_MS = 4500
const SLIDE_MS = 800
const SLIDE_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'

/** Entrance: each exposed item slides in from the left, one after another. */
const TRAIN_DISTANCE = 64
const TRAIN_DURATION = 0.8
const TRAIN_STAGGER = 0.18
const TRAIN_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]
const TRAIN_TOTAL_MS =
  (TRAIN_STAGGER * (moments.length - 1) + TRAIN_DURATION) * 1000

const SWIPE_THRESHOLD = 40

/** Three copies let the loop advance with real slides on both sides. */
const UNIQUE_COUNT = moments.length
const FIRST_INDEX = UNIQUE_COUNT
const END_INDEX = UNIQUE_COUNT * 2
const SLIDES = [...moments, ...moments, ...moments]
const ACTIVE_COPY = 1

const HIDDEN_ITEM = { opacity: 0, x: -TRAIN_DISTANCE }
const SHOWN_ITEM = { opacity: 1, x: 0 }

export function MomentsGallery() {
  const { i18n, t } = useTranslation('common')
  const reduceMotion = Boolean(useReducedMotion())
  const regionRef = useRef<HTMLDivElement>(null)
  const inView = useInView(regionRef, { amount: 0.2 })
  const enteredInView = useInView(regionRef, { amount: 0.2, once: true })
  const canObserve = typeof IntersectionObserver !== 'undefined'
  const regionVisible = !canObserve || inView
  // Fire the train entrance only the first time the gallery is on screen.
  const entered = !canObserve || enteredInView

  const [trainComplete, setTrainComplete] = useState(false)
  const [index, setIndex] = useState(FIRST_INDEX)
  const [animate, setAnimate] = useState(false)
  const [interactionPaused, setInteractionPaused] = useState(false)
  const [manualTick, setManualTick] = useState(0)
  const pointerStartX = useRef<number | null>(null)

  const isRtl = i18n.dir(i18n.language) === 'rtl'

  // Hold the carousel still until every item has finished entering. The state
  // update lives in the timeout callback so it never runs during the effect.
  useEffect(() => {
    if (reduceMotion || !entered) return

    const timeout = window.setTimeout(() => setTrainComplete(true), TRAIN_TOTAL_MS)
    return () => window.clearTimeout(timeout)
  }, [entered, reduceMotion])

  const trainDone = reduceMotion || trainComplete

  // Re-enable the slide transition after a silent wrap.
  useEffect(() => {
    if (animate) return

    let innerFrame = 0
    const outerFrame = requestAnimationFrame(() => {
      innerFrame = requestAnimationFrame(() => setAnimate(true))
    })

    return () => {
      cancelAnimationFrame(outerFrame)
      if (innerFrame) cancelAnimationFrame(innerFrame)
    }
  }, [animate])

  // Keep the index inside the middle window by jumping a whole copy, which is
  // visually identical to the position we came from.
  useEffect(() => {
    if (index >= FIRST_INDEX && index < END_INDEX) return

    const timeout = window.setTimeout(() => {
      setAnimate(false)
      setIndex((current) => {
        if (current < FIRST_INDEX) return current + UNIQUE_COUNT
        if (current >= END_INDEX) return current - UNIQUE_COUNT
        return current
      })
    }, SLIDE_MS)

    return () => window.clearTimeout(timeout)
  }, [index])

  const autoPaused =
    reduceMotion || interactionPaused || !regionVisible || !trainDone

  useEffect(() => {
    if (autoPaused) return

    const interval = window.setInterval(() => {
      setIndex((current) => current + 1)
    }, AUTO_ADVANCE_MS)

    return () => window.clearInterval(interval)
  }, [autoPaused, manualTick])

  const goToStep = (step: number) => {
    setManualTick((tick) => tick + 1)
    setIndex((current) => current + step)
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    pointerStartX.current = event.clientX
    setInteractionPaused(true)
  }

  const handlePointerEnd = (clientX: number | null) => {
    const startX = pointerStartX.current
    pointerStartX.current = null
    setInteractionPaused(false)

    if (startX === null || clientX === null) return

    const deltaX = clientX - startX
    if (Math.abs(deltaX) < SWIPE_THRESHOLD) return

    // Swiping against the reading direction advances to the next slide.
    const forward = isRtl ? deltaX > 0 : deltaX < 0
    goToStep(forward ? 1 : -1)
  }

  const trackStyle = {
    '--slide-index': index,
    insetInlineStart:
      'calc(var(--slide-index) * -100% / var(--moments-visible, 2))',
    transition:
      animate && !reduceMotion
        ? `inset-inline-start ${SLIDE_MS}ms ${SLIDE_EASE}`
        : 'none',
  } as CSSProperties

  return (
    <section
      aria-labelledby="home-moments-title"
      className="mx-auto w-full max-w-[1200px] px-4 pt-20 sm:px-6"
    >
      <SectionHeading id="home-moments-title">
        {t('home.gallery.title')}
      </SectionHeading>

      <div
        className="relative isolate"
        onMouseEnter={() => setInteractionPaused(true)}
        onMouseLeave={() => setInteractionPaused(false)}
        ref={regionRef}
      >
        <AppImage
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-8 z-10 block h-auto w-full"
          src="/images/home/gallery/wave-top.svg"
        />

        <div
          className="overflow-hidden"
          onPointerCancel={() => handlePointerEnd(null)}
          onPointerDown={handlePointerDown}
          onPointerLeave={() => {
            if (pointerStartX.current !== null) handlePointerEnd(null)
          }}
          onPointerUp={(event) => handlePointerEnd(event.clientX)}
          style={{ touchAction: 'pan-y' }}
        >
          <ul
            aria-label={t('home.moments.label')}
            className="relative flex [--moments-visible:2] sm:[--moments-visible:3] lg:[--moments-visible:5]"
            style={trackStyle}
          >
            {SLIDES.map((moment, slideIndex) => {
              const copy = Math.floor(slideIndex / UNIQUE_COUNT)
              const isActiveCopy = copy === ACTIVE_COPY
              const shouldTrain = isActiveCopy && !reduceMotion
              const revealed = !shouldTrain || entered
              const trainDelay = shouldTrain
                ? (slideIndex - FIRST_INDEX) * TRAIN_STAGGER
                : 0

              return (
                <li
                  aria-hidden={isActiveCopy ? undefined : true}
                  className="shrink-0 grow-0 px-2 sm:px-2.5"
                  key={`${moment.id}-${slideIndex}`}
                  style={{
                    flexBasis: 'calc(100% / var(--moments-visible, 2))',
                  }}
                >
                  <figure className="flex flex-col items-center gap-3">
                    <motion.div
                      animate={revealed ? SHOWN_ITEM : HIDDEN_ITEM}
                      className="relative z-0 aspect-[207/283] w-full"
                      initial={shouldTrain ? HIDDEN_ITEM : false}
                      transition={
                        shouldTrain
                          ? {
                              delay: trainDelay,
                              duration: TRAIN_DURATION,
                              ease: TRAIN_EASE,
                            }
                          : { duration: 0 }
                      }
                    >
                      <AppImage
                        alt={t(moment.altKey)}
                        className="absolute inset-0 z-0 size-full rounded-[3px] object-cover"
                        height={moment.height}
                        src={moment.src}
                        width={moment.width}
                      />
                    </motion.div>

                    <motion.figcaption
                      animate={revealed ? SHOWN_ITEM : HIDDEN_ITEM}
                      className="relative z-20 text-center text-base text-brand sm:text-lg"
                      initial={shouldTrain ? HIDDEN_ITEM : false}
                      transition={
                        shouldTrain
                          ? {
                              delay: trainDelay,
                              duration: TRAIN_DURATION,
                              ease: TRAIN_EASE,
                            }
                          : { duration: 0 }
                      }
                    >
                      {t(moment.captionKey)}
                    </motion.figcaption>
                  </figure>
                </li>
              )
            })}
          </ul>
        </div>

        <AppImage
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[10px] z-10 block h-auto w-full"
          src="/images/home/gallery/wave-bottom.svg"
        />
      </div>
    </section>
  )
}
