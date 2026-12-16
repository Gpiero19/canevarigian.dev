import type { MetadataRoute } from 'next';
import { config } from '@/lib/config';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: config.siteUrl, lastModified: new Date() },
    { url: `${config.siteUrl}/projects/sdd-multi-agent-scaffold`, lastModified: new Date() },
  ];
}
