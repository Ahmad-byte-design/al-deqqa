/** Typed presentation data for the Figma About Us page (node 134:1850). */

export interface PerformerImage {
  id: string
  src: string
  altKey: string
  /** Crop values copied from the Figma image fills. */
  cropWidth: string
  cropLeft: string
  /** Visible arch height; taller arches keep an 8px footnote in their Figma wrapper. */
  frameHeight: number
  wrapperHeight: number
  wrapperPaddingBottom: number
}

export interface ValueIconPart {
  src: string
  /** Physical top/right/bottom/left offsets inside the 24×24 icon frame. */
  inset: string
}

export interface CoreValue {
  id: string
  labelKey: string
  iconParts: ValueIconPart[]
}
