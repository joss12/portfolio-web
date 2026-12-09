import type { Metadata } from 'next';

export const SITE_URL =
  'https://www.eddymouity.dev';

export const SITE_NAME = 'Eddy Mouity';

export const LOCALES = [
  'en',
  'ko',
  'fr',
] as const;

export const SUPPORTED_LOCALES = LOCALES;

export type SiteLocale =
  (typeof LOCALES)[number];

export type SEOLocale = SiteLocale;

export type PageName =
  | 'home'
  | 'about'
  | 'contact'
  | 'estimator'
  | 'proposal';

export type SEOPage = PageName;

export const DEFAULT_LOCALE: SiteLocale =
  'en';

export const SOCIAL_IMAGE =
  '/og/cover.png';

export const PROFILE_IMAGE =
  '/photo/photo_final.jpeg';

export const SOCIAL_PROFILES = [
  'https://github.com/joss12',
  'https://www.linkedin.com/in/eddymouity',
];

const seoContent = {
  en: {
    role: 'Independent Software Developer',

    ogLocale: 'en_US',

    home: {
      title:
        'Eddy Mouity | Backend & Full-Stack Software Developer',

      description:
        'Independent software developer based in South Korea. Custom web applications, backend systems, REST APIs, e-commerce, ERP, SaaS and international software development services.',
    },

    about: {
      title:
        'About | Software Developer',

      description:
        'Discover my software development background, technical expertise, engineering philosophy and approach to building reliable applications and backend systems.',
    },

    contact: {
      title:
        'Contact | Software Development & Professional Collaboration',

      description:
        'Contact Eddy Mouity for custom software development, backend engineering, freelance assignments, international collaboration and employment opportunities.',
    },

    estimator: {
      title:
        'Software Development Cost Estimator | Free Project Simulation',

      description:
        'Simulate the estimated cost and development duration of your software project. Explore e-commerce, SaaS, ERP, backend APIs and custom applications in eight currencies.',
    },

    proposal: {
      title:
        'Free Project Brief Builder | Software Development Planning',

      description:
        'Prepare a structured software development project brief. Define your business objectives, technical requirements, features, budget and preferred development timeline.',
    },

    keywords: [
      'Eddy Mouity',
      'Software Developer South Korea',
      'Independent Software Developer',
      'Freelance Software Developer',
      'Backend Developer',
      'Full Stack Developer',
      'Custom Software Development',
      'Web Application Development',
      'API Development',
      'REST API Development',
      'E-Commerce Development',
      'MVP Development',
      'SaaS Development',
      'ERP Development',
      'CRM Development',
      'International Software Developer',
      'Remote Software Developer',
      'Software Development Cost Estimator',
      'Software Engineering',
      'Business Automation',
    ],

    services: [
      'Web Application Development',
      'Backend & API Development',
      'Full-Stack Development',
      'E-Commerce Development',
      'MVP Development',
      'SaaS Development',
      'ERP & CRM Development',
      'Database Design',
      'Business Automation',
      'Maintenance & Integration',
    ],
  },

  ko: {
    role: '독립 소프트웨어 개발자',

    ogLocale: 'ko_KR',

    home: {
      title:
        'Eddy Mouity | 백엔드 및 풀스택 소프트웨어 개발자',

      description:
        '대한민국을 기반으로 활동하는 소프트웨어 개발자입니다. 맞춤형 웹 애플리케이션, 백엔드 시스템, REST API, 전자상거래, ERP, SaaS 및 국제 개발 협업을 제공합니다.',
    },

    about: {
      title:
        '개발자 소개 | 소프트웨어 개발자',

      description:
        '소프트웨어 개발 경력, 기술 역량, 개발 철학 및 안정적인 웹 애플리케이션과 백엔드 시스템 개발 접근 방식을 소개합니다.',
    },

    contact: {
      title:
        '문의하기 | 소프트웨어 개발 및 전문 협업',

      description:
        '맞춤형 소프트웨어 개발, 백엔드 개발, 프리랜서 업무, 국제 프로젝트 및 채용 기회에 대해 문의하세요.',
    },

    estimator: {
      title:
        '소프트웨어 개발 비용 견적 시뮬레이터',

      description:
        '전자상거래, SaaS, ERP, 백엔드 API 및 맞춤형 애플리케이션의 예상 개발 비용과 기간을 8가지 통화로 시뮬레이션하세요.',
    },

    proposal: {
      title:
        '무료 프로젝트 기획서 작성 도구',

      description:
        '비즈니스 목표, 기술 요구사항, 필요한 기능, 예산 및 희망 개발 일정을 체계적인 프로젝트 기획서로 작성하세요.',
    },

    keywords: [
      'Eddy Mouity',
      '한국 소프트웨어 개발자',
      '프리랜서 개발자',
      '백엔드 개발자',
      '풀스택 개발자',
      '웹 개발자',
      '웹 애플리케이션 개발',
      '맞춤형 소프트웨어 개발',
      'API 개발',
      'REST API 개발',
      '쇼핑몰 개발',
      'MVP 개발',
      '경기도 개발자',
      '안산 개발자',
      'SaaS 개발',
      'ERP 개발',
      'CRM 개발',
      '소프트웨어 개발 비용',
      '국제 프로젝트 개발',
      '비즈니스 자동화',
    ],

    services: [
      '웹 애플리케이션 개발',
      '백엔드 및 API 개발',
      '풀스택 개발',
      '이커머스 개발',
      'MVP 개발',
      'SaaS 개발',
      'ERP 및 CRM 개발',
      '데이터베이스 설계',
      '비즈니스 자동화',
      '유지보수 및 시스템 연동',
    ],
  },

  fr: {
    role: 'Développeur logiciel indépendant',

    ogLocale: 'fr_FR',

    home: {
      title:
        'Eddy Mouity | Développeur Backend et Full-Stack',

      description:
        'Développeur logiciel indépendant basé en Corée du Sud. Applications web sur mesure, systèmes backend, API REST, e-commerce, ERP, SaaS et collaboration internationale.',
    },

    about: {
      title:
        'À propos | Développeur logiciel',

      description:
        'Découvrez mon parcours, mon expertise technique, ma philosophie de développement et mon approche de la conception de logiciels fiables.',
    },

    contact: {
      title:
        'Contact | Développement logiciel et collaboration professionnelle',

      description:
        'Contactez Eddy Mouity pour vos projets logiciels, développements backend, missions freelance, collaborations internationales et opportunités professionnelles.',
    },

    estimator: {
      title:
        'Estimateur de coût de développement logiciel | Simulation gratuite',

      description:
        'Simulez le coût et la durée de votre projet logiciel : e-commerce, SaaS, ERP, API backend et applications sur mesure dans huit devises.',
    },

    proposal: {
      title:
        'Créateur gratuit de cahier des charges logiciel',

      description:
        'Préparez un cahier des charges structuré en définissant vos objectifs, besoins techniques, fonctionnalités, budget et délais de développement.',
    },

    keywords: [
      'Eddy Mouity',
      'Développeur logiciel',
      'Développeur indépendant',
      'Développeur freelance',
      'Développeur backend',
      'Développeur full stack',
      'Développeur en Corée du Sud',
      'Développement web',
      'Développement API',
      'Développement API REST',
      'Développement e-commerce',
      'Logiciels sur mesure',
      'Développement MVP',
      'Développement SaaS',
      'Développement ERP',
      'Développement CRM',
      'Développeur international',
      'Développement logiciel à distance',
      'Automatisation des processus',
      'Estimateur de coût logiciel',
    ],

    services: [
      'Développement d’applications web',
      'Développement backend et API',
      'Développement full-stack',
      'Développement e-commerce',
      'Développement MVP',
      'Développement SaaS',
      'Développement ERP et CRM',
      'Conception de bases de données',
      'Automatisation des processus',
      'Maintenance et intégration',
    ],
  },
} as const;

const technologyKeywords = [
  'Node.js',
  'Express.js',
  'JavaScript',
  'TypeScript',
  'Go',
  'Golang',
  'Java',
  'Spring Boot',
  'React',
  'Next.js',
  'PostgreSQL',
  'MySQL',
  'Redis',
  'Docker',
  'REST APIs',
  'WebSockets',
  'Software Engineering',
  'Backend Architecture',
];

const pagePaths: Record<PageName, string> = {
  home: '',
  about: '/about',
  contact: '/contact',
  estimator: '/estimator',
  proposal: '/proposal',
};

/**
 * Resolve a language supported by the website.
 */
export function normalizeLocale(
  locale: string,
): SiteLocale {
  if (
    locale === 'ko' ||
    locale === 'fr'
  ) {
    return locale;
  }

  return DEFAULT_LOCALE;
}

/**
 * Compatibility with the new international SEO API.
 */
export function resolveSEOLocale(
  locale: string,
): SEOLocale {
  return normalizeLocale(locale);
}

/**
 * Retrieve localized SEO content.
 */
export function getSeoContent(
  locale: string,
) {
  return seoContent[
    normalizeLocale(locale)
  ];
}

/**
 * Convert a relative path into an absolute URL.
 */
export function absoluteUrl(
  path = '',
): string {
  return new URL(
    path || '/',
    SITE_URL,
  ).toString();
}

/**
 * Generate the canonical URL for a localized page.
 */
export function localizedUrl(
  locale: string,
  path = '',
): string {
  const language =
    normalizeLocale(locale);

  const cleanPath = path.replace(
    /^\/+|\/+$/g,
    '',
  );

  return absoluteUrl(
    cleanPath
      ? `/${language}/${cleanPath}`
      : `/${language}`,
  );
}

/**
 * Compatibility with the new SEO URL helper.
 */
export function getPageURL(
  locale: string,
  path = '',
): string {
  return localizedUrl(
    locale,
    path,
  );
}

/**
 * Generate alternate language URLs.
 */
export function languageAlternates(
  path = '',
): Record<string, string> {
  return {
    en: localizedUrl('en', path),

    ko: localizedUrl('ko', path),

    fr: localizedUrl('fr', path),

    'x-default': localizedUrl(
      DEFAULT_LOCALE,
      path,
    ),
  };
}

/**
 * Compatibility with the new sitemap implementation.
 */
export function getAlternateLanguages(
  path = '',
): Record<string, string> {
  return languageAlternates(path);
}

export interface MetadataOptions {
  locale: string;
  title: string;
  description: string;
  path?: string;
  image?: string;
  imageAlt?: string;
  keywords?: readonly string[];
  type?: 'website' | 'profile';
  absoluteTitle?: boolean;
  index?: boolean;
}

/**
 * Generate metadata for public pages,
 * projects and commercial tools.
 */
export function createPageMetadata({
  locale,
  title,
  description,
  path = '',
  image = SOCIAL_IMAGE,
  imageAlt = SITE_NAME,
  keywords = [],
  type = 'website',
  absoluteTitle = false,
  index = true,
}: MetadataOptions): Metadata {
  const language =
    normalizeLocale(locale);

  const copy =
    getSeoContent(language);

  const canonical =
    localizedUrl(
      language,
      path,
    );

  const imageUrl =
    absoluteUrl(image);

  const socialTitle =
    absoluteTitle
      ? title
      : `${title} · ${SITE_NAME}`;

  return {
    metadataBase:
      new URL(SITE_URL),

    title:
      absoluteTitle
        ? { absolute: title }
        : title,

    description,

    applicationName: SITE_NAME,

    authors: [
      {
        name: SITE_NAME,

        url: SITE_URL,
      },
    ],

    creator: SITE_NAME,

    publisher: SITE_NAME,

    keywords: [
      ...new Set([
        ...copy.keywords,
        ...technologyKeywords,
        ...keywords,
      ]),
    ],

    alternates: {
      canonical,

      languages:
        languageAlternates(path),
    },

    openGraph: {
      type,

      url: canonical,

      siteName: SITE_NAME,

      title: socialTitle,

      description,

      locale: copy.ogLocale,

      alternateLocale: LOCALES
        .filter(
          (item) =>
            item !== language,
        )
        .map(
          (item) =>
            seoContent[item].ogLocale,
        ),

      images: [
        {
          url: imageUrl,

          alt: imageAlt,

          ...(image === SOCIAL_IMAGE
            ? {
                width: 1200,

                height: 630,
              }
            : {}),
        },
      ],
    },

    twitter: {
      card: 'summary_large_image',

      title: socialTitle,

      description,

      images: [
        {
          url: imageUrl,

          alt: imageAlt,
        },
      ],
    },

    robots: {
      index,

      follow: true,

      googleBot: {
        index,

        follow: true,

        'max-image-preview': 'large',

        'max-snippet': -1,

        'max-video-preview': -1,
      },
    },

    category: 'Software Development',
  };
}

/**
 * Original page metadata API.
 *
 * Existing pages and layouts continue to use
 * this function without modification.
 */
export function getPageMetadata(
  locale: string,
  page: PageName,
): Metadata {
  const copy =
    getSeoContent(locale);

  const pageContent =
    copy[page];

  return createPageMetadata({
    locale,

    title: pageContent.title,

    description:
      pageContent.description,

    path: pagePaths[page],

    type:
      page === 'about'
        ? 'profile'
        : 'website',

    absoluteTitle:
      page === 'home',
  });
}

/**
 * New international SEO metadata API.
 *
 * Both the original and new APIs use
 * the same metadata configuration.
 */
export function createSEOMetadata(
  locale: string,
  page: SEOPage = 'home',
): Metadata {
  return getPageMetadata(
    locale,
    page,
  );
}

/**
 * Professional identity, website and service data.
 *
 * Retains compatibility with the existing layout.
 */
export function getStructuredData(
  locale: string,
) {
  const language =
    normalizeLocale(locale);

  const copy =
    getSeoContent(language);

  const personId =
    `${SITE_URL}/#person`;

  const websiteId =
    `${SITE_URL}/#website`;

  return {
    '@context':
      'https://schema.org',

    '@graph': [
      {
        '@type': 'Person',

        '@id': personId,

        name: SITE_NAME,

        url: localizedUrl(
          DEFAULT_LOCALE,
          'about',
        ),

        image:
          absoluteUrl(PROFILE_IMAGE),

        jobTitle: copy.role,

        description:
          copy.about.description,

        sameAs: SOCIAL_PROFILES,

        knowsLanguage: [
          'en',
          'ko',
          'fr',
        ],

        workLocation: {
          '@type': 'Place',

          address: {
            '@type': 'PostalAddress',

            addressCountry: 'KR',
          },
        },

        knowsAbout: [
          'Software Development',
          'Backend Development',
          'Full-Stack Development',
          'Web Development',
          'API Design',
          'REST API Development',
          'Distributed Systems',
          'Database Design',
          'E-Commerce Development',
          'SaaS Development',
          'ERP and CRM Development',
          'Go',
          'Java',
          'Spring Boot',
          'Node.js',
          'Express.js',
          'JavaScript',
          'TypeScript',
          'React',
          'Next.js',
          'PostgreSQL',
          'MySQL',
          'Redis',
          'Docker',
          'WebSockets',
        ],

        hasOfferCatalog: {
          '@type': 'OfferCatalog',

          name: copy.role,

          itemListElement:
            copy.services.map(
              (service) => ({
                '@type': 'Offer',

                itemOffered: {
                  '@type': 'Service',

                  name: service,

                  serviceType: service,

                  provider: {
                    '@id': personId,
                  },

                  areaServed:
                    'Worldwide',
                },
              }),
            ),
        },
      },

      {
        '@type': 'WebSite',

        '@id': websiteId,

        name: SITE_NAME,

        url: SITE_URL,

        description:
          copy.home.description,

        inLanguage: [
          ...LOCALES,
        ],

        publisher: {
          '@id': personId,
        },
      },

      {
        '@type': 'ItemList',

        '@id':
          `${localizedUrl(language)}#services`,

        name: copy.role,

        itemListElement:
          copy.services.map(
            (service, index) => ({
              '@type': 'ListItem',

              position: index + 1,

              item: {
                '@type': 'Service',

                name: service,

                serviceType: service,

                provider: {
                  '@id': personId,
                },

                areaServed:
                  'Worldwide',

                url:
                  `${localizedUrl(language)}#services`,
              },
            }),
          ),
      },
    ],
  };
}
