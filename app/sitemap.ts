import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://example.com'
  return [
    { url: base + '/', changeFrequency: 'monthly', priority: 1 },
    { url: base + '/tool', changeFrequency: 'monthly', priority: 0.9 },
    { url: base + '/about', changeFrequency: 'yearly', priority: 0.5 },
  ]
}


