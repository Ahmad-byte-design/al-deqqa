import { BandCard } from '../components/band-card'
import { useBands } from '../hooks/use-bands'

export function BandsPage() {
  const { data: bands, isLoading, isError } = useBands()

  return (
    <section className="page">
      <h1>Bands</h1>
      {isLoading ? <p role="status">Loading bands...</p> : null}
      {isError ? <p role="alert">Unable to load bands right now.</p> : null}
      {bands?.length ? (
        <div className="card-grid">
          {bands.map((band) => (
            <BandCard key={band.id} band={band} />
          ))}
        </div>
      ) : null}
    </section>
  )
}
