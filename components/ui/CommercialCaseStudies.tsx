'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useLocale } from 'next-intl';

import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Code2,
  Database,
  ExternalLink,
  GraduationCap,
  Layers3,
  Lightbulb,
  Server,
  ShoppingCart,
  Target,
  TrendingUp,
} from 'lucide-react';

import type { LucideIcon } from 'lucide-react';

type Locale = 'en' | 'ko' | 'fr';

type LocalizedText = Record<Locale, string>;

type LocalizedList = Record<Locale, string[]>;

type Category =
  | 'all'
  | 'commerce'
  | 'education'
  | 'infrastructure';

interface CaseStudy {
  id: string;
  name: string;
  category: Exclude<Category, 'all'>;
  icon: LucideIcon;
  color: string;
  title: LocalizedText;
  description: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  implementation: LocalizedList;
  benefits: LocalizedList;
  technologies: string[];
  liveUrl?: string;
}

function text(
  en: string,
  ko: string,
  fr: string,
): LocalizedText {
  return { en, ko, fr };
}

function list(
  en: string[],
  ko: string[],
  fr: string[],
): LocalizedList {
  return { en, ko, fr };
}

const caseStudies: CaseStudy[] = [
  {
    id: 'agora',
    name: 'Agora',
    category: 'commerce',
    icon: ShoppingCart,
    color: '#60a5fa',

    title: text(
      'Digital Commerce Platform',
      '디지털 커머스 플랫폼',
      'Plateforme de commerce numérique',
    ),

    description: text(
      'A full-stack e-commerce application exploring digital retail, product management and backend integration.',
      '디지털 소매, 상품 관리 및 백엔드 연동을 탐구하는 풀스택 전자상거래 애플리케이션.',
      'Une application e-commerce full-stack explorant la vente numérique, la gestion des produits et les intégrations backend.',
    ),

    challenge: text(
      'Retail businesses need a centralized way to present products, manage inventory and support digital purchasing workflows without relying entirely on manual processes.',
      '소매 기업은 상품 소개, 재고 관리 및 디지털 구매 프로세스를 통합하여 수동 업무를 줄일 수 있는 시스템이 필요합니다.',
      'Les commerçants ont besoin d’un système centralisé pour présenter leurs produits, gérer les stocks et faciliter les achats numériques.',
    ),

    solution: text(
      'Agora explores a custom commerce architecture with a dedicated storefront, backend services and structured product management.',
      'Agora는 독립적인 온라인 상점, 백엔드 서비스 및 체계적인 상품 관리를 갖춘 맞춤형 전자상거래 아키텍처를 탐구합니다.',
      'Agora explore une architecture e-commerce personnalisée avec une boutique en ligne, des services backend et une gestion structurée des produits.',
    ),

    implementation: list(
      [
        'Responsive storefront architecture',
        'REST API integration',
        'Product catalog management',
        'Product image management',
        'Inventory-oriented functionality',
        'Pagination and structured data access',
      ],
      [
        '반응형 온라인 상점 아키텍처',
        'REST API 연동',
        '상품 카탈로그 관리',
        '상품 이미지 관리',
        '재고 관리 중심 기능',
        '페이지네이션 및 데이터 접근',
      ],
      [
        'Architecture responsive',
        'Intégration API REST',
        'Gestion du catalogue',
        'Gestion des images produits',
        'Fonctionnalités de gestion des stocks',
        'Pagination et accès structuré aux données',
      ],
    ),

    benefits: list(
      [
        'Centralized digital product management',
        'More organized retail operations',
        'A foundation for custom commerce workflows',
        'Potential reduction in repetitive administrative tasks',
      ],
      [
        '디지털 상품 관리 통합',
        '체계적인 소매 업무',
        '맞춤형 전자상거래 기반 구축',
        '반복적인 관리 업무 감소 가능성',
      ],
      [
        'Gestion centralisée des produits',
        'Organisation des opérations commerciales',
        'Base pour des processus e-commerce personnalisés',
        'Réduction potentielle des tâches répétitives',
      ],
    ),

    technologies: [
      'Java',
      'Spring Boot',
      'Next.js',
      'TypeScript',
      'MySQL',
      'REST API',
    ],
  },

  {
    id: 'virtual-lab',
    name: 'Virtual Lab',
    category: 'education',
    icon: GraduationCap,
    color: '#a78bfa',

    title: text(
      'Interactive Digital Learning Platform',
      '인터랙티브 디지털 학습 플랫폼',
      'Plateforme d’apprentissage interactif',
    ),

    description: text(
      'A browser-based project exploring interactive learning experiences through digital technology.',
      '디지털 기술을 활용한 인터랙티브 학습 경험을 탐구하는 브라우저 기반 프로젝트.',
      'Un projet web explorant les expériences d’apprentissage interactif grâce aux technologies numériques.',
    ),

    challenge: text(
      'Traditional learning materials can make complex concepts difficult to explore without practical and interactive experiences.',
      '기존 학습 자료만으로는 복잡한 개념을 실습하고 인터랙티브하게 탐구하기 어려울 수 있습니다.',
      'Les supports pédagogiques traditionnels peuvent rendre les concepts complexes difficiles à explorer sans expériences pratiques.',
    ),

    solution: text(
      'Virtual Lab demonstrates how browser-based applications can provide a more interactive approach to presenting educational content.',
      'Virtual Lab은 브라우저 기반 애플리케이션이 교육 콘텐츠를 보다 인터랙티브하게 제공할 수 있는 방법을 보여줍니다.',
      'Virtual Lab démontre comment une application web peut proposer une approche plus interactive des contenus pédagogiques.',
    ),

    implementation: list(
      [
        'Browser-based application',
        'Interactive user interface',
        'Reusable frontend components',
        'Digital learning experience',
        'Responsive web presentation',
        'Public online demonstration',
      ],
      [
        '브라우저 기반 애플리케이션',
        '인터랙티브 사용자 인터페이스',
        '재사용 가능한 프론트엔드 컴포넌트',
        '디지털 학습 경험',
        '반응형 웹 인터페이스',
        '온라인 공개 데모',
      ],
      [
        'Application accessible par navigateur',
        'Interface interactive',
        'Composants frontend réutilisables',
        'Expérience d’apprentissage numérique',
        'Présentation web responsive',
        'Démonstration publique en ligne',
      ],
    ),

    benefits: list(
      [
        'More engaging educational experiences',
        'Accessible browser-based learning',
        'Potential support for practical demonstrations',
        'Foundation for custom educational applications',
      ],
      [
        '흥미로운 교육 경험',
        '브라우저 기반 학습 접근성',
        '실습 및 시연 지원 가능성',
        '맞춤형 교육 애플리케이션 기반',
      ],
      [
        'Expériences pédagogiques plus engageantes',
        'Apprentissage accessible depuis un navigateur',
        'Support potentiel pour les démonstrations pratiques',
        'Base pour des applications éducatives personnalisées',
      ],
    ),

    technologies: [
      'Next.js',
      'React',
      'Web Application',
    ],

    liveUrl: 'https://virtual-lab-web.vercel.app',
  },

  {
    id: 'smartcart',
    name: 'SmartCart API',
    category: 'commerce',
    icon: Server,
    color: '#34d399',

    title: text(
      'Commerce Backend Infrastructure',
      '전자상거래 백엔드 인프라',
      'Infrastructure backend e-commerce',
    ),

    description: text(
      'A backend-focused project demonstrating an API-driven approach to commerce applications.',
      'API 중심의 전자상거래 애플리케이션 개발 방식을 보여주는 백엔드 프로젝트.',
      'Un projet backend illustrant une approche orientée API pour les applications commerciales.',
    ),

    challenge: text(
      'Commerce applications require backend services that separate business logic from frontend presentation and provide consistent access to application data.',
      '전자상거래 애플리케이션은 비즈니스 로직과 프론트엔드를 분리하고 일관된 데이터 접근을 제공하는 백엔드 서비스가 필요합니다.',
      'Les applications commerciales nécessitent des services backend séparant la logique métier de la présentation et facilitant l’accès aux données.',
    ),

    solution: text(
      'SmartCart API explores a dedicated backend architecture for commerce-oriented applications using Node.js and Express.',
      'SmartCart API는 Node.js와 Express를 활용하여 전자상거래 애플리케이션을 위한 독립적인 백엔드 아키텍처를 탐구합니다.',
      'SmartCart API explore une architecture backend dédiée aux applications commerciales avec Node.js et Express.',
    ),

    implementation: list(
      [
        'REST-oriented backend architecture',
        'Application endpoint organization',
        'Separation of frontend and backend',
        'Commerce-oriented API design',
        'Structured application logic',
      ],
      [
        'REST 기반 백엔드 아키텍처',
        '애플리케이션 엔드포인트 구성',
        '프론트엔드 및 백엔드 분리',
        '전자상거래 중심 API 설계',
        '체계적인 애플리케이션 로직',
      ],
      [
        'Architecture backend orientée REST',
        'Organisation des endpoints',
        'Séparation frontend et backend',
        'Conception API orientée commerce',
        'Logique applicative structurée',
      ],
    ),

    benefits: list(
      [
        'Reusable backend functionality',
        'Independent frontend development',
        'More maintainable application architecture',
        'Foundation for future system integrations',
      ],
      [
        '재사용 가능한 백엔드 기능',
        '독립적인 프론트엔드 개발',
        '유지보수 가능한 아키텍처',
        '향후 시스템 연동 기반',
      ],
      [
        'Fonctionnalités backend réutilisables',
        'Développement frontend indépendant',
        'Architecture plus maintenable',
        'Base pour de futures intégrations',
      ],
    ),

    technologies: [
      'Node.js',
      'Express',
      'REST API',
      'Backend Architecture',
    ],
  },

  {
    id: 'gossip-cache',
    name: 'Go Gossip Cache',
    category: 'infrastructure',
    icon: Database,
    color: '#fbbf24',

    title: text(
      'Distributed Caching System',
      '분산 캐싱 시스템',
      'Système de cache distribué',
    ),

    description: text(
      'An engineering project exploring distributed caching and communication between software nodes.',
      '분산 캐싱 및 소프트웨어 노드 간 통신을 탐구하는 엔지니어링 프로젝트.',
      'Un projet d’ingénierie explorant le cache distribué et la communication entre nœuds logiciels.',
    ),

    challenge: text(
      'Distributed applications need strategies for sharing information across multiple nodes while managing communication overhead and data consistency.',
      '분산 애플리케이션은 통신 비용과 데이터 일관성을 고려하면서 여러 노드 간 정보를 공유할 수 있는 전략이 필요합니다.',
      'Les applications distribuées nécessitent des stratégies de partage d’informations entre plusieurs nœuds, tout en maîtrisant la communication et la cohérence.',
    ),

    solution: text(
      'This project explores distributed cache coordination through gossip-based communication implemented in Go.',
      '이 프로젝트는 Go로 구현된 가십 기반 통신을 통해 분산 캐시의 데이터 조정을 탐구합니다.',
      'Ce projet explore la coordination d’un cache distribué grâce à une communication de type gossip implémentée en Go.',
    ),

    implementation: list(
      [
        'Distributed systems concepts',
        'Gossip-based communication',
        'Cache coordination',
        'Inter-node information exchange',
        'Go-based backend engineering',
      ],
      [
        '분산 시스템 개념',
        '가십 기반 통신',
        '캐시 데이터 조정',
        '노드 간 정보 교환',
        'Go 기반 백엔드 엔지니어링',
      ],
      [
        'Concepts de systèmes distribués',
        'Communication de type gossip',
        'Coordination du cache',
        'Échange d’informations entre nœuds',
        'Ingénierie backend avec Go',
      ],
    ),

    benefits: list(
      [
        'Exploration of distributed architecture',
        'Foundation for decentralized communication',
        'Understanding of cache coordination challenges',
        'Potential application to distributed backend services',
      ],
      [
        '분산 아키텍처 탐구',
        '분산형 통신 기반',
        '캐시 조정 문제에 대한 이해',
        '분산 백엔드 서비스 적용 가능성',
      ],
      [
        'Exploration des architectures distribuées',
        'Base pour la communication décentralisée',
        'Compréhension des défis de coordination du cache',
        'Application potentielle aux services backend distribués',
      ],
    ),

    technologies: [
      'Go',
      'Distributed Systems',
      'Gossip Protocol',
      'Caching',
      'Networking',
    ],
  },
];

const content = {
  en: {
    label: 'Project Case Studies',

    title: 'From engineering to business value.',

    description:
      'Discover how software engineering concepts can be applied to practical business challenges through selected portfolio projects.',

    categories: {
      all: 'All Projects',
      commerce: 'Commerce',
      education: 'Education',
      infrastructure: 'Infrastructure',
    },

    portfolioProject: 'Portfolio Project',

    challenge: 'Business challenge',

    solution: 'Software solution',

    implementation: 'Technical implementation',

    benefits: 'Potential business value',

    technologies: 'Technologies',

    explore: 'Read Case Study',

    close: 'Close Case Study',

    live: 'Live Demonstration',

    projects: 'Explore All Projects',

    discuss: 'Discuss a Similar Project',

    estimate: 'Simulate Project Cost',

    note:
      'These case studies describe portfolio projects and engineering implementations. Potential benefits are illustrative and do not represent measured client results.',

    ctaTitle: 'Have a similar project in mind?',

    ctaDescription:
      'Every business has different requirements. Let’s discuss how these engineering approaches could be adapted to your own application.',

    ctaAction: 'Discuss Your Project',
  },

  ko: {
    label: '프로젝트 사례 연구',

    title: '엔지니어링에서 비즈니스 가치로.',

    description:
      '주요 포트폴리오 프로젝트를 통해 소프트웨어 엔지니어링이 실제 비즈니스 문제에 어떻게 적용될 수 있는지 살펴보세요.',

    categories: {
      all: '모든 프로젝트',
      commerce: '전자상거래',
      education: '교육',
      infrastructure: '인프라',
    },

    portfolioProject: '포트폴리오 프로젝트',

    challenge: '비즈니스 과제',

    solution: '소프트웨어 솔루션',

    implementation: '기술 구현',

    benefits: '기대할 수 있는 비즈니스 가치',

    technologies: '사용 기술',

    explore: '사례 연구 보기',

    close: '사례 연구 닫기',

    live: '라이브 데모',

    projects: '모든 프로젝트 보기',

    discuss: '유사 프로젝트 문의',

    estimate: '프로젝트 비용 시뮬레이션',

    note:
      '이 사례 연구는 포트폴리오 프로젝트와 엔지니어링 구현을 소개합니다. 기대 효과는 참고용이며 실제 고객 성과를 의미하지 않습니다.',

    ctaTitle: '비슷한 프로젝트를 계획하고 계신가요?',

    ctaDescription:
      '모든 비즈니스의 요구사항은 다릅니다. 이러한 엔지니어링 접근 방식을 귀사의 애플리케이션에 적용하는 방법을 논의해 보세요.',

    ctaAction: '프로젝트 문의',
  },

  fr: {
    label: 'Études de cas',

    title: 'De l’ingénierie à la valeur métier.',

    description:
      'Découvrez comment les concepts du génie logiciel peuvent répondre à des problématiques concrètes à travers une sélection de projets de portfolio.',

    categories: {
      all: 'Tous les projets',
      commerce: 'Commerce',
      education: 'Éducation',
      infrastructure: 'Infrastructure',
    },

    portfolioProject: 'Projet de portfolio',

    challenge: 'Problématique métier',

    solution: 'Solution logicielle',

    implementation: 'Implémentation technique',

    benefits: 'Valeur métier potentielle',

    technologies: 'Technologies',

    explore: 'Lire l’étude de cas',

    close: 'Fermer l’étude de cas',

    live: 'Démonstration en ligne',

    projects: 'Découvrir tous les projets',

    discuss: 'Discuter d’un projet similaire',

    estimate: 'Simuler le coût du projet',

    note:
      'Ces études présentent des projets de portfolio et des réalisations techniques. Les bénéfices potentiels sont indicatifs et ne représentent pas des résultats clients mesurés.',

    ctaTitle: 'Vous avez un projet similaire en tête ?',

    ctaDescription:
      'Chaque entreprise possède des besoins différents. Discutons de la manière dont ces approches techniques pourraient être adaptées à votre application.',

    ctaAction: 'Discuter de votre projet',
  },
} as const;

const categories: Category[] = [
  'all',
  'commerce',
  'education',
  'infrastructure',
];

export default function CommercialCaseStudies() {
  const currentLocale = useLocale();

  const locale: Locale =
    currentLocale === 'ko' ||
    currentLocale === 'fr'
      ? currentLocale
      : 'en';

  const copy = content[locale];

  const [category, setCategory] =
    useState<Category>('all');

  const [expandedId, setExpandedId] =
    useState<string | null>(null);

  const visibleStudies = caseStudies.filter(
    (study) =>
      category === 'all' ||
      study.category === category,
  );

  function changeCategory(next: Category) {
    setCategory(next);
    setExpandedId(null);
  }

  function toggleStudy(id: string) {
    setExpandedId((previous) =>
      previous === id ? null : id,
    );
  }

  return (
    <section
      id="case-studies"
      className="
        section-spacing section-divider
        scroll-mt-24
        bg-background-secondary/30
      "
    >
      <style>{`
        .commercial-case-card {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          animation:
            commercial-case-enter
            400ms ease-out both;

          transition:
            border-color 300ms ease,
            box-shadow 300ms ease,
            transform 300ms ease;
        }

        .commercial-case-card::before {
          content: '';
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;

          background: radial-gradient(
            ellipse at 100% 0%,
            color-mix(
              in srgb,
              var(--case-color) 9%,
              transparent
            ),
            transparent 55%
          );
        }

        .commercial-case-card::after {
          content: '';
          position: absolute;
          inset: 0 0 auto;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            var(--case-color),
            transparent
          );

          background-size: 200% 100%;

          animation:
            commercial-case-flow
            7s linear infinite;

          opacity: 0.7;
          pointer-events: none;
        }

        .commercial-case-card:hover {
          border-color: color-mix(
            in srgb,
            var(--case-color) 40%,
            var(--border)
          );

          box-shadow:
            0 15px 40px color-mix(
              in srgb,
              var(--case-color) 7%,
              transparent
            );
        }

        .commercial-case-icon {
          transition:
            transform 300ms ease;
        }

        .commercial-case-card:hover
        .commercial-case-icon {
          transform: scale(1.07);
        }

        .commercial-case-details {
          animation:
            commercial-case-enter
            350ms ease-out both;
        }

        .commercial-case-tech {
          transition:
            border-color 250ms ease,
            transform 250ms ease;
        }

        .commercial-case-tech:hover {
          transform: translateY(-2px);
          border-color: var(--case-color);
        }

        @keyframes commercial-case-flow {
          from {
            background-position: 200% 0;
          }

          to {
            background-position: 0% 0;
          }
        }

        @keyframes commercial-case-enter {
          from {
            opacity: 0;
            transform: translateY(10px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .commercial-case-card,
          .commercial-case-card::after,
          .commercial-case-details {
            animation: none;
          }

          .commercial-case-card,
          .commercial-case-icon,
          .commercial-case-tech {
            transition: none;
          }

          .commercial-case-card:hover
          .commercial-case-icon,
          .commercial-case-tech:hover {
            transform: none;
          }
        }
      `}</style>

      <div className="site-container">

        {/* Section introduction */}

        <header className="mb-10">
          <div
            className="
              inline-flex items-center gap-2
              rounded-full border border-primary/20
              bg-primary/5 px-4 py-2
              text-xs font-medium text-primary-light
            "
          >
            <BookOpen size={15} />

            {copy.label}
          </div>

          <h2
            className="
              mt-6 max-w-4xl text-3xl
              font-bold tracking-[-0.035em]
              text-foreground sm:text-4xl
              lg:text-5xl
            "
          >
            {copy.title}
          </h2>

          <p
            className="
              mt-5 max-w-3xl text-sm
              leading-8 text-text-secondary
              sm:text-base
            "
          >
            {copy.description}
          </p>
        </header>

        {/* Category filters */}

        <div
          role="group"
          aria-label={copy.label}
          className="mb-8 flex flex-wrap gap-2"
        >
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => changeCategory(item)}
              className={`
                rounded-lg border px-4 py-2.5
                text-xs font-medium
                transition-colors

                ${
                  category === item
                    ? 'border-primary/40 bg-primary/10 text-primary-light'
                    : 'border-border bg-surface text-text-secondary hover:border-primary/30'
                }
              `}
            >
              {copy.categories[item]}
            </button>
          ))}
        </div>

        {/* Case study collection */}

        <div className="grid items-start gap-6 lg:grid-cols-2">
          {visibleStudies.map((study) => {
            const Icon = study.icon;

            const expanded =
              expandedId === study.id;

            return (
              <article
                key={study.id}
                style={
                  {
                    '--case-color': study.color,
                  } as React.CSSProperties
                }
                className="
                  commercial-case-card
                  min-w-0 rounded-2xl
                  border border-border
                  bg-surface p-6 sm:p-8
                "
              >
                {/* Project identity */}

                <div className="flex items-center justify-between gap-4">
                  <div
                    style={{
                      color: `color-mix(
                        in srgb,
                        ${study.color} 75%,
                        var(--foreground)
                      )`,

                      backgroundColor:
                        `${study.color}12`,

                      borderColor:
                        `${study.color}30`,
                    }}
                    className="
                      commercial-case-icon
                      flex h-14 w-14 shrink-0
                      items-center justify-center
                      rounded-2xl border
                    "
                  >
                    <Icon size={28} strokeWidth={1.6} />
                  </div>

                  <span
                    className="
                      rounded-full border border-border
                      bg-background-secondary/40
                      px-3 py-1.5
                      text-[10px] text-text-muted
                    "
                  >
                    {copy.portfolioProject}
                  </span>
                </div>

                <div className="mt-6">
                  <p className="font-mono text-xs text-text-muted">
                    {study.name}
                  </p>

                  <h3
                    className="
                      mt-2 text-2xl font-semibold
                      tracking-tight text-foreground
                    "
                  >
                    {study.title[locale]}
                  </h3>

                  <p
                    className="
                      mt-4 text-sm leading-7
                      text-text-secondary
                    "
                  >
                    {study.description[locale]}
                  </p>
                </div>

                {/* Business challenge */}

                <div className="mt-7 border-t border-border pt-6">
                  <div className="flex items-center gap-2">
                    <Target
                      size={17}
                      className="text-primary-light"
                    />

                    <h4
                      className="
                        text-xs font-semibold
                        text-foreground
                      "
                    >
                      {copy.challenge}
                    </h4>
                  </div>

                  <p
                    className="
                      mt-3 text-xs leading-7
                      text-text-secondary
                    "
                  >
                    {study.challenge[locale]}
                  </p>
                </div>

                {/* Proposed software solution */}

                <div className="mt-6">
                  <div className="flex items-center gap-2">
                    <Lightbulb
                      size={17}
                      className="text-primary-light"
                    />

                    <h4 className="text-xs font-semibold text-foreground">
                      {copy.solution}
                    </h4>
                  </div>

                  <p
                    className="
                      mt-3 text-xs leading-7
                      text-text-secondary
                    "
                  >
                    {study.solution[locale]}
                  </p>
                </div>

                {/* Technology stack */}

                <div className="mt-6">
                  <p
                    className="
                      mb-3 text-[10px]
                      font-semibold uppercase
                      tracking-wider text-text-muted
                    "
                  >
                    {copy.technologies}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {study.technologies.map(
                      (technology) => (
                        <span
                          key={technology}
                          className="
                            commercial-case-tech
                            rounded-md border
                            border-border
                            bg-background-secondary/40
                            px-3 py-1.5 font-mono
                            text-[10px]
                            text-text-secondary
                          "
                        >
                          {technology}
                        </span>
                      ),
                    )}
                  </div>
                </div>

                {/* Expanded case study */}

                <div
                  id={`commercial-case-${study.id}`}
                  hidden={!expanded}
                >
                  {expanded && (
                    <div
                      className="
                        commercial-case-details
                        mt-7 space-y-6
                        border-t border-border pt-6
                      "
                    >
                      {/* Technical implementation */}

                      <div>
                        <div className="flex items-center gap-2">
                          <Code2
                            size={18}
                            className="text-primary-light"
                          />

                          <h4 className="text-sm font-semibold text-foreground">
                            {copy.implementation}
                          </h4>
                        </div>

                        <ul className="mt-5 space-y-3">
                          {study.implementation[locale].map(
                            (item) => (
                              <li
                                key={item}
                                className="
                                  flex items-start gap-3
                                  text-xs leading-6
                                  text-text-secondary
                                "
                              >
                                <CheckCircle2
                                  size={16}
                                  className="
                                    mt-1 shrink-0
                                    text-success
                                  "
                                />

                                {item}
                              </li>
                            ),
                          )}
                        </ul>
                      </div>

                      {/* Business value */}

                      <div
                        className="
                          rounded-xl
                          border border-success/15
                          bg-success/5 p-5
                        "
                      >
                        <div className="flex items-center gap-2">
                          <TrendingUp
                            size={19}
                            className="text-success"
                          />

                          <h4 className="text-sm font-semibold text-foreground">
                            {copy.benefits}
                          </h4>
                        </div>

                        <ul className="mt-5 space-y-3">
                          {study.benefits[locale].map(
                            (benefit) => (
                              <li
                                key={benefit}
                                className="
                                  flex items-start gap-2
                                  text-xs leading-6
                                  text-text-secondary
                                "
                              >
                                <ArrowRight
                                  size={14}
                                  className="
                                    mt-1 shrink-0
                                    text-success
                                  "
                                />

                                {benefit}
                              </li>
                            ),
                          )}
                        </ul>
                      </div>

                      {/* Commercial actions */}

                      <div className="flex flex-wrap gap-3">
                        <Link
                          href={`/${locale}/contact`}
                          className="btn-primary"
                        >
                          {copy.discuss}

                          <ArrowUpRight size={15} />
                        </Link>

                        <Link
                          href={`/${locale}/estimator`}
                          className="btn-secondary"
                        >
                          <Calculator size={15} />

                          {copy.estimate}
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                {/* Case study actions */}

                <div
                  className="
                    mt-7 flex flex-wrap
                    items-center justify-between
                    gap-4 border-t border-border pt-5
                  "
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={
                      `commercial-case-${study.id}`
                    }
                    onClick={() => toggleStudy(study.id)}
                    className="
                      group inline-flex items-center
                      gap-2 text-sm font-semibold
                      text-primary-light
                      transition-colors
                      hover:text-foreground
                    "
                  >
                    {expanded
                      ? copy.close
                      : copy.explore}

                    <ChevronDown
                      size={17}
                      className={`
                        transition-transform duration-300
                        motion-reduce:transition-none

                        ${expanded ? 'rotate-180' : ''}
                      `}
                    />
                  </button>

                  {study.liveUrl && (
                    <a
                      href={study.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        inline-flex items-center
                        gap-2 text-xs font-medium
                        text-success
                        transition-colors
                        hover:text-foreground
                      "
                    >
                      <span
                        className="
                          h-1.5 w-1.5 rounded-full
                          bg-success animate-pulse
                          motion-reduce:animate-none
                        "
                      />

                      {copy.live}

                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Case study transparency notice */}

        <p
          className="
            mt-6 max-w-3xl text-xs
            leading-6 text-text-muted
          "
        >
          {copy.note}
        </p>

        {/* Additional portfolio access */}

        <div className="mt-7">
          <Link
            href={`/${locale}#projects`}
            className="
              inline-flex items-center gap-2
              text-sm font-semibold
              text-primary-light
              hover:text-foreground
            "
          >
            <Layers3 size={16} />

            {copy.projects}

            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Commercial call to action */}

        <div
          className="
            relative isolate mt-12
            overflow-hidden rounded-3xl
            border border-border bg-surface
            p-7 sm:p-10
          "
        >
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -right-24 -top-24 -z-10
              h-80 w-80 rounded-full
              bg-primary/10 blur-[100px]
            "
          />

          <div
            className="
              flex flex-col items-start
              justify-between gap-7
              lg:flex-row lg:items-center
            "
          >
            <div className="max-w-2xl">
              <div
                className="
                  flex h-12 w-12 items-center
                  justify-center rounded-xl
                  border border-primary/20
                  bg-primary/10
                  text-primary-light
                "
              >
                <BriefcaseBusiness size={25} />
              </div>

              <h3
                className="
                  mt-5 text-2xl font-semibold
                  tracking-tight text-foreground
                  sm:text-3xl
                "
              >
                {copy.ctaTitle}
              </h3>

              <p
                className="
                  mt-4 text-sm leading-7
                  text-text-secondary
                "
              >
                {copy.ctaDescription}
              </p>
            </div>

            <Link
              href={`/${locale}/contact`}
              className="btn-primary shrink-0"
            >
              {copy.ctaAction}

              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
