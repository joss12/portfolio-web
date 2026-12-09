'use client';

import Link from 'next/link';

import { useState } from 'react';
import { useLocale } from 'next-intl';

import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Globe2,
  Layers3,
  Package,
  Server,
  ShoppingCart,
  UtensilsCrossed,
  Workflow,
  Calculator,
  BriefcaseBusiness,
} from 'lucide-react';

import { saveJourney } from '@/lib/commercial/journey';

import type {
  ProjectType,
} from '@/lib/estimator/config';

type Locale = 'en' | 'ko' | 'fr';

type Category =
  | 'all'
  | 'commerce'
  | 'operations'
  | 'technology';

type LocalizedText = Record<Locale, string>;

type LocalizedList = Record<Locale, string[]>;

interface Solution {
  id: string;
  category: Exclude<Category, 'all'>;
  icon: typeof ShoppingCart;
  color: string;
  title: LocalizedText;
  headline: LocalizedText;
  description: LocalizedText;
  capabilities: LocalizedList;
  benefits: LocalizedList;
  audience: LocalizedText;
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

const estimatorProjectMapping: Record<
  string,
  ProjectType
> = {
  ecommerce: 'ecommerce',
  restaurant: 'web-application',
  enterprise: 'erp',
  saas: 'saas',
  booking: 'booking',
  inventory: 'custom',
  backend: 'backend-api',
  automation: 'custom',
};

const solutions: Solution[] = [
  {
    id: 'ecommerce',
    category: 'commerce',
    icon: ShoppingCart,
    color: '#60a5fa',

    title: text(
      'E-commerce & Retail',
      '전자상거래 및 소매',
      'E-commerce et commerce',
    ),

    headline: text(
      'Sell smarter. Manage everything.',
      '더 스마트하게 판매하고 관리하세요.',
      'Vendez mieux. Gérez simplement.',
    ),

    description: text(
      'Custom online stores and retail management applications designed around your products, customers and business operations.',
      '상품, 고객 및 비즈니스 운영에 맞춘 온라인 쇼핑몰과 소매 관리 애플리케이션.',
      'Boutiques en ligne et applications de gestion adaptées à vos produits, clients et opérations.',
    ),

    capabilities: list(
      [
        'Product catalog management',
        'Shopping cart and checkout',
        'Payment integration',
        'Inventory management',
        'Order administration',
        'Customer accounts',
      ],
      [
        '상품 카탈로그 관리',
        '장바구니 및 주문',
        '결제 시스템 연동',
        '재고 관리',
        '주문 관리',
        '고객 계정',
      ],
      [
        'Gestion du catalogue',
        'Panier et commandes',
        'Intégration des paiements',
        'Gestion des stocks',
        'Administration des commandes',
        'Comptes clients',
      ],
    ),

    benefits: list(
      [
        'Centralize your sales operations',
        'Improve customer experience',
        'Reduce manual inventory tasks',
      ],
      [
        '판매 업무 통합',
        '고객 경험 개선',
        '수동 재고 관리 업무 감소',
      ],
      [
        'Centraliser les ventes',
        'Améliorer l’expérience client',
        'Réduire les tâches manuelles',
      ],
    ),

    audience: text(
      'Retailers, distributors and online businesses',
      '소매업체, 유통업체 및 온라인 기업',
      'Commerçants, distributeurs et entreprises en ligne',
    ),
  },

  {
    id: 'restaurant',
    category: 'commerce',
    icon: UtensilsCrossed,
    color: '#fb923c',

    title: text(
      'Restaurant & Food Service',
      '레스토랑 및 외식 서비스',
      'Restauration et services alimentaires',
    ),

    headline: text(
      'Connect your kitchen and customers.',
      '주방과 고객을 연결하세요.',
      'Connectez votre cuisine et vos clients.',
    ),

    description: text(
      'Digital ordering and restaurant management solutions that connect customers, menus, orders and restaurant operations.',
      '고객, 메뉴, 주문 및 레스토랑 운영을 연결하는 디지털 주문 관리 솔루션.',
      'Solutions numériques reliant les clients, menus, commandes et opérations de restauration.',
    ),

    capabilities: list(
      [
        'Digital menu management',
        'Online food ordering',
        'Order status tracking',
        'Restaurant administration',
        'Real-time notifications',
        'Opening hours management',
      ],
      [
        '디지털 메뉴 관리',
        '온라인 음식 주문',
        '주문 상태 추적',
        '레스토랑 관리',
        '실시간 알림',
        '영업시간 관리',
      ],
      [
        'Gestion des menus numériques',
        'Commandes en ligne',
        'Suivi des commandes',
        'Administration du restaurant',
        'Notifications en temps réel',
        'Gestion des horaires',
      ],
    ),

    benefits: list(
      [
        'Simplify order processing',
        'Improve communication with customers',
        'Manage menus from one platform',
      ],
      [
        '주문 처리 간소화',
        '고객과의 소통 개선',
        '하나의 플랫폼에서 메뉴 관리',
      ],
      [
        'Simplifier les commandes',
        'Améliorer la communication client',
        'Centraliser la gestion des menus',
      ],
    ),

    audience: text(
      'Restaurants, cafés and food businesses',
      '레스토랑, 카페 및 외식 기업',
      'Restaurants, cafés et entreprises alimentaires',
    ),
  },

  {
    id: 'enterprise',
    category: 'operations',
    icon: Building2,
    color: '#a78bfa',

    title: text(
      'ERP & CRM Solutions',
      'ERP 및 CRM 솔루션',
      'Solutions ERP et CRM',
    ),

    headline: text(
      'Connect your entire business.',
      '기업의 모든 업무를 연결하세요.',
      'Connectez toute votre entreprise.',
    ),

    description: text(
      'Centralized business applications for managing employees, customers, resources and internal workflows.',
      '직원, 고객, 자원 및 내부 업무를 관리하는 통합 비즈니스 애플리케이션.',
      'Applications centralisées pour gérer les employés, clients, ressources et processus internes.',
    ),

    capabilities: list(
      [
        'Employee management',
        'Customer relationship management',
        'Department administration',
        'Role-based permissions',
        'Business reporting',
        'Activity and audit logs',
      ],
      [
        '직원 관리',
        '고객 관계 관리',
        '부서 관리',
        '역할 기반 접근 권한',
        '비즈니스 보고서',
        '활동 및 감사 로그',
      ],
      [
        'Gestion des employés',
        'Gestion de la relation client',
        'Administration des départements',
        'Gestion des permissions',
        'Rapports professionnels',
        'Journaux d’activité et d’audit',
      ],
    ),

    benefits: list(
      [
        'Centralize business information',
        'Improve internal coordination',
        'Support operational decision-making',
      ],
      [
        '기업 정보 통합',
        '내부 업무 협업 개선',
        '운영 의사결정 지원',
      ],
      [
        'Centraliser les informations',
        'Améliorer la coordination interne',
        'Faciliter la prise de décision',
      ],
    ),

    audience: text(
      'Small and medium enterprises',
      '중소기업 및 성장 기업',
      'Petites et moyennes entreprises',
    ),
  },

  {
    id: 'saas',
    category: 'technology',
    icon: Layers3,
    color: '#34d399',

    title: text(
      'SaaS Platforms',
      'SaaS 플랫폼',
      'Plateformes SaaS',
    ),

    headline: text(
      'Turn your idea into a digital product.',
      '아이디어를 디지털 제품으로 구현하세요.',
      'Transformez votre idée en produit numérique.',
    ),

    description: text(
      'Custom cloud-based software platforms designed to support subscription products, customer workspaces and growing businesses.',
      '구독형 제품, 고객 워크스페이스 및 성장 기업을 위한 맞춤형 클라우드 소프트웨어 플랫폼.',
      'Plateformes cloud conçues pour les produits par abonnement, les espaces clients et les entreprises en croissance.',
    ),

    capabilities: list(
      [
        'Multi-tenant architecture',
        'Authentication and authorization',
        'Subscription management',
        'Customer dashboards',
        'Workspace management',
        'Cloud deployment',
      ],
      [
        '멀티테넌트 아키텍처',
        '사용자 인증 및 권한 관리',
        '구독 관리',
        '고객 대시보드',
        '워크스페이스 관리',
        '클라우드 배포',
      ],
      [
        'Architecture multi-tenant',
        'Authentification et autorisation',
        'Gestion des abonnements',
        'Tableaux de bord clients',
        'Gestion des espaces de travail',
        'Déploiement cloud',
      ],
    ),

    benefits: list(
      [
        'Launch a digital product',
        'Support recurring revenue models',
        'Prepare your platform for growth',
      ],
      [
        '디지털 제품 출시',
        '구독 기반 수익 모델 지원',
        '플랫폼 확장성 확보',
      ],
      [
        'Lancer un produit numérique',
        'Soutenir les revenus récurrents',
        'Préparer la croissance du produit',
      ],
    ),

    audience: text(
      'Startups, founders and software companies',
      '스타트업, 창업자 및 소프트웨어 기업',
      'Startups, entrepreneurs et éditeurs logiciels',
    ),
  },

  {
    id: 'booking',
    category: 'commerce',
    icon: CalendarDays,
    color: '#f472b6',

    title: text(
      'Booking & Reservations',
      '예약 및 일정 관리',
      'Réservations et rendez-vous',
    ),

    headline: text(
      'Make booking effortless.',
      '예약을 더욱 간편하게 만드세요.',
      'Simplifiez vos réservations.',
    ),

    description: text(
      'Online booking platforms that help service businesses manage appointments, availability and customer reservations.',
      '서비스 기업의 일정, 예약 가능 시간 및 고객 예약을 관리하는 온라인 플랫폼.',
      'Plateformes de réservation permettant de gérer les rendez-vous, disponibilités et réservations clients.',
    ),

    capabilities: list(
      [
        'Online reservations',
        'Availability management',
        'Appointment scheduling',
        'Calendar integration',
        'Automated reminders',
        'Booking administration',
      ],
      [
        '온라인 예약',
        '예약 가능 시간 관리',
        '일정 관리',
        '캘린더 연동',
        '자동 예약 알림',
        '예약 관리',
      ],
      [
        'Réservations en ligne',
        'Gestion des disponibilités',
        'Planification des rendez-vous',
        'Intégration des calendriers',
        'Rappels automatisés',
        'Administration des réservations',
      ],
    ),

    benefits: list(
      [
        'Reduce scheduling conflicts',
        'Simplify customer reservations',
        'Reduce administrative work',
      ],
      [
        '일정 충돌 감소',
        '고객 예약 간소화',
        '관리 업무 감소',
      ],
      [
        'Réduire les conflits horaires',
        'Simplifier les réservations',
        'Réduire le travail administratif',
      ],
    ),

    audience: text(
      'Salons, consultants and service businesses',
      '미용실, 컨설턴트 및 서비스 기업',
      'Salons, consultants et entreprises de services',
    ),
  },

  {
    id: 'inventory',
    category: 'operations',
    icon: Package,
    color: '#fbbf24',

    title: text(
      'Logistics & Inventory',
      '물류 및 재고 관리',
      'Logistique et gestion des stocks',
    ),

    headline: text(
      'Know where everything is.',
      '모든 재고를 효율적으로 관리하세요.',
      'Gardez le contrôle de vos stocks.',
    ),

    description: text(
      'Inventory and operational management software for tracking stock movements, suppliers and warehouse activities.',
      '재고 이동, 공급업체 및 창고 업무를 추적하는 재고 및 운영 관리 소프트웨어.',
      'Logiciels de gestion pour suivre les mouvements de stock, fournisseurs et opérations d’entrepôt.',
    ),

    capabilities: list(
      [
        'Stock level management',
        'Inventory movement tracking',
        'Supplier management',
        'Warehouse administration',
        'Low-stock alerts',
        'Inventory reporting',
      ],
      [
        '재고 수량 관리',
        '재고 이동 추적',
        '공급업체 관리',
        '창고 관리',
        '재고 부족 알림',
        '재고 보고서',
      ],
      [
        'Gestion des niveaux de stock',
        'Suivi des mouvements',
        'Gestion des fournisseurs',
        'Administration des entrepôts',
        'Alertes de stock faible',
        'Rapports d’inventaire',
      ],
    ),

    benefits: list(
      [
        'Improve stock visibility',
        'Reduce inventory discrepancies',
        'Simplify warehouse workflows',
      ],
      [
        '재고 현황 가시성 개선',
        '재고 불일치 감소',
        '창고 업무 간소화',
      ],
      [
        'Améliorer la visibilité des stocks',
        'Réduire les écarts d’inventaire',
        'Simplifier les opérations',
      ],
    ),

    audience: text(
      'Warehouses, distributors and manufacturers',
      '창고, 유통업체 및 제조업체',
      'Entrepôts, distributeurs et fabricants',
    ),
  },

  {
    id: 'backend',
    category: 'technology',
    icon: Server,
    color: '#22d3ee',

    title: text(
      'Backend & API Solutions',
      '백엔드 및 API 솔루션',
      'Solutions backend et API',
    ),

    headline: text(
      'Build on a reliable foundation.',
      '안정적인 기반에서 시작하세요.',
      'Construisez sur des bases fiables.',
    ),

    description: text(
      'Backend services, application programming interfaces and system integrations designed around reliability and maintainability.',
      '안정성과 유지보수성을 고려한 백엔드 서비스, API 및 시스템 통합 솔루션.',
      'Services backend, interfaces de programmation et intégrations conçus pour la fiabilité et la maintenabilité.',
    ),

    capabilities: list(
      [
        'REST API development',
        'Authentication systems',
        'Database architecture',
        'Third-party integrations',
        'Real-time communication',
        'Backend performance optimization',
      ],
      [
        'REST API 개발',
        '인증 시스템',
        '데이터베이스 아키텍처',
        '외부 서비스 연동',
        '실시간 통신',
        '백엔드 성능 최적화',
      ],
      [
        'Développement d’API REST',
        'Systèmes d’authentification',
        'Architecture de bases de données',
        'Intégrations externes',
        'Communication temps réel',
        'Optimisation des performances',
      ],
    ),

    benefits: list(
      [
        'Improve application reliability',
        'Connect existing software systems',
        'Support future development',
      ],
      [
        '애플리케이션 안정성 개선',
        '기존 소프트웨어 시스템 연동',
        '향후 개발 및 확장 지원',
      ],
      [
        'Améliorer la fiabilité',
        'Connecter les systèmes existants',
        'Faciliter les évolutions futures',
      ],
    ),

    audience: text(
      'Technology companies and development teams',
      '기술 기업 및 개발팀',
      'Entreprises technologiques et équipes de développement',
    ),
  },

  {
    id: 'automation',
    category: 'operations',
    icon: Workflow,
    color: '#818cf8',

    title: text(
      'Business Automation',
      '비즈니스 자동화',
      'Automatisation des processus',
    ),

    headline: text(
      'Spend less time on repetitive work.',
      '반복적인 업무 시간을 줄이세요.',
      'Réduisez les tâches répétitives.',
    ),

    description: text(
      'Custom software tools that automate repetitive processes, connect business applications and simplify everyday operations.',
      '반복적인 업무를 자동화하고 비즈니스 애플리케이션을 연결하는 맞춤형 소프트웨어 도구.',
      'Outils logiciels personnalisés pour automatiser les tâches répétitives et connecter les applications métier.',
    ),

    capabilities: list(
      [
        'Workflow automation',
        'Automated email processing',
        'Data synchronization',
        'Scheduled background tasks',
        'Report generation',
        'System integrations',
      ],
      [
        '업무 프로세스 자동화',
        '이메일 처리 자동화',
        '데이터 동기화',
        '예약 작업 실행',
        '보고서 생성',
        '시스템 연동',
      ],
      [
        'Automatisation des workflows',
        'Traitement automatique des e-mails',
        'Synchronisation des données',
        'Tâches planifiées',
        'Génération de rapports',
        'Intégration des systèmes',
      ],
    ),

    benefits: list(
      [
        'Reduce repetitive manual tasks',
        'Improve operational consistency',
        'Free time for higher-value work',
      ],
      [
        '반복적인 수동 작업 감소',
        '업무 일관성 개선',
        '핵심 업무에 집중',
      ],
      [
        'Réduire les tâches manuelles',
        'Améliorer la cohérence opérationnelle',
        'Se concentrer sur les tâches essentielles',
      ],
    ),

    audience: text(
      'Growing businesses and operational teams',
      '성장 기업 및 운영팀',
      'Entreprises en croissance et équipes opérationnelles',
    ),
  },
];

const content = {
  en: {
    label: 'Business Solutions',

    title: 'Software built around your business.',

    description:
      'Explore custom software solutions designed to address practical business needs, simplify operations and support sustainable growth.',

    categories: {
      all: 'All Solutions',
      commerce: 'Commerce & Services',
      operations: 'Business Operations',
      technology: 'Technology',
    },

    capabilities: 'Available capabilities',

    benefits: 'Potential business benefits',

    audience: 'Designed for',

    explore: 'Explore Solution',

    close: 'Show Less',

    discuss: 'Discuss This Solution',

    estimate: 'Simulate Project Cost',

    transferError:
      'Automatic project selection is unavailable. You can still open the estimator and select your project manually.',

    openEstimator: 'Open Project Estimator',

    customTitle: 'Every business is different.',

    customDescription:
      'Need something more specific? Let’s discuss your requirements and explore a software solution tailored to your business.',

    customAction: 'Discuss Your Project',

    note:
      'These are custom development possibilities. Features, implementation scope and delivery schedules depend on individual project requirements.',

    international: 'Available for international projects',
  },

  ko: {
    label: '비즈니스 솔루션',

    title: '비즈니스에 맞춘 소프트웨어.',

    description:
      '실제 비즈니스 요구사항을 해결하고 업무를 간소화하며 지속적인 성장을 지원하는 맞춤형 소프트웨어 솔루션을 살펴보세요.',

    categories: {
      all: '모든 솔루션',
      commerce: '상거래 및 서비스',
      operations: '비즈니스 운영',
      technology: '기술',
    },

    capabilities: '제공 가능한 기능',

    benefits: '기대할 수 있는 비즈니스 효과',

    audience: '추천 대상',

    explore: '솔루션 살펴보기',

    close: '간단히 보기',

    discuss: '솔루션 문의',

    estimate: '프로젝트 비용 시뮬레이션',

    transferError:
      '프로젝트를 자동으로 선택할 수 없습니다. 견적 시뮬레이터를 열고 프로젝트를 직접 선택할 수 있습니다.',

    openEstimator: '프로젝트 견적 시뮬레이터 열기',

    customTitle: '모든 비즈니스는 다릅니다.',

    customDescription:
      '더 구체적인 솔루션이 필요하신가요? 비즈니스 요구사항에 맞는 소프트웨어 개발을 함께 논의해 보세요.',

    customAction: '프로젝트 문의',

    note:
      '위 솔루션은 맞춤형 개발 가능성을 소개합니다. 기능, 개발 범위 및 일정은 개별 프로젝트 요구사항에 따라 결정됩니다.',

    international: '국제 프로젝트 가능',
  },

  fr: {
    label: 'Solutions professionnelles',

    title: 'Des logiciels adaptés à votre entreprise.',

    description:
      'Découvrez des solutions logicielles sur mesure pour répondre aux besoins concrets de votre entreprise, simplifier vos opérations et accompagner votre croissance.',

    categories: {
      all: 'Toutes les solutions',
      commerce: 'Commerce et services',
      operations: 'Gestion opérationnelle',
      technology: 'Technologie',
    },

    capabilities: 'Fonctionnalités disponibles',

    benefits: 'Bénéfices potentiels',

    audience: 'Conçu pour',

    explore: 'Explorer la solution',

    close: 'Afficher moins',

    discuss: 'Discuter de cette solution',

    estimate: 'Simuler le coût du projet',

    transferError:
      'La sélection automatique est indisponible. Vous pouvez toujours ouvrir l’estimateur et sélectionner votre projet manuellement.',

    openEstimator: 'Ouvrir l’estimateur de projet',

    customTitle: 'Chaque entreprise est différente.',

    customDescription:
      'Vous avez des besoins spécifiques ? Discutons ensemble de vos exigences pour définir une solution adaptée à votre entreprise.',

    customAction: 'Discuter de votre projet',

    note:
      'Ces solutions représentent des possibilités de développement sur mesure. Les fonctionnalités, le périmètre et les délais dépendent des besoins de chaque projet.',

    international: 'Disponible pour des projets internationaux',
  },
} as const;

const categories: Category[] = [
  'all',
  'commerce',
  'operations',
  'technology',
];

export default function BusinessSolutions() {
  const currentLocale = useLocale();

  const locale: Locale =
    currentLocale === 'ko' ||
    currentLocale === 'fr'
      ? currentLocale
      : 'en';

  const copy = content[locale];

  const [category, setCategory] =
    useState<Category>('all');

  const [expanded, setExpanded] =
    useState<string[]>([]);

  const [transferError, setTransferError] =
    useState<string | null>(null);

  const visibleSolutions = solutions.filter(
    (solution) =>
      category === 'all' ||
      solution.category === category,
  );

  function toggleSolution(id: string) {
    setExpanded((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );

    setTransferError(null);
  }

  function selectCategory(next: Category) {
    setCategory(next);

    setTransferError(null);
  }

  function transferToEstimator(
    event: React.MouseEvent<HTMLAnchorElement>,
    solutionId: string,
  ) {
    const projectType =
      estimatorProjectMapping[solutionId] ??
      'custom';

    const saved = saveJourney('estimator', {
      projectType,
    });

    if (!saved) {
      event.preventDefault();

      setTransferError(solutionId);

      return;
    }

    setTransferError(null);
  }

  return (
    <section
      id="business-solutions"
      className="
        section-spacing section-divider
        bg-background-secondary/30
        scroll-mt-24
      "
    >
      <style>{`
        .business-solution-card {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          animation:
            business-solution-enter
            400ms ease-out both;

          transition:
            border-color 300ms ease,
            box-shadow 300ms ease,
            transform 300ms ease;
        }

        .business-solution-card::before {
          content: '';
          position: absolute;
          inset: 0;
          z-index: -1;

          pointer-events: none;

          background: radial-gradient(
            ellipse at 100% 0%,
            color-mix(
              in srgb,
              var(--solution-color) 8%,
              transparent
            ),
            transparent 55%
          );
        }

        .business-solution-card::after {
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
            var(--solution-color),
            transparent
          );

          background-size: 200% 100%;

          opacity: 0.65;

          animation:
            business-solution-line
            6s linear infinite;
        }

        .business-solution-card:hover {
          border-color: color-mix(
            in srgb,
            var(--solution-color) 45%,
            var(--border)
          );

          transform: translateY(-3px);

          box-shadow:
            0 12px 35px color-mix(
              in srgb,
              var(--solution-color) 6%,
              transparent
            );
        }

        .business-solution-details {
          animation:
            business-solution-enter
            300ms ease-out both;
        }

        .business-solution-icon {
          transition:
            transform 300ms ease;
        }

        .business-solution-card:hover
        .business-solution-icon {
          transform: scale(1.08);
        }

        @keyframes business-solution-enter {
          from {
            opacity: 0;
            transform: translateY(10px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes business-solution-line {
          from {
            background-position: 200% 0;
          }

          to {
            background-position: 0% 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .business-solution-card,
          .business-solution-card::after,
          .business-solution-details {
            animation: none;
          }

          .business-solution-card,
          .business-solution-icon {
            transition: none;
          }

          .business-solution-card:hover,
          .business-solution-card:hover
          .business-solution-icon {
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
            <BriefcaseBusiness size={15} />

            {copy.label}
          </div>

          <h2
            className="
              mt-6 max-w-3xl
              text-3xl font-bold
              tracking-[-0.035em]
              text-foreground
              sm:text-4xl lg:text-5xl
            "
          >
            {copy.title}
          </h2>

          <p
            className="
              mt-5 max-w-3xl
              text-sm leading-7 text-text-secondary
              sm:text-base sm:leading-8
            "
          >
            {copy.description}
          </p>

          <div
            className="
              mt-6 inline-flex items-center gap-2
              text-xs text-text-muted
            "
          >
            <Globe2
              size={15}
              className="text-success"
            />

            {copy.international}
          </div>
        </header>

        {/* Category filters */}

        <div
          role="group"
          aria-label={copy.label}
          className="
            mb-8 flex flex-wrap
            items-center gap-2
          "
        >
          {categories.map((item) => {
            const active =
              category === item;

            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  selectCategory(item)
                }
                className={`
                  rounded-lg border px-4 py-2.5
                  text-xs font-medium
                  transition-all duration-200

                  ${
                    active
                      ? 'border-primary/40 bg-primary/10 text-primary-light'
                      : 'border-border bg-surface text-text-secondary hover:border-primary/30 hover:text-foreground'
                  }
                `}
              >
                {copy.categories[item]}
              </button>
            );
          })}
        </div>

        {/* Business solutions */}

        <div
          className="
            grid items-start gap-5
            md:grid-cols-2
            xl:grid-cols-3
          "
        >
          {visibleSolutions.map((solution) => {
            const Icon = solution.icon;

            const isExpanded =
              expanded.includes(solution.id);

            return (
              <article
                key={solution.id}
                style={
                  {
                    '--solution-color':
                      solution.color,
                  } as React.CSSProperties
                }
                className="
                  business-solution-card
                  flex min-w-0 flex-col
                  rounded-2xl border border-border
                  bg-surface p-6
                "
              >
                {/* Solution heading */}

                <div className="flex items-center justify-between gap-3">
                  <div
                    style={{
                      color: `color-mix(
                        in srgb,
                        ${solution.color} 75%,
                        var(--foreground)
                      )`,

                      backgroundColor:
                        `${solution.color}12`,

                      borderColor:
                        `${solution.color}30`,
                    }}
                    className="
                      business-solution-icon
                      flex h-13 w-13 shrink-0
                      items-center justify-center
                      rounded-xl border
                    "
                  >
                    <Icon
                      size={26}
                      strokeWidth={1.7}
                    />
                  </div>

                  <span
                    className="
                      rounded-full border border-border
                      bg-background-secondary/40
                      px-3 py-1.5 text-right
                      text-[10px] text-text-muted
                    "
                  >
                    {copy.categories[solution.category]}
                  </span>
                </div>

                <h3
                  className="
                    mt-6 text-xl font-semibold
                    tracking-tight text-foreground
                  "
                >
                  {solution.title[locale]}
                </h3>

                <p
                  style={{
                    color: `color-mix(
                      in srgb,
                      ${solution.color} 70%,
                      var(--foreground)
                    )`,
                  }}
                  className="
                    mt-2 text-xs font-medium
                    leading-6
                  "
                >
                  {solution.headline[locale]}
                </p>

                <p
                  className="
                    mt-4 text-sm leading-7
                    text-text-secondary
                  "
                >
                  {solution.description[locale]}
                </p>

                {/* Main capabilities */}

                <div className="mt-6 border-t border-border pt-5">
                  <h4
                    className="
                      mb-4 text-[10px] font-semibold
                      uppercase tracking-wider
                      text-text-muted
                    "
                  >
                    {copy.capabilities}
                  </h4>

                  <ul className="space-y-3">
                    {solution.capabilities[locale]
                      .slice(0, 3)
                      .map((capability) => (
                        <li
                          key={capability}
                          className="
                            flex items-start gap-2.5
                            text-xs leading-6
                            text-text-secondary
                          "
                        >
                          <CheckCircle2
                            size={15}
                            className="
                              mt-1 shrink-0
                              text-success
                            "
                          />

                          <span>{capability}</span>
                        </li>
                      ))}
                  </ul>
                </div>

                {/* Expanded solution details */}

                <div
                  id={`solution-details-${solution.id}`}
                  hidden={!isExpanded}
                >
                  {isExpanded && (
                    <div
                      className="
                        business-solution-details
                        mt-3 space-y-5
                      "
                    >
                      <ul className="space-y-3">
                        {solution.capabilities[locale]
                          .slice(3)
                          .map((capability) => (
                            <li
                              key={capability}
                              className="
                                flex items-start gap-2.5
                                text-xs leading-6
                                text-text-secondary
                              "
                            >
                              <CheckCircle2
                                size={15}
                                className="
                                  mt-1 shrink-0
                                  text-success
                                "
                              />

                              <span>{capability}</span>
                            </li>
                          ))}
                      </ul>

                      {/* Business benefits */}

                      <div
                        className="
                          rounded-xl border border-border
                          bg-background-secondary/40
                          p-4
                        "
                      >
                        <h4
                          className="
                            text-xs font-semibold
                            text-foreground
                          "
                        >
                          {copy.benefits}
                        </h4>

                        <ul className="mt-4 space-y-3">
                          {solution.benefits[locale].map(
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
                                  size={13}
                                  className="
                                    mt-1 shrink-0
                                    text-primary-light
                                  "
                                />

                                <span>{benefit}</span>
                              </li>
                            ),
                          )}
                        </ul>
                      </div>

                      {/* Target audience */}

                      <div>
                        <p
                          className="
                            text-[10px] uppercase
                            tracking-wider
                            text-text-muted
                          "
                        >
                          {copy.audience}
                        </p>

                        <p
                          className="
                            mt-2 text-xs leading-6
                            text-text-secondary
                          "
                        >
                          {solution.audience[locale]}
                        </p>
                      </div>

                      {/* Commercial actions */}

                      <div className="flex flex-col gap-3">
                        <Link
                          href={`/${locale}/contact`}
                          className="
                            btn-primary
                            justify-center
                          "
                        >
                          {copy.discuss}

                          <ArrowUpRight size={15} />
                        </Link>

                        <Link
                          href={`/${locale}/estimator`}
                          onClick={(event) =>
                            transferToEstimator(
                              event,
                              solution.id,
                            )
                          }
                          className="
                            btn-secondary
                            justify-center
                          "
                        >
                          <Calculator size={15} />

                          {copy.estimate}
                        </Link>

                        {transferError === solution.id && (
                          <div
                            role="alert"
                            className="
                              rounded-lg border
                              border-amber-500/20
                              bg-amber-500/5
                              p-3
                            "
                          >
                            <p
                              className="
                                text-xs leading-6
                                text-text-secondary
                              "
                            >
                              {copy.transferError}
                            </p>

                            <Link
                              href={`/${locale}/estimator`}
                              className="
                                mt-3 inline-flex
                                items-center gap-2
                                text-xs font-semibold
                                text-primary-light
                                hover:text-foreground
                              "
                            >
                              {copy.openEstimator}

                              <ArrowUpRight size={13} />
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Expand / collapse */}

                <div
                  className="
                    mt-6 border-t border-border
                    pt-5
                  "
                >
                  <button
                    type="button"
                    onClick={() =>
                      toggleSolution(solution.id)
                    }
                    aria-expanded={isExpanded}
                    aria-controls={
                      `solution-details-${solution.id}`
                    }
                    className="
                      group flex w-full items-center
                      justify-between gap-3
                      text-sm font-medium
                      text-primary-light
                      transition-colors
                      hover:text-foreground
                    "
                  >
                    {isExpanded
                      ? copy.close
                      : copy.explore}

                    <ChevronDown
                      size={17}
                      className={`
                        transition-transform
                        duration-300
                        motion-reduce:transition-none

                        ${
                          isExpanded
                            ? 'rotate-180'
                            : ''
                        }
                      `}
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Development scope notice */}

        <p
          className="
            mt-6 max-w-3xl
            text-xs leading-6
            text-text-muted
          "
        >
          {copy.note}
        </p>

        {/* Custom solution CTA */}

        <div
          className="
            relative isolate mt-12
            overflow-hidden rounded-2xl
            border border-border
            bg-surface p-7
            sm:p-10
          "
        >
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -right-24 -top-24 -z-10
              h-72 w-72 rounded-full
              bg-primary/10 blur-[100px]
            "
          />

          <div
            className="
              flex flex-col items-start
              justify-between gap-7
              md:flex-row md:items-center
            "
          >
            <div className="max-w-2xl">
              <div
                className="
                  flex h-12 w-12 items-center
                  justify-center rounded-xl
                  border border-primary/20
                  bg-primary/5
                  text-primary-light
                "
              >
                <BriefcaseBusiness
                  size={24}
                  strokeWidth={1.7}
                />
              </div>

              <h3
                className="
                  mt-5 text-2xl font-semibold
                  tracking-tight text-foreground
                  sm:text-3xl
                "
              >
                {copy.customTitle}
              </h3>

              <p
                className="
                  mt-4 text-sm leading-7
                  text-text-secondary
                "
              >
                {copy.customDescription}
              </p>
            </div>

            <Link
              href={`/${locale}/contact`}
              className="btn-primary shrink-0"
            >
              {copy.customAction}

              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
