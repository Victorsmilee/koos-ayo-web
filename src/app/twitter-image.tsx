import OpenGraphImage from './opengraph-image'

export const runtime = 'nodejs'
export const alt = 'KooS: learn how your relationship actually works'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function TwitterImage() {
  return OpenGraphImage()
}
