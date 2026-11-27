import type { Metadata } from 'next'

import { LOCAL_IMAGE, SITE } from './site'

type PageMetadataInput = {
  title: string
  description?: string
  path: string
  type?: 'website' | 'article'
}

function normalizePath(path: string): string {
  if (!path || path === '/') return '/'
  return path.startsWith('/') ? path : `/${path}`
}

export function pageMetadata({
  title,
  description = SITE.description,
  path,
  type = 'website',
}: PageMetadataInput): Metadata {
  const canonical = normalizePath(path)
  const ogImage = `${SITE.url}${LOCAL_IMAGE}`

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type,
      locale: 'id_ID',
      siteName: SITE.name,
      url: canonical,
      title,
      description,
      images: [{ url: ogImage, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  }
}

export const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE.url}#organization`,
      name: SITE.name,
      url: SITE.url,
      description: SITE.description,
      image: `${SITE.url}${LOCAL_IMAGE}`,
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}#website`,
      url: SITE.url,
      name: SITE.name,
      description: SITE.description,
      inLanguage: 'id-ID',
      publisher: { '@id': `${SITE.url}#organization` },
    },
  ],
}
