import {
  SITE_URL,
  SITE_NAME,
  getPageURL,
} from '@/lib/seo';

import type {
  SEOLocale,
} from '@/lib/seo';

interface StructuredDataProps {
  locale: SEOLocale;
}

const content = {
  en: {
    jobTitle:
      'Backend & Full-Stack Software Developer',

    description:
      'Independent software developer specializing in backend systems, web applications, APIs and custom business software.',

    services: [
      'Custom Software Development',
      'Backend Development',
      'Full-Stack Development',
      'REST API Development',
      'E-commerce Development',
      'SaaS Development',
      'ERP and CRM Development',
      'Database Design',
      'Software Maintenance',
      'Business Automation',
    ],
  },

  ko: {
    jobTitle:
      '백엔드 및 풀스택 소프트웨어 개발자',

    description:
      '백엔드 시스템, 웹 애플리케이션, API 및 맞춤형 비즈니스 소프트웨어 개발을 전문으로 합니다.',

    services: [
      '맞춤형 소프트웨어 개발',
      '백엔드 개발',
      '풀스택 개발',
      'REST API 개발',
      '전자상거래 개발',
      'SaaS 개발',
      'ERP 및 CRM 개발',
      '데이터베이스 설계',
      '소프트웨어 유지보수',
      '비즈니스 자동화',
    ],
  },

  fr: {
    jobTitle:
      'Développeur logiciel backend et full-stack',

    description:
      'Développeur logiciel indépendant spécialisé dans les systèmes backend, les applications web, les API et les logiciels métier sur mesure.',

    services: [
      'Développement logiciel sur mesure',
      'Développement backend',
      'Développement full-stack',
      'Développement API REST',
      'Développement e-commerce',
      'Développement SaaS',
      'Développement ERP et CRM',
      'Conception de bases de données',
      'Maintenance logicielle',
      'Automatisation des processus',
    ],
  },
} as const;

const technologies = [
  'JavaScript',
  'TypeScript',
  'Node.js',
  'Express.js',
  'Go',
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
  'Backend Architecture',
  'Software Engineering',
];

export default function StructuredData({
  locale,
}: StructuredDataProps) {
  const copy = content[locale];

  const personId =
    `${SITE_URL}/#person`;

  const websiteId =
    `${SITE_URL}/#website`;

  const pageId =
    `${getPageURL(locale)}#webpage`;

  const structuredData = {
    '@context': 'https://schema.org',

    '@graph': [
      {
        '@type': 'Person',

        '@id': personId,

        name: SITE_NAME,

        url: SITE_URL,

        image:
          `${SITE_URL}/photo/photo_final.jpeg`,

        jobTitle: copy.jobTitle,

        description: copy.description,

        address: {
          '@type': 'PostalAddress',

          addressCountry: 'KR',
        },

        knowsLanguage: [
          {
            '@type': 'Language',
            name: 'English',
            alternateName: 'en',
          },

          {
            '@type': 'Language',
            name: 'French',
            alternateName: 'fr',
          },

          {
            '@type': 'Language',
            name: 'Korean',
            alternateName: 'ko',
          },
        ],

        knowsAbout: technologies,

        hasOfferCatalog: {
          '@type': 'OfferCatalog',

          name: copy.jobTitle,

          itemListElement:
            copy.services.map(
              (service) => ({
                '@type': 'Offer',

                itemOffered: {
                  '@type': 'Service',

                  name: service,

                  provider: {
                    '@id': personId,
                  },

                  areaServed: 'Worldwide',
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

        publisher: {
          '@id': personId,
        },

        inLanguage: [
          'en',
          'fr',
          'ko',
        ],
      },

      {
        '@type': 'ProfilePage',

        '@id': pageId,

        name: `${SITE_NAME} | ${copy.jobTitle}`,

        url: getPageURL(locale),

        description: copy.description,

        inLanguage: locale,

        isPartOf: {
          '@id': websiteId,
        },

        mainEntity: {
          '@id': personId,
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(
          structuredData,
        ).replace(/</g, '\\u003c'),
      }}
    />
  );
}
