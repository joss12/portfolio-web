'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useLocale } from 'next-intl';

import {
  ArrowUpRight,
  Bug,
  Calculator,
  Check,
  Clock,
  Cloud,
  Code2,
  Database,
  Gauge,
  Globe2,
  Info,
  LayoutDashboard,
  LockKeyhole,
  Network,
  Package,
  Plus,
  RotateCcw,
  Server,
  ShieldCheck,
  Trash2,
  Wallet,
  Wrench,
} from 'lucide-react';

import {
  CURRENCIES,
  CURRENCY_SETTINGS,
  DEFAULT_CURRENCIES,
} from '@/lib/estimator/config';

import { formatCurrency } from '@/lib/estimator/calculate';

import {
  saveJourney,
  MAX_INQUIRY_LENGTH,
} from '@/lib/commercial/journey';

import type {
  Currency,
  SupportedLocale,
} from '@/lib/estimator/config';

type LocalizedText = Record<SupportedLocale, string>;

type Category =
  | 'all'
  | 'development'
  | 'infrastructure'
  | 'maintenance';

interface ServicePackage {
  id: string;
  category: Exclude<Category, 'all'>;
  icon: typeof Bug;
  color: string;
  title: LocalizedText;
  description: LocalizedText;
  minimumHours: number;
  maximumHours: number;
  hourlyRate: number;
}

function text(
  en: string,
  ko: string,
  fr: string,
): LocalizedText {
  return { en, ko, fr };
}

const packages: ServicePackage[] = [
  {
    id: 'bug-fixing',
    category: 'maintenance',
    icon: Bug,
    color: '#fb7185',

    title: text(
      'Bug Fixing & Debugging',
      '버그 수정 및 디버깅',
      'Correction de bugs',
    ),

    description: text(
      'Investigate and resolve specific software errors, unexpected behavior and application issues.',
      '소프트웨어 오류 및 애플리케이션 문제를 분석하고 해결합니다.',
      'Analyser et résoudre les erreurs et comportements inattendus de vos applications.',
    ),

    minimumHours: 2,
    maximumHours: 8,
    hourlyRate: 28_000,
  },

  {
    id: 'api-integration',
    category: 'development',
    icon: Network,
    color: '#60a5fa',

    title: text(
      'API Integration',
      'API 연동',
      'Intégration API',
    ),

    description: text(
      'Connect your application to external services, payment providers and third-party APIs.',
      '외부 서비스, 결제 서비스 및 API를 애플리케이션에 연동합니다.',
      'Connecter votre application aux services externes, paiements et API tierces.',
    ),

    minimumHours: 4,
    maximumHours: 12,
    hourlyRate: 30_000,
  },

  {
    id: 'database-design',
    category: 'infrastructure',
    icon: Database,
    color: '#a78bfa',

    title: text(
      'Database Design',
      '데이터베이스 설계',
      'Conception de bases de données',
    ),

    description: text(
      'Design relational database schemas, relationships, indexes and data models.',
      '관계형 데이터베이스 스키마, 인덱스 및 데이터 모델을 설계합니다.',
      'Concevoir des schémas relationnels, index et modèles de données.',
    ),

    minimumHours: 6,
    maximumHours: 16,
    hourlyRate: 30_000,
  },

  {
    id: 'backend-optimization',
    category: 'maintenance',
    icon: Gauge,
    color: '#fbbf24',

    title: text(
      'Backend Optimization',
      '백엔드 최적화',
      'Optimisation backend',
    ),

    description: text(
      'Analyze backend performance and improve inefficient queries, caching and application logic.',
      '백엔드 성능을 분석하고 쿼리, 캐싱 및 애플리케이션 로직을 개선합니다.',
      'Analyser les performances et améliorer les requêtes, le cache et la logique backend.',
    ),

    minimumHours: 6,
    maximumHours: 20,
    hourlyRate: 33_000,
  },

  {
    id: 'authentication',
    category: 'development',
    icon: LockKeyhole,
    color: '#34d399',

    title: text(
      'Authentication System',
      '사용자 인증 시스템',
      'Système d’authentification',
    ),

    description: text(
      'Implement registration, login, access control and password recovery workflows.',
      '회원가입, 로그인, 접근 제어 및 비밀번호 복구 기능을 구현합니다.',
      'Implémenter l’inscription, la connexion, les accès et la récupération des mots de passe.',
    ),

    minimumHours: 12,
    maximumHours: 24,
    hourlyRate: 32_000,
  },

  {
    id: 'rest-api',
    category: 'development',
    icon: Server,
    color: '#22d3ee',

    title: text(
      'Custom REST API',
      '맞춤형 REST API',
      'API REST sur mesure',
    ),

    description: text(
      'Develop structured backend endpoints with validation, database integration and documentation.',
      '데이터 검증, 데이터베이스 연동 및 문서화를 포함한 백엔드 API를 개발합니다.',
      'Développer des endpoints backend avec validation, base de données et documentation.',
    ),

    minimumHours: 16,
    maximumHours: 40,
    hourlyRate: 32_000,
  },

  {
    id: 'business-website',
    category: 'development',
    icon: Globe2,
    color: '#818cf8',

    title: text(
      'Business Website',
      '기업 웹사이트',
      'Site web professionnel',
    ),

    description: text(
      'Build a responsive business website with professional presentation and essential pages.',
      '전문적인 디자인과 주요 페이지를 갖춘 반응형 기업 웹사이트를 개발합니다.',
      'Créer un site responsive présentant votre entreprise et ses services.',
    ),

    minimumHours: 16,
    maximumHours: 40,
    hourlyRate: 28_000,
  },

  {
    id: 'admin-dashboard',
    category: 'development',
    icon: LayoutDashboard,
    color: '#f472b6',

    title: text(
      'Admin Dashboard',
      '관리자 대시보드',
      'Tableau de bord administratif',
    ),

    description: text(
      'Create administration interfaces for managing business data and application operations.',
      '비즈니스 데이터 및 애플리케이션 운영을 위한 관리 인터페이스를 개발합니다.',
      'Créer des interfaces administratives pour gérer les données et opérations.',
    ),

    minimumHours: 20,
    maximumHours: 48,
    hourlyRate: 30_000,
  },

  {
    id: 'realtime',
    category: 'development',
    icon: Code2,
    color: '#2dd4bf',

    title: text(
      'Real-time Communication',
      '실시간 통신',
      'Communication temps réel',
    ),

    description: text(
      'Implement live notifications, WebSocket communication and real-time application updates.',
      '실시간 알림, 웹소켓 통신 및 애플리케이션 업데이트를 구현합니다.',
      'Implémenter les notifications instantanées, WebSocket et mises à jour en direct.',
    ),

    minimumHours: 8,
    maximumHours: 24,
    hourlyRate: 32_000,
  },

  {
    id: 'deployment',
    category: 'infrastructure',
    icon: Cloud,
    color: '#38bdf8',

    title: text(
      'Application Deployment',
      '애플리케이션 배포',
      'Déploiement d’application',
    ),

    description: text(
      'Configure application deployment, environment variables and basic cloud infrastructure.',
      '애플리케이션 배포, 환경 변수 및 기본 클라우드 인프라를 구성합니다.',
      'Configurer le déploiement, les variables d’environnement et l’infrastructure cloud.',
    ),

    minimumHours: 4,
    maximumHours: 12,
    hourlyRate: 30_000,
  },

  {
    id: 'maintenance',
    category: 'maintenance',
    icon: Wrench,
    color: '#fb923c',

    title: text(
      'Software Maintenance',
      '소프트웨어 유지보수',
      'Maintenance logicielle',
    ),

    description: text(
      'Improve existing applications through scoped updates, fixes and code improvements.',
      '기존 애플리케이션의 업데이트, 오류 수정 및 코드 개선을 수행합니다.',
      'Améliorer les applications existantes par des mises à jour et corrections ciblées.',
    ),

    minimumHours: 4,
    maximumHours: 16,
    hourlyRate: 28_000,
  },

  {
    id: 'testing',
    category: 'maintenance',
    icon: ShieldCheck,
    color: '#4ade80',

    title: text(
      'Automated Testing',
      '자동화 테스트',
      'Tests automatisés',
    ),

    description: text(
      'Develop unit and integration tests for selected application functionality.',
      '주요 애플리케이션 기능에 대한 단위 및 통합 테스트를 개발합니다.',
      'Développer des tests unitaires et d’intégration pour les fonctionnalités sélectionnées.',
    ),

    minimumHours: 8,
    maximumHours: 24,
    hourlyRate: 30_000,
  },
];

const content = {
  en: {
    label: 'Flexible Development Services',

    title: 'Small tasks. Meaningful results.',

    description:
      'Explore individual development services and combine them according to your requirements, without committing to an entire software project.',

    categories: {
      all: 'All Services',
      development: 'Development',
      infrastructure: 'Infrastructure',
      maintenance: 'Maintenance',
    },

    simulation: 'Service package simulator',

    notice:
      'This is an interactive simulation. Prices and working hours are illustrative and do not represent an official quotation, contract or guaranteed delivery schedule.',

    currencyNotice:
      'Currency conversions use fixed illustrative exchange rates.',

    start: 'Start Simulation',

    add: 'Add Service',

    added: 'Selected',

    remove: 'Remove Service',

    hours: 'hours',

    indicative: 'Indicative service cost',

    selection: 'Your service selection',

    empty:
      'Select one or more services to simulate your combined budget.',

    budget: 'Estimated budget',

    effort: 'Estimated working hours',

    services: 'Selected services',

    currency: 'Display currency',

    reset: 'Reset Simulation',

    discuss: 'Discuss Your Requirements',

    footer:
      'No registration, payment or commitment required.',

    disclaimer:
      'Estimates exclude taxes, hosting, third-party fees and additional work outside the selected scope. Actual requirements must be reviewed separately.',
  },

  ko: {
    label: '유연한 개발 서비스',

    title: '작은 작업, 의미 있는 결과.',

    description:
      '전체 프로젝트를 계약하지 않고 필요한 개발 서비스를 선택하고 조합하여 예상 비용을 확인하세요.',

    categories: {
      all: '모든 서비스',
      development: '개발',
      infrastructure: '인프라',
      maintenance: '유지보수',
    },

    simulation: '서비스 패키지 시뮬레이터',

    notice:
      '이 도구는 인터랙티브 시뮬레이션입니다. 가격과 작업 시간은 참고용이며 공식 견적, 계약 또는 납품 일정 보장을 의미하지 않습니다.',

    currencyNotice:
      '시뮬레이션용 고정 환율을 사용합니다.',

    start: '시뮬레이션 시작',

    add: '서비스 추가',

    added: '선택 완료',

    remove: '서비스 제거',

    hours: '시간',

    indicative: '예상 서비스 비용',

    selection: '선택한 서비스',

    empty:
      '하나 이상의 서비스를 선택하여 전체 예상 비용을 확인하세요.',

    budget: '예상 비용',

    effort: '예상 작업 시간',

    services: '선택한 서비스 수',

    currency: '표시 통화',

    reset: '시뮬레이션 초기화',

    discuss: '개발 요구사항 문의',

    footer:
      '회원가입, 결제 및 계약 의무가 없습니다.',

    disclaimer:
      '세금, 호스팅, 외부 서비스 비용 및 선택 범위 외 작업은 포함되지 않습니다. 실제 요구사항은 별도로 검토해야 합니다.',
  },

  fr: {
    label: 'Services de développement flexibles',

    title:
      'Des interventions ciblées. Des résultats concrets.',

    description:
      'Explorez des services individuels et combinez-les selon vos besoins, sans vous engager dans un projet logiciel complet.',

    categories: {
      all: 'Tous les services',
      development: 'Développement',
      infrastructure: 'Infrastructure',
      maintenance: 'Maintenance',
    },

    simulation: 'Simulateur de services',

    notice:
      'Cet outil est une simulation interactive. Les prix et heures sont indicatifs et ne constituent ni un devis officiel, ni un contrat, ni une garantie de livraison.',

    currencyNotice:
      'Les conversions utilisent des taux de change indicatifs fixes.',

    start: 'Démarrer la simulation',

    add: 'Ajouter le service',

    added: 'Sélectionné',

    remove: 'Retirer le service',

    hours: 'heures',

    indicative: 'Coût indicatif du service',

    selection: 'Votre sélection de services',

    empty:
      'Sélectionnez un ou plusieurs services pour simuler votre budget global.',

    budget: 'Budget estimé',

    effort: 'Temps de travail estimé',

    services: 'Services sélectionnés',

    currency: 'Devise d’affichage',

    reset: 'Réinitialiser la simulation',

    discuss: 'Discuter de vos besoins',

    footer:
      'Aucune inscription, aucun paiement, aucun engagement.',

    disclaimer:
      'Les estimations excluent les taxes, l’hébergement, les services tiers et les travaux supplémentaires. Les besoins réels doivent être étudiés séparément.',
  },
} as const;

const journeyContent = {
  en: {
    title: 'Development service inquiry',

    action: 'Prepare Service Inquiry',

    description:
      'Transfer your selected services and simulated budget to the Consultation Center to prepare a professional inquiry.',

    greeting: 'Hello Eddy,',

    introduction:
      'I would like to discuss the following software development services.',

    requirements: 'Additional requirements:',

    error:
      'Unable to transfer your services. Please try again or use the contact page directly.',

    tooLong:
      'Your selection is too long to transfer. Please use the contact page directly.',

    notice:
      'The following amounts are simulated estimates, not official quotations.',

    privacy:
      'Your selection is transferred locally within this browser session. Nothing is submitted automatically.',

    consultation:
      'Your selection is ready to import in the Consultation Center.',

    continue: 'Go to Consultation Center',
  },

  ko: {
    title: '개발 서비스 문의',

    action: '서비스 문의 준비',

    description:
      '선택한 서비스와 예상 비용을 상담 센터로 전달하여 전문적인 문의 메시지를 준비하세요.',

    greeting: '안녕하세요.',

    introduction:
      '다음 소프트웨어 개발 서비스에 대해 문의드립니다.',

    requirements: '추가 요구사항:',

    error:
      '서비스 정보를 전달하지 못했습니다. 다시 시도하거나 문의 페이지를 직접 이용해 주세요.',

    tooLong:
      '선택한 정보가 너무 깁니다. 문의 페이지를 직접 이용해 주세요.',

    notice:
      '다음 금액은 참고용 시뮬레이션이며 공식 견적이 아닙니다.',

    privacy:
      '선택한 정보는 현재 브라우저 세션 내에서만 전달되며 자동으로 제출되지 않습니다.',

    consultation:
      '상담 센터에서 선택한 정보를 가져올 수 있습니다.',

    continue: '상담 센터로 이동',
  },

  fr: {
    title: 'Demande de services de développement',

    action: 'Préparer une demande',

    description:
      'Transférez votre sélection de services et votre budget simulé vers le centre de consultation afin de préparer une demande professionnelle.',

    greeting: 'Bonjour Eddy,',

    introduction:
      'Je souhaiterais discuter des services de développement logiciel suivants.',

    requirements: 'Besoins supplémentaires :',

    error:
      'Impossible de transférer vos services. Réessayez ou utilisez directement la page de contact.',

    tooLong:
      'Votre sélection est trop longue pour être transférée. Veuillez utiliser directement la page de contact.',

    notice:
      'Les montants suivants sont indicatifs et ne constituent pas des devis officiels.',

    privacy:
      'Votre sélection est transférée localement dans cette session de navigation. Aucune information n’est envoyée automatiquement.',

    consultation:
      'Votre sélection est prête à être importée dans le centre de consultation.',

    continue: 'Accéder au centre de consultation',
  },
} as const;

const categories: Category[] = [
  'all',
  'development',
  'infrastructure',
  'maintenance',
];

function convertRange(
  minimum: number,
  maximum: number,
  currency: Currency,
  locale: SupportedLocale,
): string {
  const settings = CURRENCY_SETTINGS[currency];

  const increment =
    currency === 'KRW'
      ? 1000
      : currency === 'XAF' ||
          currency === 'XOF'
        ? 100
        : 1;

  const convertedMinimum =
    Math.floor(
      (minimum * settings.rate) /
        increment,
    ) * increment;

  const convertedMaximum =
    Math.ceil(
      (maximum * settings.rate) /
        increment,
    ) * increment;

  return [
    formatCurrency(
      convertedMinimum,
      currency,
      locale,
    ),

    formatCurrency(
      convertedMaximum,
      currency,
      locale,
    ),
  ].join(' – ');
}

export default function ServicePackages() {
  const currentLocale = useLocale();

  const locale: SupportedLocale =
    currentLocale === 'ko' ||
    currentLocale === 'fr'
      ? currentLocale
      : 'en';

  const copy = content[locale];

  const journey = journeyContent[locale];

  const [started, setStarted] =
    useState(false);

  const [category, setCategory] =
    useState<Category>('all');

  const [currency, setCurrency] =
    useState<Currency>(
      DEFAULT_CURRENCIES[locale],
    );

  const [selected, setSelected] =
    useState<string[]>([]);

  const [transferStatus, setTransferStatus] =
    useState<
      'idle' | 'success' | 'error' | 'length'
    >('idle');

  const visiblePackages = packages.filter(
    (service) =>
      category === 'all' ||
      service.category === category,
  );

  const selectedPackages = packages.filter(
    (service) =>
      selected.includes(service.id),
  );

  const totals = selectedPackages.reduce(
    (result, service) => ({
      minimumHours:
        result.minimumHours +
        service.minimumHours,

      maximumHours:
        result.maximumHours +
        service.maximumHours,

      minimumPrice:
        result.minimumPrice +
        service.minimumHours *
          service.hourlyRate,

      maximumPrice:
        result.maximumPrice +
        service.maximumHours *
          service.hourlyRate,
    }),

    {
      minimumHours: 0,
      maximumHours: 0,
      minimumPrice: 0,
      maximumPrice: 0,
    },
  );

  function toggleService(id: string) {
    setSelected((previous) =>
      previous.includes(id)
        ? previous.filter(
            (item) => item !== id,
          )
        : [...previous, id],
    );

    setTransferStatus('idle');
  }

  function changeCurrency(next: Currency) {
    setCurrency(next);

    setTransferStatus('idle');
  }

  function resetSimulation() {
    setSelected([]);

    setCategory('all');

    setCurrency(
      DEFAULT_CURRENCIES[locale],
    );

    setTransferStatus('idle');

    setStarted(false);
  }

  function prepareServiceInquiry() {
    if (selectedPackages.length === 0) {
      return;
    }

    const serviceLines =
      selectedPackages.map(
        (service, index) => {
          const servicePrice = convertRange(
            service.minimumHours *
              service.hourlyRate,

            service.maximumHours *
              service.hourlyRate,

            currency,

            locale,
          );

          return [
            `${index + 1}. ${service.title[locale]}`,

            `   ${service.description[locale]}`,

            `   ${copy.effort}: ${service.minimumHours}–${service.maximumHours} ${copy.hours}`,

            `   ${copy.indicative}: ${servicePrice} (${currency})`,

            '',
          ].join('\n');
        },
      );

    const totalPrice = convertRange(
      totals.minimumPrice,
      totals.maximumPrice,
      currency,
      locale,
    );

    const message = [
      journey.greeting,

      '',

      journey.introduction,

      '',

      journey.title.toUpperCase(),

      '',

      journey.notice,

      '',

      '────────────────────────────────',

      '',

      `${copy.services}: ${selectedPackages.length}`,

      `${copy.currency}: ${currency}`,

      '',

      ...serviceLines,

      '────────────────────────────────',

      '',

      `${copy.budget}: ${totalPrice} (${currency})`,

      `${copy.effort}: ${totals.minimumHours}–${totals.maximumHours} ${copy.hours}`,

      '',

      copy.currencyNotice,

      '',

      copy.disclaimer,

      '',

      journey.requirements,

      '',
    ].join('\n');

    if (
      message.length > MAX_INQUIRY_LENGTH
    ) {
      setTransferStatus('length');

      return;
    }

    const saved = saveJourney('inquiry', {
      source: 'service-packages',

      locale,

      message,
    });

    if (!saved) {
      setTransferStatus('error');

      return;
    }

    setTransferStatus('success');

    window.location.hash = 'consultation';
  }

  return (
    <section
      id="service-packages"
      className="
        section-spacing section-divider
        scroll-mt-24
      "
    >
      <style>{`
        .service-package-card {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          transition:
            transform 250ms ease,
            border-color 250ms ease,
            background-color 250ms ease;
        }

        .service-package-card::before {
          content: '';
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;

          background: radial-gradient(
            ellipse at 100% 0%,
            color-mix(
              in srgb,
              var(--package-color) 7%,
              transparent
            ),
            transparent 60%
          );
        }

        .service-package-card::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          pointer-events: none;

          background: linear-gradient(
            90deg,
            transparent,
            var(--package-color),
            transparent
          );

          background-size: 200% 100%;

          animation:
            service-package-flow
            6s linear infinite;
        }

        .service-package-card:hover {
          transform: translateY(-3px);
        }

        .service-package-enter {
          animation:
            service-package-enter
            350ms ease-out both;
        }

        @keyframes service-package-flow {
          from {
            background-position: 200% 0;
          }

          to {
            background-position: 0% 0;
          }
        }

        @keyframes service-package-enter {
          from {
            opacity: 0;
            transform: translateY(8px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .service-package-card,
          .service-package-enter,
          .service-package-card::after {
            animation: none;
            transition: none;
          }

          .service-package-card:hover {
            transform: none;
          }
        }
      `}</style>

      <div className="site-container">
        {/* Section introduction */}

        <header className="mb-10">
          <div
            className="
              border-primary/20
              bg-primary/5
              text-primary-light
              inline-flex items-center gap-2
              rounded-full border
              px-4 py-2
              text-xs font-medium
            "
          >
            <Package size={16} />

            {copy.label}
          </div>

          <h2
            className="
              text-foreground mt-6
              max-w-3xl text-3xl
              font-bold tracking-tight
              sm:text-4xl lg:text-5xl
            "
          >
            {copy.title}
          </h2>

          <p
            className="
              text-text-secondary
              mt-5 max-w-3xl
              text-sm leading-7
              sm:text-base sm:leading-8
            "
          >
            {copy.description}
          </p>
        </header>

        {!started ? (
          /* Mandatory simulation introduction */

          <div
            className="
              border-border bg-surface
              relative isolate overflow-hidden
              rounded-3xl border p-7
              sm:p-10
            "
          >
            <div
              aria-hidden="true"
              className="
                bg-primary/10
                pointer-events-none absolute
                -top-24 -right-24 -z-10
                h-80 w-80 rounded-full
                blur-[100px]
              "
            />

            <div className="mx-auto max-w-3xl text-center">
              <div
                className="
                  border-primary/20
                  bg-primary/10
                  text-primary-light
                  mx-auto flex h-20 w-20
                  items-center justify-center
                  rounded-2xl border
                "
              >
                <Calculator
                  size={34}
                  strokeWidth={1.5}
                />
              </div>

              <h3
                className="
                  text-foreground mt-6
                  text-2xl font-bold
                  tracking-tight sm:text-3xl
                "
              >
                {copy.simulation}
              </h3>

              <div
                className="
                  mt-7 flex items-start gap-3
                  rounded-xl border
                  border-amber-500/20
                  bg-amber-500/5
                  p-5 text-left
                "
              >
                <Info
                  size={20}
                  className="
                    mt-1 shrink-0
                    text-amber-500
                  "
                />

                <div>
                  <p
                    className="
                      text-text-secondary
                      text-sm leading-7
                    "
                  >
                    {copy.notice}
                  </p>

                  <p
                    className="
                      text-text-muted mt-3
                      text-xs leading-6
                    "
                  >
                    {copy.currencyNotice}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStarted(true)}
                className="btn-primary mt-7"
              >
                {copy.start}

                <ArrowUpRight size={17} />
              </button>

              <p
                className="
                  text-text-muted mt-5
                  flex items-center
                  justify-center gap-2
                  text-xs
                "
              >
                <ShieldCheck
                  size={15}
                  className="
                    text-success shrink-0
                  "
                />

                {copy.footer}
              </p>
            </div>
          </div>
        ) : (
          <div className="service-package-enter">
            {/* Persistent notice */}

            <div
              className="
                mb-7 flex items-start gap-3
                rounded-xl border
                border-amber-500/20
                bg-amber-500/5 p-4
              "
            >
              <Info
                size={17}
                className="
                  mt-0.5 shrink-0
                  text-amber-500
                "
              />

              <p
                className="
                  text-text-secondary
                  text-xs leading-6
                "
              >
                {copy.notice}
              </p>
            </div>

            {/* Category filters */}

            <div className="mb-7 flex flex-wrap gap-2">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={
                    category === item
                  }
                  onClick={() =>
                    setCategory(item)
                  }
                  className={`
                    rounded-lg border
                    px-4 py-2.5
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

            <div
              className="
                grid items-start gap-7
                lg:grid-cols-[minmax(0,1fr)_340px]
              "
            >
              {/* Service catalog */}

              <div
                className="
                  grid min-w-0 gap-4
                  sm:grid-cols-2
                "
              >
                {visiblePackages.map((service) => {
                  const Icon = service.icon;

                  const active =
                    selected.includes(
                      service.id,
                    );

                  return (
                    <article
                      key={service.id}
                      style={
                        {
                          '--package-color':
                            service.color,
                        } as React.CSSProperties
                      }
                      className={`
                        service-package-card
                        flex min-w-0 flex-col
                        rounded-2xl border p-5

                        ${
                          active
                            ? 'border-primary/50 bg-primary/5'
                            : 'border-border bg-surface'
                        }
                      `}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div
                          style={{
                            color: `color-mix(
                              in srgb,
                              ${service.color} 75%,
                              var(--foreground)
                            )`,

                            backgroundColor:
                              `${service.color}12`,

                            borderColor:
                              `${service.color}25`,
                          }}
                          className="
                            flex h-12 w-12
                            shrink-0
                            items-center
                            justify-center
                            rounded-xl border
                          "
                        >
                          <Icon
                            size={23}
                            strokeWidth={1.7}
                          />
                        </div>

                        {active && (
                          <span
                            className="
                              border-success/20
                              bg-success/5
                              text-success
                              inline-flex items-center
                              gap-1.5 rounded-full
                              border px-2.5 py-1
                              text-[10px]
                            "
                          >
                            <Check size={12} />

                            {copy.added}
                          </span>
                        )}
                      </div>

                      <h3
                        className="
                          text-foreground mt-5
                          text-lg font-semibold
                          tracking-tight
                        "
                      >
                        {service.title[locale]}
                      </h3>

                      <p
                        className="
                          text-text-secondary mt-3
                          flex-1 text-xs leading-7
                        "
                      >
                        {service.description[locale]}
                      </p>

                      <div
                        className="
                          text-text-muted mt-5
                          flex items-center
                          gap-2 text-xs
                        "
                      >
                        <Clock size={14} />

                        {service.minimumHours}

                        {'–'}

                        {service.maximumHours}

                        {' '}

                        {copy.hours}
                      </div>

                      <div
                        className="
                          border-border mt-5
                          border-t pt-4
                        "
                      >
                        <p className="text-text-muted text-[10px]">
                          {copy.indicative}
                        </p>

                        <p
                          className="
                            text-foreground mt-2
                            text-base font-semibold
                            break-words
                          "
                        >
                          {convertRange(
                            service.minimumHours *
                              service.hourlyRate,

                            service.maximumHours *
                              service.hourlyRate,

                            currency,

                            locale,
                          )}
                        </p>
                      </div>

                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          toggleService(
                            service.id,
                          )
                        }
                        className={`
                          mt-5 flex w-full
                          items-center justify-center
                          gap-2 rounded-lg border
                          px-4 py-3 text-xs
                          font-semibold
                          transition-colors

                          ${
                            active
                              ? 'border-success/30 bg-success/5 text-success'
                              : 'border-primary/20 bg-primary/5 text-primary-light hover:bg-primary/10'
                          }
                        `}
                      >
                        {active ? (
                          <Check size={16} />
                        ) : (
                          <Plus size={16} />
                        )}

                        {active
                          ? copy.added
                          : copy.add}
                      </button>
                    </article>
                  );
                })}
              </div>

              {/* Live service summary */}

              <aside
                className="
                  min-w-0
                  lg:sticky lg:top-28
                "
              >
                <div
                  className="
                    border-border bg-surface
                    overflow-hidden
                    rounded-2xl border
                  "
                >
                  <header
                    className="
                      border-border
                      flex items-center gap-3
                      border-b p-5
                    "
                  >
                    <div
                      className="
                        bg-primary/10
                        text-primary-light
                        flex h-11 w-11
                        items-center
                        justify-center
                        rounded-xl
                      "
                    >
                      <Wallet size={22} />
                    </div>

                    <div>
                      <h3 className="text-foreground font-semibold">
                        {copy.selection}
                      </h3>

                      <p className="text-text-muted mt-1 text-xs">
                        {selectedPackages.length}

                        {' '}

                        {copy.services}
                      </p>
                    </div>
                  </header>

                  <div className="space-y-6 p-5">
                    {/* Currency */}

                    <div>
                      <label
                        htmlFor="service-package-currency"
                        className="
                          text-text-secondary
                          mb-3 flex
                          items-center gap-2
                          text-xs
                        "
                      >
                        <Globe2 size={15} />

                        {copy.currency}
                      </label>

                      <select
                        id="service-package-currency"
                        value={currency}
                        onChange={(event) =>
                          changeCurrency(
                            event.target.value as Currency,
                          )
                        }
                        className="
                          border-border
                          bg-background
                          text-foreground
                          w-full rounded-lg
                          border px-3 py-3
                          text-xs
                        "
                      >
                        {CURRENCIES.map((item) => (
                          <option
                            key={item}
                            value={item}
                          >
                            {item}

                            {' — '}

                            {
                              CURRENCY_SETTINGS[
                                item
                              ].name
                            }
                          </option>
                        ))}
                      </select>

                      <p
                        className="
                          text-text-muted mt-2
                          text-[10px] leading-5
                        "
                      >
                        {copy.currencyNotice}
                      </p>
                    </div>

                    {/* Selected services */}

                    <div
                      className="
                        border-border space-y-3
                        border-t pt-5
                      "
                    >
                      {selectedPackages.length === 0 ? (
                        <p
                          className="
                            text-text-muted py-5
                            text-center text-xs
                            leading-6
                          "
                        >
                          {copy.empty}
                        </p>
                      ) : (
                        selectedPackages.map(
                          (service) => (
                            <div
                              key={service.id}
                              className="
                                service-package-enter
                                border-border
                                bg-background-secondary/30
                                flex items-center
                                justify-between gap-3
                                rounded-lg border p-3
                              "
                            >
                              <div className="min-w-0">
                                <p
                                  className="
                                    text-foreground
                                    text-xs leading-5
                                    font-medium
                                  "
                                >
                                  {service.title[locale]}
                                </p>

                                <p
                                  className="
                                    text-text-muted
                                    mt-1 text-[10px]
                                  "
                                >
                                  {service.minimumHours}

                                  {'–'}

                                  {service.maximumHours}

                                  {' '}

                                  {copy.hours}
                                </p>
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  toggleService(
                                    service.id,
                                  )
                                }
                                aria-label={`${copy.remove}: ${service.title[locale]}`}
                                className="
                                  text-text-muted
                                  hover:bg-danger/10
                                  hover:text-danger
                                  shrink-0 rounded-md
                                  p-2 transition-colors
                                "
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          ),
                        )
                      )}
                    </div>

                    {/* Total simulated budget */}

                    <div
                      aria-live="polite"
                      className="
                        border-primary/15
                        bg-primary/5
                        rounded-xl border p-4
                      "
                    >
                      <p className="text-text-muted text-xs">
                        {copy.budget}
                      </p>

                      <p
                        className="
                          text-foreground mt-3
                          text-xl font-bold
                          tracking-tight break-words
                        "
                      >
                        {selectedPackages.length
                          ? convertRange(
                              totals.minimumPrice,

                              totals.maximumPrice,

                              currency,

                              locale,
                            )
                          : formatCurrency(
                              0,
                              currency,
                              locale,
                            )}
                      </p>

                      <div
                        className="
                          border-primary/10
                          mt-5 border-t pt-4
                        "
                      >
                        <p
                          className="
                            text-text-muted
                            flex items-center
                            gap-2 text-xs
                          "
                        >
                          <Clock size={14} />

                          {copy.effort}
                        </p>

                        <p
                          className="
                            text-foreground mt-2
                            text-lg font-semibold
                          "
                        >
                          {totals.minimumHours}

                          {'–'}

                          {totals.maximumHours}

                          {' '}

                          {copy.hours}
                        </p>
                      </div>
                    </div>

                    <p
                      className="
                        text-text-muted
                        text-[10px] leading-6
                      "
                    >
                      {copy.disclaimer}
                    </p>

                    {/* Connected Client Journey */}

                    {selectedPackages.length > 0 && (
                      <div
                        className="
                          service-package-enter
                          rounded-xl border
                          border-primary/20
                          bg-primary/5 p-4
                        "
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className="
                              flex h-9 w-9
                              shrink-0
                              items-center
                              justify-center
                              rounded-lg border
                              border-primary/20
                              bg-primary/10
                              text-primary-light
                            "
                          >
                            <Package size={18} />
                          </div>

                          <div className="min-w-0">
                            <h4
                              className="
                                text-xs font-semibold
                                text-foreground
                              "
                            >
                              {journey.action}
                            </h4>

                            <p
                              className="
                                mt-2 text-[11px]
                                leading-6
                                text-text-secondary
                              "
                            >
                              {journey.description}
                            </p>
                          </div>
                        </div>

                        <div
                          className="
                            mt-4 flex items-start
                            gap-2 border-t
                            border-primary/10
                            pt-3
                          "
                        >
                          <ShieldCheck
                            size={14}
                            className="
                              mt-0.5 shrink-0
                              text-success
                            "
                          />

                          <p
                            className="
                              text-[10px]
                              leading-5
                              text-text-muted
                            "
                          >
                            {journey.privacy}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Actions */}

                    <button
                      type="button"
                      onClick={
                        prepareServiceInquiry
                      }
                      disabled={
                        selectedPackages.length === 0
                      }
                      className="
                        btn-primary w-full
                        justify-center
                        disabled:cursor-not-allowed
                        disabled:opacity-40
                      "
                    >
                      {journey.action}

                      <ArrowUpRight size={16} />
                    </button>

                    {transferStatus === 'success' && (
                      <div
                        role="status"
                        className="
                          rounded-xl border
                          border-success/20
                          bg-success/5 p-4
                        "
                      >
                        <div className="flex items-start gap-2">
                          <Check
                            size={16}
                            className="
                              mt-0.5 shrink-0
                              text-success
                            "
                          />

                          <p
                            className="
                              text-xs leading-6
                              text-text-secondary
                            "
                          >
                            {journey.consultation}
                          </p>
                        </div>

                        <Link
                          href={`/${locale}#consultation`}
                          className="
                            mt-3 inline-flex
                            items-center gap-2
                            text-xs font-semibold
                            text-primary-light
                            hover:text-foreground
                          "
                        >
                          {journey.continue}

                          <ArrowUpRight size={13} />
                        </Link>
                      </div>
                    )}

                    {(transferStatus === 'error' ||
                      transferStatus === 'length') && (
                      <div
                        role="alert"
                        className="
                          rounded-xl border
                          border-danger/20
                          bg-danger/5 p-4
                        "
                      >
                        <p
                          className="
                            text-xs leading-6
                            text-danger
                          "
                        >
                          {transferStatus === 'length'
                            ? journey.tooLong
                            : journey.error}
                        </p>
                      </div>
                    )}

                    <Link
                      href={`/${locale}/contact`}
                      className="
                        btn-secondary w-full
                        justify-center
                      "
                    >
                      {copy.discuss}

                      <ArrowUpRight size={16} />
                    </Link>

                    <button
                      type="button"
                      onClick={resetSimulation}
                      className="
                        btn-secondary w-full
                        justify-center
                      "
                    >
                      <RotateCcw size={15} />

                      {copy.reset}
                    </button>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
