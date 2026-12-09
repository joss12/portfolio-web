export type SupportedLocale = 'en' | 'ko' | 'fr';

export type LocalizedText = Record<SupportedLocale, string>;

export type Currency =
  | 'USD'
  | 'EUR'
  | 'KRW'
  | 'GBP'
  | 'CAD'
  | 'AUD'
  | 'XAF'
  | 'XOF';

export type ProjectType =
  | 'ecommerce'
  | 'saas'
  | 'erp'
  | 'web-application'
  | 'backend-api'
  | 'booking'
  | 'dashboard'
  | 'custom';

export type ProjectFeature =
  | 'authentication'
  | 'admin-dashboard'
  | 'payments'
  | 'notifications'
  | 'file-management'
  | 'search'
  | 'analytics'
  | 'multilingual'
  | 'role-management'
  | 'third-party-api'
  | 'realtime'
  | 'email'
  | 'data-export'
  | 'deployment'
  | 'audit-logs'
  | 'subscriptions';

export type ProjectComplexity =
  | 'essential'
  | 'standard'
  | 'advanced'
  | 'enterprise';

export type DeliveryType =
  | 'flexible'
  | 'standard'
  | 'priority';

function localized(
  en: string,
  ko: string,
  fr: string,
): LocalizedText {
  return { en, ko, fr };
}

interface ProjectDefinition {
  id: ProjectType;
  title: LocalizedText;
  description: LocalizedText;
  baseHours: number;
  recommendedFeatures: ProjectFeature[];
}

export const PROJECT_TYPES: ProjectDefinition[] = [
  {
    id: 'ecommerce',
    title: localized(
      'E-commerce',
      '전자상거래',
      'E-commerce',
    ),
    description: localized(
      'Online stores and marketplaces.',
      '온라인 쇼핑몰 및 마켓플레이스.',
      'Boutiques en ligne et marketplaces.',
    ),
    baseHours: 100,
    recommendedFeatures: [
      'authentication',
      'payments',
      'admin-dashboard',
    ],
  },
  {
    id: 'saas',
    title: localized(
      'SaaS Platform',
      'SaaS 플랫폼',
      'Plateforme SaaS',
    ),
    description: localized(
      'Cloud-based subscription applications.',
      '클라우드 기반 구독형 애플리케이션.',
      'Applications cloud par abonnement.',
    ),
    baseHours: 140,
    recommendedFeatures: [
      'authentication',
      'subscriptions',
      'role-management',
      'admin-dashboard',
    ],
  },
  {
    id: 'erp',
    title: localized(
      'ERP / CRM',
      'ERP / CRM',
      'ERP / CRM',
    ),
    description: localized(
      'Business operations and customer management.',
      '기업 운영 및 고객 관리.',
      'Gestion des opérations et des clients.',
    ),
    baseHours: 180,
    recommendedFeatures: [
      'authentication',
      'role-management',
      'analytics',
      'data-export',
      'audit-logs',
    ],
  },
  {
    id: 'web-application',
    title: localized(
      'Web Application',
      '웹 애플리케이션',
      'Application web',
    ),
    description: localized(
      'Custom applications for modern businesses.',
      '기업을 위한 맞춤형 웹 애플리케이션.',
      'Applications web pour entreprises.',
    ),
    baseHours: 70,
    recommendedFeatures: [
      'authentication',
      'admin-dashboard',
    ],
  },
  {
    id: 'backend-api',
    title: localized(
      'Backend & API',
      '백엔드 및 API',
      'Backend et API',
    ),
    description: localized(
      'Backend services and system integrations.',
      '백엔드 서비스 및 시스템 통합.',
      'Services backend et intégrations.',
    ),
    baseHours: 60,
    recommendedFeatures: [
      'authentication',
      'role-management',
      'deployment',
    ],
  },
  {
    id: 'booking',
    title: localized(
      'Booking Platform',
      '예약 플랫폼',
      'Plateforme de réservation',
    ),
    description: localized(
      'Reservations and appointment scheduling.',
      '예약 및 일정 관리.',
      'Réservations et gestion des rendez-vous.',
    ),
    baseHours: 90,
    recommendedFeatures: [
      'authentication',
      'payments',
      'notifications',
      'email',
    ],
  },
  {
    id: 'dashboard',
    title: localized(
      'Business Dashboard',
      '비즈니스 대시보드',
      'Tableau de bord',
    ),
    description: localized(
      'Analytics, reporting and administration.',
      '데이터 분석, 보고서 및 관리.',
      'Analyses, rapports et administration.',
    ),
    baseHours: 65,
    recommendedFeatures: [
      'authentication',
      'analytics',
      'data-export',
    ],
  },
  {
    id: 'custom',
    title: localized(
      'Custom Software',
      '맞춤형 소프트웨어',
      'Logiciel sur mesure',
    ),
    description: localized(
      'Software tailored to specific business needs.',
      '비즈니스 요구사항에 맞춘 소프트웨어.',
      'Logiciels adaptés aux besoins spécifiques.',
    ),
    baseHours: 100,
    recommendedFeatures: [],
  },
];

interface FeatureDefinition {
  id: ProjectFeature;
  title: LocalizedText;
  description: LocalizedText;
  hours: number;
}

function feature(
  id: ProjectFeature,
  title: LocalizedText,
  description: LocalizedText,
  hours: number,
): FeatureDefinition {
  return {
    id,
    title,
    description,
    hours,
  };
}

export const FEATURES: FeatureDefinition[] = [
  feature(
    'authentication',
    localized(
      'Authentication',
      '사용자 인증',
      'Authentification',
    ),
    localized(
      'Login, registration and password recovery.',
      '로그인, 회원가입 및 비밀번호 복구.',
      'Connexion, inscription et récupération.',
    ),
    16,
  ),
  feature(
    'admin-dashboard',
    localized(
      'Admin Dashboard',
      '관리자 대시보드',
      'Administration',
    ),
    localized(
      'Centralized application management.',
      '통합 애플리케이션 관리.',
      'Gestion centralisée de l’application.',
    ),
    24,
  ),
  feature(
    'payments',
    localized(
      'Payment Integration',
      '결제 시스템',
      'Paiement en ligne',
    ),
    localized(
      'Online payment provider integration.',
      '온라인 결제 서비스 연동.',
      'Intégration de paiements en ligne.',
    ),
    24,
  ),
  feature(
    'notifications',
    localized(
      'Notifications',
      '알림 시스템',
      'Notifications',
    ),
    localized(
      'Application alerts and activity updates.',
      '애플리케이션 알림 및 활동 업데이트.',
      'Alertes et mises à jour.',
    ),
    12,
  ),
  feature(
    'file-management',
    localized(
      'File Management',
      '파일 관리',
      'Gestion des fichiers',
    ),
    localized(
      'File uploads and document storage.',
      '파일 업로드 및 문서 저장.',
      'Téléversement et stockage de documents.',
    ),
    16,
  ),
  feature(
    'search',
    localized(
      'Advanced Search',
      '고급 검색',
      'Recherche avancée',
    ),
    localized(
      'Search, filtering and pagination.',
      '검색, 필터링 및 페이지네이션.',
      'Recherche, filtres et pagination.',
    ),
    16,
  ),
  feature(
    'analytics',
    localized(
      'Analytics & Reporting',
      '분석 및 보고서',
      'Analyses et rapports',
    ),
    localized(
      'Business metrics and visual reports.',
      '비즈니스 지표 및 시각화 보고서.',
      'Indicateurs et rapports visuels.',
    ),
    24,
  ),
  feature(
    'multilingual',
    localized(
      'Multilingual Support',
      '다국어 지원',
      'Support multilingue',
    ),
    localized(
      'Localized application interfaces.',
      '다국어 애플리케이션 인터페이스.',
      'Interfaces disponibles en plusieurs langues.',
    ),
    20,
  ),
  feature(
    'role-management',
    localized(
      'Roles & Permissions',
      '권한 및 역할 관리',
      'Rôles et permissions',
    ),
    localized(
      'Role-based access control.',
      '역할 기반 접근 제어.',
      'Contrôle des accès par rôle.',
    ),
    20,
  ),
  feature(
    'third-party-api',
    localized(
      'External Integrations',
      '외부 API 연동',
      'Intégrations externes',
    ),
    localized(
      'Integration with external services.',
      '외부 서비스 연동.',
      'Intégration de services externes.',
    ),
    24,
  ),
  feature(
    'realtime',
    localized(
      'Real-time Communication',
      '실시간 통신',
      'Communication temps réel',
    ),
    localized(
      'Live updates and WebSocket features.',
      '실시간 업데이트 및 웹소켓 기능.',
      'Mises à jour instantanées et WebSocket.',
    ),
    24,
  ),
  feature(
    'email',
    localized(
      'Email Automation',
      '이메일 자동화',
      'Automatisation des e-mails',
    ),
    localized(
      'Transactional and automated emails.',
      '트랜잭션 및 자동 이메일.',
      'E-mails transactionnels et automatisés.',
    ),
    12,
  ),
  feature(
    'data-export',
    localized(
      'Data Export',
      '데이터 내보내기',
      'Export des données',
    ),
    localized(
      'CSV exports and business reports.',
      'CSV 및 비즈니스 보고서 내보내기.',
      'Exports CSV et rapports professionnels.',
    ),
    12,
  ),
  feature(
    'deployment',
    localized(
      'Cloud Deployment',
      '클라우드 배포',
      'Déploiement cloud',
    ),
    localized(
      'Application deployment and configuration.',
      '애플리케이션 배포 및 구성.',
      'Déploiement et configuration.',
    ),
    20,
  ),
  feature(
    'audit-logs',
    localized(
      'Audit Logs',
      '감사 로그',
      'Journaux d’audit',
    ),
    localized(
      'Track important system activities.',
      '주요 시스템 활동 기록.',
      'Suivi des activités du système.',
    ),
    16,
  ),
  feature(
    'subscriptions',
    localized(
      'Subscription Management',
      '구독 관리',
      'Gestion des abonnements',
    ),
    localized(
      'Recurring billing and subscriptions.',
      '정기 결제 및 구독 관리.',
      'Facturation récurrente et abonnements.',
    ),
    32,
  ),
];

interface ComplexityDefinition {
  id: ProjectComplexity;
  title: LocalizedText;
  description: LocalizedText;
  multiplier: number;
  hourlyRateKRW: number;
}

export const COMPLEXITIES: ComplexityDefinition[] = [
  {
    id: 'essential',
    title: localized(
      'Essential / MVP',
      '기본 / MVP',
      'Essentiel / MVP',
    ),
    description: localized(
      'Core functionality for validating an idea.',
      '아이디어 검증을 위한 핵심 기능.',
      'Fonctionnalités essentielles pour valider une idée.',
    ),
    multiplier: 0.8,
    hourlyRateKRW: 28_000,
  },
  {
    id: 'standard',
    title: localized(
      'Professional',
      '프로페셔널',
      'Professionnel',
    ),
    description: localized(
      'A complete solution for everyday business needs.',
      '일상적인 비즈니스 요구사항을 위한 솔루션.',
      'Une solution complète pour les besoins courants.',
    ),
    multiplier: 1,
    hourlyRateKRW: 30_000,
  },
  {
    id: 'advanced',
    title: localized(
      'Advanced',
      '고급',
      'Avancé',
    ),
    description: localized(
      'Complex workflows and scalability requirements.',
      '복잡한 업무 프로세스 및 확장성 요구사항.',
      'Processus complexes et besoins de scalabilité.',
    ),
    multiplier: 1.4,
    hourlyRateKRW: 32_000,
  },
  {
    id: 'enterprise',
    title: localized(
      'Enterprise',
      '엔터프라이즈',
      'Entreprise',
    ),
    description: localized(
      'Extensive business and architecture requirements.',
      '광범위한 비즈니스 및 아키텍처 요구사항.',
      'Besoins métier et architecturaux étendus.',
    ),
    multiplier: 1.9,
    hourlyRateKRW: 33_000,
  },
];

interface DeliveryDefinition {
  id: DeliveryType;
  title: LocalizedText;
  description: LocalizedText;
  priceMultiplier: number;
}

export const DELIVERY_OPTIONS: DeliveryDefinition[] = [
  {
    id: 'flexible',
    title: localized(
      'Flexible',
      '유연한 일정',
      'Flexible',
    ),
    description: localized(
      'A schedule adapted to project availability.',
      '프로젝트 상황에 따른 유연한 일정.',
      'Calendrier adapté aux disponibilités.',
    ),
    priceMultiplier: 1,
  },
  {
    id: 'standard',
    title: localized(
      'Standard',
      '표준 일정',
      'Standard',
    ),
    description: localized(
      'A planned development schedule.',
      '계획된 개발 일정.',
      'Calendrier de développement planifié.',
    ),
    priceMultiplier: 1,
  },
  {
    id: 'priority',
    title: localized(
      'Priority',
      '우선 개발',
      'Prioritaire',
    ),
    description: localized(
      'Simulated priority surcharge of 25%.',
      '25%의 우선 개발 추가 비용 시뮬레이션.',
      'Supplément prioritaire simulé de 25 %.',
    ),
    priceMultiplier: 1.25,
  },
];

export const ESTIMATION_SETTINGS = {
  productiveHoursPerWeek: 30,
  planningPercentage: 0.1,
  testingPercentage: 0.15,
  contingencyPercentage: 0.1,
  minimumEstimateMultiplier: 0.85,
  maximumEstimateMultiplier: 1.25,
} as const;

// Illustrative conversion rates, not live exchange rates.

export const CURRENCY_SETTINGS = {
  USD: {
    name: 'US Dollar',
    symbol: '$',
    rate: 1 / 1450,
    rounding: 100,
    locale: 'en-US',
  },
  EUR: {
    name: 'Euro',
    symbol: '€',
    rate: 1 / 1600,
    rounding: 100,
    locale: 'fr-FR',
  },
  KRW: {
    name: 'South Korean Won',
    symbol: '₩',
    rate: 1,
    rounding: 100_000,
    locale: 'ko-KR',
  },
  GBP: {
    name: 'British Pound',
    symbol: '£',
    rate: 1 / 1900,
    rounding: 100,
    locale: 'en-GB',
  },
  CAD: {
    name: 'Canadian Dollar',
    symbol: 'C$',
    rate: 1 / 1050,
    rounding: 100,
    locale: 'en-CA',
  },
  AUD: {
    name: 'Australian Dollar',
    symbol: 'A$',
    rate: 1 / 950,
    rounding: 100,
    locale: 'en-AU',
  },
  XAF: {
    name: 'Central African CFA Franc',
    symbol: 'FCFA',
    rate: 655.957 / 1600,
    rounding: 50_000,
    locale: 'fr-CM',
  },
  XOF: {
    name: 'West African CFA Franc',
    symbol: 'FCFA',
    rate: 655.957 / 1600,
    rounding: 50_000,
    locale: 'fr-SN',
  },
} as const;

export const CURRENCIES = Object.keys(
  CURRENCY_SETTINGS,
) as Currency[];

export const DEFAULT_CURRENCIES: Record<
  SupportedLocale,
  Currency
> = {
  en: 'USD',
  ko: 'KRW',
  fr: 'EUR',
};
