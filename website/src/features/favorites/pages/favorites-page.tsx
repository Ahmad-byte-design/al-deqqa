import { useEffect } from 'react'
import { Heart } from 'lucide-react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { useQuery } from '@tanstack/react-query'
import { PUBLIC_ROUTES, getBandDetailsRoute } from '@/app/router/routes'
import { useAuthStore } from '@/features/auth/store/auth-store'
import { favoriteKeys, fetchFavorites, resolveApiMediaUrl } from '@/shared/api'
import { BandCard } from '@/shared/components/band-card'
import { useFavoritesStore } from '../store/favorites-store'

export function FavoritesPage() {
  const { t } = useTranslation('common')
  const items = useFavoritesStore((s) => s.items)
  const setItems = useFavoritesStore((s) => s.setItems)
  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken))

  const { data } = useQuery({
    queryKey: favoriteKeys.list(),
    queryFn: ({ signal }) => fetchFavorites(signal),
    enabled: isAuthenticated,
    staleTime: 60_000,
  })

  useEffect(() => {
    if (!data) return
    setItems(
      data.map((fav) => ({
        id: fav.band.id,
        name: fav.band.name,
        description: fav.band.description ?? '',
        imageSrc: resolveApiMediaUrl(
          fav.band.media?.find((item) => item.mediaUrl && item.mediaType !== 'video')?.mediaUrl ??
            '',
        ),
        imageAlt: fav.band.name,
        rating: '0.0',
        price:
          fav.band.basePrice !== null && fav.band.basePrice !== undefined
            ? String(fav.band.basePrice)
            : '',
        href: getBandDetailsRoute(fav.band.id),
      })),
    )
  }, [data, setItems])

  return (
    <section className="relative mx-auto w-full max-w-[1320px] px-4 pb-16 pt-8 sm:px-6 sm:pt-10" dir='ltr'>
      <div className="mx-auto flex w-full max-w-[1224px] flex-col gap-10">
        <header className="flex flex-col items-end gap-2 text-end">
          <h1 className="font-sans text-[34px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#123F49] sm:text-[42px]">
            {t('favorites.title')}
          </h1>
          <p className="text-[15px] font-light leading-7 text-[#718B92] sm:text-[17px]">
            {t('favorites.subtitle')}
          </p>
        </header>

        {items.length === 0 ? (
          <div className="rounded-[24px] border border-[#123F49]/10 bg-white/80 px-6 py-14 text-center shadow-[0_16px_42px_rgba(18,63,73,0.06)] backdrop-blur-[2px] sm:px-10 sm:py-20">
            <div className="mx-auto flex max-w-[440px] flex-col items-center gap-5">
              <span className="flex size-16 items-center justify-center rounded-full bg-[#fff1f2] text-[#D94A5A] ring-1 ring-[#f3d7da]">
                <Heart className="size-7" aria-hidden="true" />
              </span>
              <div className="space-y-2">
                <h2 className="text-[24px] font-semibold text-[#123F49]">
                  {t('favorites.emptyTitle')}
                </h2>
                <p className="text-[14px] leading-7 text-[#718B92]">
                  {t('favorites.emptyBody')}
                </p>
              </div>
              <Link
                to={PUBLIC_ROUTES.packages}
                className="inline-flex min-h-12 items-center justify-center rounded-[14px] bg-[#119B98] px-7 text-[14px] font-semibold text-white transition-colors hover:bg-[#0d7f7c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#119B98]"
              >
                {t('favorites.browse')}
              </Link>
            </div>
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-[26px]">
            {items.map((band) => (
              <li key={band.id} className="h-full">
                <Link
                  className="group block h-full rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1aaba3]"
                  to={band.href}
                >
                  <BandCard
                    bandId={band.id}
                    favoriteHref={band.href}
                    description={band.description}
                    detailsLabel={t('actions.showDetails')}
                    imageAlt={band.imageAlt}
                    imageSrc={band.imageSrc}
                    name={band.name}
                    price={band.price}
                    rating={band.rating}
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
