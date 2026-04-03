import { Helmet } from 'react-helmet-async'

const DEFAULT_TITLE = 'Abdelaziz Elrasheed · Full-Stack Developer'
const DEFAULT_DESC =
  'Full-stack & mobile developer — Laravel, React, Next.js, Node.js. Scalable web systems, product engineering, Hyderabad / remote.'

function absUrl(path) {
  const base = (import.meta.env.VITE_SITE_URL || '').replace(/\/$/, '')
  if (!base) return path.startsWith('http') ? path : path
  if (path.startsWith('http')) return path
  return `${base}${path.startsWith('/') ? path : `/${path}`}`
}

/**
 * @param {{ title?: string, description?: string, path?: string, image?: string, noIndex?: boolean }} props
 */
export function Seo({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESC,
  path = '',
  image = '/about.jpg',
  noIndex = false,
}) {
  const url = absUrl(path || '/')
  const ogImage = absUrl(image)

  return (
    <Helmet prioritizeSeoTags>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noIndex && <meta name="robots" content="noindex,nofollow" />}

      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:alt" content={title} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      <meta name="author" content="Abdelaziz Elrasheed" />
      <meta name="theme-color" content="#42c77a" />
    </Helmet>
  )
}
