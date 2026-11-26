import type { Band } from '../types'

interface BandCardProps {
  band: Band
}

export function BandCard({ band }: BandCardProps) {
  return (
    <article className="card">
      <h3>{band.name}</h3>
      <p>{band.genre}</p>
      <p>{band.city}</p>
      {band.description ? <p>{band.description}</p> : null}
    </article>
  )
}
