import type { MetadataRoute } from 'next';

import { projects } from '@/lib/projects';

import {
  SUPPORTED_LOCALES,
  getPageURL,
  getAlternateLanguages,
} from '@/lib/seo';

const staticPages = [
  '',
  '/about',
  '/contact',
  '/estimator',
  '/proposal',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const projectPages = projects.map(
    (project) => `/projects/${project.slug}`,
  );

  const pages = [
    ...new Set([
      ...staticPages,
      ...projectPages,
    ]),
  ];

  return pages.flatMap((path) =>
    SUPPORTED_LOCALES.map((locale) => ({
      url: getPageURL(locale, path),

      alternates: {
        languages: getAlternateLanguages(path),
      },
    })),
  );
}
