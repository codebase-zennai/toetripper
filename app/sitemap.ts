import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.toetripper.com';

  const routes = [
    '',
    '/about',
    '/destinations',
    '/travel-themes',
    '/services/mice-incentive',
    '/services/corporate-travels',
    '/services/experiential-holidays',
    '/journal',
    '/journal/maximizing-roi-on-corporate-retreats',
    '/journal/top-mice-destinations-for-indian-enterprises',
    '/journal/cxo-vip-travel-best-practices',
    '/feedback',
    '/gallery',
    '/contact',
    '/privacy-policy',
    '/terms-of-service',
    '/cancellation-policy',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : route.startsWith('/destinations') || route.startsWith('/services') ? 0.9 : 0.8,
  }));
}
