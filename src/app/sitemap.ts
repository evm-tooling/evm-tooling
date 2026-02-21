import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/seo'

/**
 * Generates a dynamic sitemap for the EVM Tooling site.
 * This helps search engines discover and index all pages.
 *
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
  ]
}
