import { useTranslation } from 'react-i18next'
import { sectionHeading } from '@/shared/styles/classes'
import { startingOptions } from '../../data/home-content'
import { StartingOptionCard } from './starting-option-card'

export function StartingOptionsSection() {
  const { t } = useTranslation('common')

  return (
    <section
      className="mx-auto w-full max-w-6xl px-5 py-8"
      aria-labelledby="home-options-title"
    >
      <h2 id="home-options-title" className={sectionHeading}>
        {t('home.options.title')}
      </h2>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {startingOptions.map((option) => (
          <StartingOptionCard key={option.id} option={option} />
        ))}
      </div>
    </section>
  )
}
