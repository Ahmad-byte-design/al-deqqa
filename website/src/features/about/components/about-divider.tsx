import { aboutAssets } from '../data/about-content'

/** Paired teal wave rules used between the Figma About Us sections. */
export function AboutDivider({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative mx-auto h-[21px] w-full max-w-[1251px] opacity-30 ${className}`}
    >
      <img
        alt=""
        className="absolute start-0 top-[5px] h-[10.5px] w-full max-w-none"
        height={15.7487}
        src={aboutAssets.dividerWaveA}
        width={1118.09}
      />
      <img
        alt=""
        className="absolute start-0 top-[9.5px] h-[10.5px] w-full max-w-none"
        height={16.3317}
        src={aboutAssets.dividerWaveB}
        width={1118.12}
      />
    </div>
  )
}
