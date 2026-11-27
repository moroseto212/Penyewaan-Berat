import type { MetadataRoute } from 'next'

import {
  getEquipmentList,
  getProjects,
  getPublishedPosts,
  getServices,
} from '@/lib/queries'
import { SITE } from '@/lib/site'

const STATIC_ROUTES = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/tentang-kami', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/katalog-alat', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/layanan', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/area-layanan', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/proyek', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/testimoni', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/blog', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/faq', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/kontak', priority: 0.6, changeFrequency: 'monthly' },
] as const

function dateOrNow(value: unknown): Date {
  if (typeof value !== 'string') return new Date()
  const parsed = new Date(value)
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [equipment, posts, projects, services] = await Promise.all([
    getEquipmentList({ page: 1, perPage: 1000, sort: 'terbaru' }),
    getPublishedPosts({ page: 1, perPage: 1000 }),
    getProjects({ limit: 1000 }),
    getServices(1000),
  ])

  return [
    ...STATIC_ROUTES.map((route) => ({
      url: `${SITE.url}${route.path === '/' ? '' : route.path}`,
      lastModified: new Date(),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...equipment.items.map((item) => ({
      url: `${SITE.url}/katalog-alat/${item.slug}`,
      lastModified: dateOrNow(item.updated_at ?? item.created_at),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...services.map((service) => ({
      url: `${SITE.url}/layanan/${service.slug}`,
      lastModified: dateOrNow(service.updated_at ?? service.created_at),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...projects.map((project) => ({
      url: `${SITE.url}/proyek/${project.slug}`,
      lastModified: dateOrNow(project.updated_at ?? project.created_at),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...posts.map((post) => ({
      url: `${SITE.url}/blog/${post.slug}`,
      lastModified: dateOrNow(post.updated_at ?? post.published_at ?? post.created_at),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
