'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import Link from 'next/link';

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  Download,
  FileText,
  Info,
  Layers3,
  LockKeyhole,
  RotateCcw,
  Target,
  Wallet,
} from 'lucide-react';

import {
  CURRENCIES,
  CURRENCY_SETTINGS,
  DEFAULT_CURRENCIES,
  PROJECT_TYPES,
  COMPLEXITIES,
  DELIVERY_OPTIONS,
} from '@/lib/estimator/config';

import {
  formatCurrency,
} from '@/lib/estimator/calculate';

import {
  consumeJourney,
  saveJourney,
  clearJourney,
  MAX_INQUIRY_LENGTH,
} from '@/lib/commercial/journey';

import type {
  Currency,
  SupportedLocale,
} from '@/lib/estimator/config';

type LocalizedText = Record<SupportedLocale, string>;

interface Option {
  id: string;
  label: LocalizedText;
}

interface Proposal {
  projectName: string;
  industry: string;
  organization: string;
  objective: string;
  audience: string;
  projectType: string;
  platforms: string[];
  features: string[];
  budget: string;
  currency: Currency;
  timeline: string;
  notes: string;
}

function option(
  id: string,
  en: string,
  ko: string,
  fr: string,
): Option {
  return {
    id,
    label: { en, ko, fr },
  };
}

const industries = [
  option(
    'retail',
    'Retail & Commerce',
    '소매 및 상거래',
    'Commerce',
  ),

  option(
    'food',
    'Food & Restaurant',
    '외식 및 레스토랑',
    'Restauration',
  ),

  option(
    'technology',
    'Technology',
    '기술',
    'Technologie',
  ),

  option(
    'manufacturing',
    'Manufacturing',
    '제조업',
    'Industrie',
  ),

  option(
    'education',
    'Education',
    '교육',
    'Éducation',
  ),

  option(
    'logistics',
    'Logistics',
    '물류',
    'Logistique',
  ),

  option(
    'finance',
    'Financial Services',
    '금융 서비스',
    'Services financiers',
  ),

  option(
    'professional',
    'Professional Services',
    '전문 서비스',
    'Services professionnels',
  ),

  option(
    'other',
    'Other',
    '기타',
    'Autre',
  ),
];

const organizations = [
  option(
    'individual',
    'Individual / Founder',
    '개인 / 창업자',
    'Particulier / Entrepreneur',
  ),

  option(
    'startup',
    'Startup',
    '스타트업',
    'Startup',
  ),

  option(
    'small',
    'Small Business',
    '소규모 기업',
    'Petite entreprise',
  ),

  option(
    'medium',
    'Medium-sized Business',
    '중견기업',
    'Moyenne entreprise',
  ),

  option(
    'enterprise',
    'Enterprise',
    '대기업',
    'Grande entreprise',
  ),

  option(
    'nonprofit',
    'Non-profit Organization',
    '비영리 단체',
    'Organisation à but non lucratif',
  ),
];

const projectTypes = [
  option(
    'ecommerce',
    'E-commerce',
    '전자상거래',
    'E-commerce',
  ),

  option(
    'saas',
    'SaaS Platform',
    'SaaS 플랫폼',
    'Plateforme SaaS',
  ),

  option(
    'erp',
    'ERP / CRM',
    'ERP / CRM',
    'ERP / CRM',
  ),

  option(
    'website',
    'Business Website',
    '기업 웹사이트',
    'Site professionnel',
  ),

  option(
    'webapp',
    'Web Application',
    '웹 애플리케이션',
    'Application web',
  ),

  option(
    'api',
    'Backend & API',
    '백엔드 및 API',
    'Backend et API',
  ),

  option(
    'booking',
    'Booking System',
    '예약 시스템',
    'Système de réservation',
  ),

  option(
    'dashboard',
    'Business Dashboard',
    '비즈니스 대시보드',
    'Tableau de bord',
  ),

  option(
    'automation',
    'Business Automation',
    '비즈니스 자동화',
    'Automatisation',
  ),

  option(
    'custom',
    'Custom Software',
    '맞춤형 소프트웨어',
    'Logiciel sur mesure',
  ),
];

const platforms = [
  option(
    'web',
    'Desktop Web',
    '데스크톱 웹',
    'Web sur ordinateur',
  ),

  option(
    'responsive',
    'Mobile-friendly Web',
    '모바일 반응형 웹',
    'Web responsive',
  ),

  option(
    'backend',
    'Backend Service',
    '백엔드 서비스',
    'Service backend',
  ),

  option(
    'integration',
    'External Integration',
    '외부 시스템 연동',
    'Intégration externe',
  ),

  option(
    'cloud',
    'Cloud Application',
    '클라우드 애플리케이션',
    'Application cloud',
  ),
];

const features = [
  option(
    'authentication',
    'User Authentication',
    '사용자 인증',
    'Authentification',
  ),

  option(
    'admin',
    'Admin Dashboard',
    '관리자 대시보드',
    'Administration',
  ),

  option(
    'payments',
    'Online Payments',
    '온라인 결제',
    'Paiements en ligne',
  ),

  option(
    'notifications',
    'Notifications',
    '알림',
    'Notifications',
  ),

  option(
    'inventory',
    'Inventory Management',
    '재고 관리',
    'Gestion des stocks',
  ),

  option(
    'orders',
    'Order Management',
    '주문 관리',
    'Gestion des commandes',
  ),

  option(
    'booking',
    'Reservations',
    '예약 관리',
    'Réservations',
  ),

  option(
    'analytics',
    'Analytics & Reporting',
    '분석 및 보고서',
    'Analyses et rapports',
  ),

  option(
    'multilingual',
    'Multilingual Support',
    '다국어 지원',
    'Support multilingue',
  ),

  option(
    'realtime',
    'Real-time Updates',
    '실시간 업데이트',
    'Mises à jour en direct',
  ),

  option(
    'permissions',
    'Roles & Permissions',
    '역할 및 권한',
    'Rôles et permissions',
  ),

  option(
    'files',
    'File Management',
    '파일 관리',
    'Gestion des fichiers',
  ),

  option(
    'email',
    'Email Automation',
    '이메일 자동화',
    'Automatisation des e-mails',
  ),

  option(
    'api',
    'External API Integration',
    '외부 API 연동',
    'Intégration API',
  ),

  option(
    'search',
    'Advanced Search',
    '고급 검색',
    'Recherche avancée',
  ),

  option(
    'subscriptions',
    'Subscription Management',
    '구독 관리',
    'Gestion des abonnements',
  ),

  option(
    'export',
    'Data Export',
    '데이터 내보내기',
    'Export des données',
  ),

  option(
    'deployment',
    'Cloud Deployment',
    '클라우드 배포',
    'Déploiement cloud',
  ),

  option(
    'audit-logs',
    'Audit Logs',
    '감사 로그',
    'Journaux d’audit',
  ),
];

const timelines = [
  option(
    'flexible',
    'Flexible / Not decided',
    '유연한 일정 / 미정',
    'Flexible / Non défini',
  ),

  option(
    'two-weeks',
    'Within 2 weeks',
    '2주 이내',
    'Sous 2 semaines',
  ),

  option(
    'one-month',
    'Within 1 month',
    '1개월 이내',
    'Sous 1 mois',
  ),

  option(
    'two-months',
    'Within 2 months',
    '2개월 이내',
    'Sous 2 mois',
  ),

  option(
    'three-months',
    'Within 3 months',
    '3개월 이내',
    'Sous 3 mois',
  ),

  option(
    'long-term',
    'Long-term project',
    '장기 프로젝트',
    'Projet à long terme',
  ),
];

const proposalProjectMapping: Record<string, string> = {
  ecommerce: 'ecommerce',
  saas: 'saas',
  erp: 'erp',
  'web-application': 'webapp',
  'backend-api': 'api',
  booking: 'booking',
  dashboard: 'dashboard',
  custom: 'custom',
};

const proposalFeatureMapping: Record<string, string> = {
  authentication: 'authentication',
  'admin-dashboard': 'admin',
  payments: 'payments',
  notifications: 'notifications',
  'file-management': 'files',
  search: 'search',
  analytics: 'analytics',
  multilingual: 'multilingual',
  'role-management': 'permissions',
  'third-party-api': 'api',
  realtime: 'realtime',
  email: 'email',
  'data-export': 'export',
  deployment: 'deployment',
  'audit-logs': 'audit-logs',
  subscriptions: 'subscriptions',
};

const content = {
  en: {
    welcomeTitle: 'Turn your idea into a project.',

    welcomeDescription:
      'Build a structured project brief by describing your business, objectives and software requirements.',

    before: 'Before you begin',

    notice:
      'This is an interactive planning tool. The generated document is a preliminary project brief, not an official proposal, quotation or contractual agreement.',

    privacy:
      'Your answers stay in this browser session unless you choose to copy, download or share them.',

    sensitive:
      'Please do not enter passwords, payment information or confidential business information.',

    start: 'Start Planning',

    steps: [
      'Business',
      'Objectives',
      'Requirements',
      'Preferences',
      'Project Brief',
    ],

    businessTitle: 'Tell me about your business.',

    businessDescription:
      'Provide some general information about the organization and project.',

    projectName: 'Project name',

    projectPlaceholder: 'e.g. Online retail platform',

    industry: 'Business industry',

    organization: 'Organization type',

    choose: 'Select an option',

    optional: 'Optional',

    required: 'Required',

    objectivesTitle: 'What would you like to achieve?',

    objectivesDescription:
      'Describe the purpose of your project in your own words.',

    objective: 'Business objectives',

    objectivePlaceholder:
      'Describe the problem you want to solve and the results you hope to achieve.',

    audience: 'Target audience',

    audiencePlaceholder:
      'e.g. Retail customers, employees, business administrators...',

    requirementsTitle: 'Define your requirements.',

    requirementsDescription:
      'Choose the application type, platforms and features that best match your idea.',

    projectType: 'Project type',

    platforms: 'Target platforms',

    features: 'Required features',

    preferencesTitle: 'Set your project preferences.',

    preferencesDescription:
      'Specify an optional budget and your preferred development schedule.',

    budget: 'Indicative budget',

    budgetPlaceholder: 'Enter an amount',

    currency: 'Currency',

    timeline: 'Preferred timeline',

    timelineNotice:
      'Your preferred timeline is not a confirmed delivery date.',

    notes: 'Additional requirements',

    notesPlaceholder:
      'Integrations, design preferences or other important details...',

    budgetNotice:
      'This amount represents your own planning budget, not a calculated quotation.',

    resultTitle: 'Your project brief is ready.',

    resultDescription:
      'Review your requirements and download or copy the document for future discussions.',

    summary: 'Preliminary project brief',

    notSpecified: 'Not specified',

    copy: 'Copy Project Brief',

    copied: 'Copied successfully',

    copyError:
      'Copy failed. Please try downloading instead.',

    download: 'Download Project Brief',

    restart: 'Start Over',

    back: 'Previous',

    next: 'Continue',

    generate: 'Generate Project Brief',

    contact: 'Discuss Your Project',

    contactDescription:
      'Ready to discuss your actual project? Contact me separately and share your generated brief if you wish.',

    disclaimer:
      'This document is for preliminary planning only. Final scope, pricing and delivery terms require separate agreement.',
  },

  ko: {
    welcomeTitle: '아이디어를 프로젝트로 만들어 보세요.',

    welcomeDescription:
      '비즈니스, 목표 및 소프트웨어 요구사항을 바탕으로 체계적인 프로젝트 기획서를 작성하세요.',

    before: '시작하기 전에',

    notice:
      '이 도구는 인터랙티브 프로젝트 계획 도구입니다. 생성된 문서는 예비 기획서이며 공식 제안서, 견적서 또는 계약서가 아닙니다.',

    privacy:
      '복사, 다운로드 또는 공유하지 않는 한 입력한 내용은 현재 브라우저 세션에만 유지됩니다.',

    sensitive:
      '비밀번호, 결제 정보 또는 기밀 비즈니스 정보를 입력하지 마세요.',

    start: '프로젝트 계획 시작',

    steps: [
      '비즈니스',
      '목표',
      '요구사항',
      '환경 설정',
      '기획서',
    ],

    businessTitle: '비즈니스에 대해 알려주세요.',

    businessDescription:
      '기업 및 프로젝트에 대한 기본 정보를 입력하세요.',

    projectName: '프로젝트 이름',

    projectPlaceholder: '예: 온라인 쇼핑몰 플랫폼',

    industry: '업종',

    organization: '기업 유형',

    choose: '옵션 선택',

    optional: '선택 사항',

    required: '필수',

    objectivesTitle: '어떤 목표를 달성하고 싶으신가요?',

    objectivesDescription:
      '프로젝트의 목적을 자유롭게 설명해 주세요.',

    objective: '비즈니스 목표',

    objectivePlaceholder:
      '해결하고 싶은 문제와 기대하는 결과를 설명하세요.',

    audience: '대상 사용자',

    audiencePlaceholder:
      '예: 일반 고객, 직원, 관리자 등',

    requirementsTitle: '프로젝트 요구사항을 설정하세요.',

    requirementsDescription:
      '애플리케이션 유형, 플랫폼 및 필요한 기능을 선택하세요.',

    projectType: '프로젝트 유형',

    platforms: '대상 플랫폼',

    features: '필요한 기능',

    preferencesTitle: '프로젝트 환경을 설정하세요.',

    preferencesDescription:
      '예산과 희망 개발 일정을 선택하세요.',

    budget: '예상 예산',

    budgetPlaceholder: '금액 입력',

    currency: '통화',

    timeline: '희망 개발 일정',

    timelineNotice:
      '희망 일정은 확정된 납품 일정이 아닙니다.',

    notes: '추가 요구사항',

    notesPlaceholder:
      '외부 연동, 디자인 선호도 또는 기타 요구사항...',

    budgetNotice:
      '입력한 금액은 고객의 계획 예산이며 공식 견적이 아닙니다.',

    resultTitle: '프로젝트 기획서가 준비되었습니다.',

    resultDescription:
      '요구사항을 검토하고 기획서를 복사하거나 다운로드하세요.',

    summary: '예비 프로젝트 기획서',

    notSpecified: '미지정',

    copy: '기획서 복사',

    copied: '복사 완료',

    copyError:
      '복사하지 못했습니다. 다운로드를 이용해 주세요.',

    download: '기획서 다운로드',

    restart: '다시 시작',

    back: '이전',

    next: '다음',

    generate: '기획서 생성',

    contact: '프로젝트 문의',

    contactDescription:
      '실제 프로젝트에 대해 논의하고 싶으신가요? 별도로 문의하고 필요한 경우 생성된 기획서를 공유해 주세요.',

    disclaimer:
      '이 문서는 예비 계획용입니다. 최종 개발 범위, 가격 및 일정은 별도의 협의가 필요합니다.',
  },

  fr: {
    welcomeTitle: 'Transformez votre idée en projet.',

    welcomeDescription:
      'Créez un cahier des charges préliminaire en définissant votre entreprise, vos objectifs et vos besoins logiciels.',

    before: 'Avant de commencer',

    notice:
      'Cet outil est un assistant de planification. Le document généré est un cahier des charges préliminaire, et non une proposition officielle, un devis ou un contrat.',

    privacy:
      'Vos réponses restent dans cette session de navigation, sauf si vous choisissez de les copier, télécharger ou partager.',

    sensitive:
      'Ne saisissez pas de mots de passe, de données de paiement ou d’informations commerciales confidentielles.',

    start: 'Commencer la planification',

    steps: [
      'Entreprise',
      'Objectifs',
      'Besoins',
      'Préférences',
      'Résumé',
    ],

    businessTitle: 'Parlez-moi de votre entreprise.',

    businessDescription:
      'Indiquez quelques informations générales sur votre organisation et votre projet.',

    projectName: 'Nom du projet',

    projectPlaceholder:
      'Ex. Plateforme de commerce en ligne',

    industry: 'Secteur d’activité',

    organization: 'Type d’organisation',

    choose: 'Sélectionnez une option',

    optional: 'Facultatif',

    required: 'Obligatoire',

    objectivesTitle: 'Quels sont vos objectifs ?',

    objectivesDescription:
      'Décrivez la finalité de votre projet avec vos propres mots.',

    objective: 'Objectifs professionnels',

    objectivePlaceholder:
      'Décrivez le problème à résoudre et les résultats attendus.',

    audience: 'Public cible',

    audiencePlaceholder:
      'Ex. Clients, employés, administrateurs...',

    requirementsTitle: 'Définissez vos besoins.',

    requirementsDescription:
      'Choisissez le type d’application, les plateformes et les fonctionnalités.',

    projectType: 'Type de projet',

    platforms: 'Plateformes cibles',

    features: 'Fonctionnalités nécessaires',

    preferencesTitle: 'Définissez vos préférences.',

    preferencesDescription:
      'Indiquez un budget facultatif et votre délai de développement souhaité.',

    budget: 'Budget indicatif',

    budgetPlaceholder: 'Saisissez un montant',

    currency: 'Devise',

    timeline: 'Délai souhaité',

    timelineNotice:
      'Le délai souhaité ne constitue pas une date de livraison confirmée.',

    notes: 'Besoins supplémentaires',

    notesPlaceholder:
      'Intégrations, préférences graphiques ou autres exigences...',

    budgetNotice:
      'Ce montant représente votre budget prévisionnel, et non un devis calculé.',

    resultTitle: 'Votre cahier des charges est prêt.',

    resultDescription:
      'Vérifiez vos besoins et téléchargez ou copiez le document pour vos prochaines discussions.',

    summary: 'Cahier des charges préliminaire',

    notSpecified: 'Non précisé',

    copy: 'Copier le document',

    copied: 'Document copié',

    copyError:
      'Échec de la copie. Veuillez télécharger le document.',

    download: 'Télécharger le document',

    restart: 'Recommencer',

    back: 'Précédent',

    next: 'Continuer',

    generate: 'Générer le document',

    contact: 'Discuter de votre projet',

    contactDescription:
      'Vous souhaitez discuter de votre projet réel ? Contactez-moi séparément et partagez votre document si vous le souhaitez.',

    disclaimer:
      'Ce document est uniquement destiné à la planification préliminaire. Le périmètre, les prix et les délais nécessitent un accord séparé.',
  },
} as const;

const journeyContent = {
  en: {
    imported: 'Simulation results imported',

    importedDescription:
      'Your previous project configuration, selected features and currency have been imported from the Project Estimator.',

    project: 'Simulated project',

    complexity: 'Simulated complexity',

    delivery: 'Simulated delivery preference',

    budget: 'Simulated budget range',

    duration: 'Simulated duration',

    weeks: 'weeks',

    notice:
      'These are illustrative simulation results, not an official quotation or confirmed customer budget.',

    consultation: 'Continue to Consultation',

    consultationDescription:
      'Transfer your completed project brief to the Consultation Center and prepare your professional inquiry.',

    transferError:
      'Unable to transfer your project brief. You can still copy or download it.',

    tooLong:
      'Your project brief is too long to transfer. Please shorten your requirements or use the download option.',

    remove: 'Remove Simulation Results',
  },

  ko: {
    imported: '시뮬레이션 결과를 가져왔습니다',

    importedDescription:
      '프로젝트 견적 시뮬레이터에서 이전 프로젝트 구성, 선택한 기능 및 통화를 가져왔습니다.',

    project: '시뮬레이션 프로젝트',

    complexity: '프로젝트 복잡도',

    delivery: '개발 일정 옵션',

    budget: '시뮬레이션 예상 비용',

    duration: '예상 개발 기간',

    weeks: '주',

    notice:
      '위 결과는 참고용 시뮬레이션이며 공식 견적 또는 확정된 고객 예산이 아닙니다.',

    consultation: '상담 센터로 이동',

    consultationDescription:
      '작성한 프로젝트 기획서를 상담 센터로 전달하고 문의 메시지를 준비하세요.',

    transferError:
      '기획서를 전달하지 못했습니다. 복사하거나 다운로드할 수 있습니다.',

    tooLong:
      '기획서가 너무 깁니다. 요구사항을 줄이거나 다운로드 기능을 이용해 주세요.',

    remove: '시뮬레이션 결과 제거',
  },

  fr: {
    imported: 'Résultats de simulation importés',

    importedDescription:
      'Votre configuration, vos fonctionnalités et votre devise ont été importées depuis l’estimateur de projet.',

    project: 'Projet simulé',

    complexity: 'Complexité simulée',

    delivery: 'Préférence de livraison simulée',

    budget: 'Fourchette budgétaire simulée',

    duration: 'Durée simulée',

    weeks: 'semaines',

    notice:
      'Ces résultats sont indicatifs et ne constituent ni un devis officiel ni un budget client confirmé.',

    consultation: 'Continuer vers la consultation',

    consultationDescription:
      'Transférez votre cahier des charges vers le centre de consultation afin de préparer votre demande professionnelle.',

    transferError:
      'Impossible de transférer votre document. Vous pouvez toujours le copier ou le télécharger.',

    tooLong:
      'Votre document est trop long pour être transféré. Réduisez vos exigences ou utilisez le téléchargement.',

    remove: 'Supprimer les résultats de simulation',
  },
} as const;

const fieldClass = `
  w-full rounded-xl border border-border
  bg-background-secondary/40 px-4 py-3.5
  text-sm text-foreground outline-none
  transition-colors
  placeholder:text-text-muted
  focus:border-primary/60
`;

function createProposal(
  locale: SupportedLocale,
): Proposal {
  return {
    projectName: '',
    industry: '',
    organization: '',
    objective: '',
    audience: '',
    projectType: '',
    platforms: [],
    features: [],
    budget: '',
    currency: DEFAULT_CURRENCIES[locale],
    timeline: 'flexible',
    notes: '',
  };
}

function getLabel(
  options: Option[],
  id: string,
  locale: SupportedLocale,
  fallback: string,
): string {
  return (
    options.find(
      (item) => item.id === id,
    )?.label[locale] ?? fallback
  );
}

function SelectField({
  id,
  label,
  value,
  options,
  locale,
  placeholder,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  options: Option[];
  locale: SupportedLocale;
  placeholder: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="
          mb-3 block text-sm
          font-medium text-foreground
        "
      >
        {label}
      </label>

      <select
        id={id}
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        className={fieldClass}
      >
        <option value="">
          {placeholder}
        </option>

        {options.map((item) => (
          <option
            key={item.id}
            value={item.id}
          >
            {item.label[locale]}
          </option>
        ))}
      </select>
    </div>
  );
}

function OptionGrid({
  options,
  selected,
  locale,
  onToggle,
}: {
  options: Option[];
  selected: string[];
  locale: SupportedLocale;
  onToggle: (id: string) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {options.map((item) => {
        const active = selected.includes(
          item.id,
        );

        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={active}
            onClick={() => onToggle(item.id)}
            className={`
              flex items-center
              justify-between gap-3
              rounded-xl border p-4
              text-left text-xs leading-6
              transition-colors

              ${
                active
                  ? 'border-primary/50 bg-primary/5 text-foreground'
                  : 'border-border bg-surface text-text-secondary hover:border-primary/30'
              }
            `}
          >
            {item.label[locale]}

            <span
              className={`
                flex h-5 w-5 shrink-0
                items-center justify-center
                rounded-md border

                ${
                  active
                    ? 'border-primary bg-primary text-white'
                    : 'border-border'
                }
              `}
            >
              {active && (
                <Check size={13} />
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default function ProposalBuilder() {
  const currentLocale = useLocale();

  const locale: SupportedLocale =
    currentLocale === 'ko' ||
    currentLocale === 'fr'
      ? currentLocale
      : 'en';

  const router = useRouter();

  const t = content[locale];

  const journey = journeyContent[locale];

  const [started, setStarted] =
    useState(false);

  const [step, setStep] =
    useState(0);

  const [proposal, setProposal] =
    useState<Proposal>(
      () => createProposal(locale),
    );

  const [copyStatus, setCopyStatus] =
    useState<
      'idle' | 'success' | 'error'
    >('idle');

  const [transferError, setTransferError] =
    useState<
      'idle' | 'storage' | 'length'
    >('idle');

  const [importedSimulation, setImportedSimulation] =
    useState<string>('');

  const headingRef =
    useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (started) {
      headingRef.current?.focus();
    }
  }, [started, step]);

  function startPlanning() {
    const transferred =
      consumeJourney('proposal');

    if (transferred) {
      const input = transferred.input;

      const selectedProject =
        PROJECT_TYPES.find(
          (item) =>
            item.id === input.projectType,
        );

      const selectedComplexity =
        COMPLEXITIES.find(
          (item) =>
            item.id === input.complexity,
        );

      const selectedDelivery =
        DELIVERY_OPTIONS.find(
          (item) =>
            item.id === input.delivery,
        );

      const mappedProjectType =
        proposalProjectMapping[
          input.projectType
        ] ?? 'custom';

      const importedFeatures = [
        ...new Set(
          input.features
            .map(
              (id) =>
                proposalFeatureMapping[id],
            )
            .filter(
              (id): id is string =>
                typeof id === 'string' &&
                features.some(
                  (feature) =>
                    feature.id === id,
                ),
            ),
        ),
      ];

      const minimumPrice =
        formatCurrency(
          transferred.minimumPrice,
          input.currency,
          locale,
        );

      const maximumPrice =
        formatCurrency(
          transferred.maximumPrice,
          input.currency,
          locale,
        );

      const projectLabel =
        selectedProject?.title[locale] ??
        input.projectType;

      const complexityLabel =
        selectedComplexity?.title[locale] ??
        input.complexity;

      const deliveryLabel =
        selectedDelivery?.title[locale] ??
        input.delivery;

      const simulationSummary = [
        journey.imported,

        '',

        `${journey.project}: ${projectLabel}`,

        `${journey.complexity}: ${complexityLabel}`,

        `${journey.delivery}: ${deliveryLabel}`,

        `${journey.budget}: ${minimumPrice} – ${maximumPrice} (${input.currency})`,

        `${journey.duration}: ${transferred.minimumWeeks}–${transferred.maximumWeeks} ${journey.weeks}`,

        '',

        journey.notice,
      ].join('\n');

      setImportedSimulation(
        simulationSummary,
      );

      setProposal({
        ...createProposal(locale),

        projectName: projectLabel.slice(0, 100),

        projectType: mappedProjectType,

        features: importedFeatures,

        currency: input.currency,
      });
    } else {
      setImportedSimulation('');
    }

    setTransferError('idle');

    setCopyStatus('idle');

    setStep(0);

    setStarted(true);
  }

  function removeImportedSimulation() {
    setImportedSimulation('');

    setCopyStatus('idle');

    setTransferError('idle');
  }

  function updateField<K extends keyof Proposal>(
    field: K,
    value: Proposal[K],
  ) {
    setProposal((previous) => ({
      ...previous,

      [field]: value,
    }));

    setCopyStatus('idle');

    setTransferError('idle');
  }

  function toggleOption(
    field: 'platforms' | 'features',
    id: string,
  ) {
    setProposal((previous) => ({
      ...previous,

      [field]: previous[field].includes(id)
        ? previous[field].filter(
            (item) => item !== id,
          )
        : [...previous[field], id],
    }));

    setCopyStatus('idle');

    setTransferError('idle');
  }

  function reset() {
    clearJourney('proposal');

    setProposal(
      createProposal(locale),
    );

    setImportedSimulation('');

    setStep(0);

    setStarted(false);

    setCopyStatus('idle');

    setTransferError('idle');
  }

  function goToStep(next: number) {
    setStep(
      Math.max(
        0,
        Math.min(4, next),
      ),
    );

    setCopyStatus('idle');

    setTransferError('idle');
  }

  const validBudget =
    proposal.budget.trim() === '' ||
    (
      Number.isFinite(
        Number(proposal.budget),
      ) &&
      Number(proposal.budget) > 0 &&
      Number(proposal.budget) <=
        Number.MAX_SAFE_INTEGER
    );

  const canContinue =
    step === 0
      ? (
          proposal.projectName.trim().length > 0 &&
          proposal.industry !== '' &&
          proposal.organization !== ''
        )
      : step === 1
        ? proposal.objective.trim().length > 0
        : step === 2
          ? proposal.projectType !== ''
          : step === 3
            ? validBudget
            : true;

  const summaryFields = [
    {
      label: t.projectName,

      value: proposal.projectName.trim(),
    },

    {
      label: t.industry,

      value: getLabel(
        industries,
        proposal.industry,
        locale,
        t.notSpecified,
      ),
    },

    {
      label: t.organization,

      value: getLabel(
        organizations,
        proposal.organization,
        locale,
        t.notSpecified,
      ),
    },

    {
      label: t.objective,

      value: proposal.objective.trim(),
    },

    {
      label: t.audience,

      value: proposal.audience.trim(),
    },

    {
      label: t.projectType,

      value: getLabel(
        projectTypes,
        proposal.projectType,
        locale,
        t.notSpecified,
      ),
    },

    {
      label: t.platforms,

      value: platforms
        .filter(
          (item) =>
            proposal.platforms.includes(
              item.id,
            ),
        )
        .map(
          (item) =>
            item.label[locale],
        )
        .join(', '),
    },

    {
      label: t.features,

      value: features
        .filter(
          (item) =>
            proposal.features.includes(
              item.id,
            ),
        )
        .map(
          (item) =>
            `• ${item.label[locale]}`,
        )
        .join('\n'),
    },

    {
      label: t.budget,

      value:
        proposal.budget.trim() !== '' &&
        validBudget
          ? `${formatCurrency(
              Number(proposal.budget),
              proposal.currency,
              locale,
            )} (${proposal.currency})`
          : t.notSpecified,
    },

    {
      label: t.timeline,

      value: getLabel(
        timelines,
        proposal.timeline,
        locale,
        t.notSpecified,
      ),
    },

    {
      label: t.notes,

      value: proposal.notes.trim(),
    },

    ...(importedSimulation
      ? [
          {
            label: journey.imported,

            value: importedSimulation,
          },
        ]
      : []),
  ];

  const summary = [
    t.summary.toUpperCase(),

    '',

    '────────────────────────────────',

    '',

    ...summaryFields.flatMap(
      (item) => [
        item.label,

        item.value || t.notSpecified,

        '',
      ],
    ),

    '────────────────────────────────',

    '',

    t.disclaimer,

    '',

    t.budgetNotice,

    t.timelineNotice,
  ].join('\n');

  function continueToConsultation() {
    if (
      summary.length > MAX_INQUIRY_LENGTH
    ) {
      setTransferError('length');

      return;
    }

    const saved = saveJourney('inquiry', {
      source: 'project-proposal',

      locale,

      message: summary,
    });

    if (!saved) {
      setTransferError('storage');

      return;
    }

    setTransferError('idle');

    router.push(
      `/${locale}#consultation`,
    );
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(
        summary,
      );

      setCopyStatus('success');
    } catch {
      setCopyStatus('error');
    }
  }

  function downloadSummary() {
    const blob = new Blob(
      ['\uFEFF', summary],
      {
        type: 'text/plain;charset=utf-8',
      },
    );

    const url =
      URL.createObjectURL(blob);

    const filename =
      proposal.projectName
        .trim()
        .replace(
          /[<>:"/\\|?*\u0000-\u001F]/g,
          '-',
        )
        .slice(0, 80) || 'project';

    const link =
      document.createElement('a');

    link.href = url;

    link.download =
      `${filename}-brief.txt`;

    document.body.appendChild(link);

    link.click();

    link.remove();

    window.setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  const titles = [
    t.businessTitle,
    t.objectivesTitle,
    t.requirementsTitle,
    t.preferencesTitle,
    t.resultTitle,
  ];

  const descriptions = [
    t.businessDescription,
    t.objectivesDescription,
    t.requirementsDescription,
    t.preferencesDescription,
    t.resultDescription,
  ];

  const stepIcons = [
    Building2,
    Target,
    Layers3,
    Wallet,
    FileText,
  ];

  return (
    <div className="proposal-builder">
      <style>{`
        @keyframes proposal-builder-enter {
          from {
            opacity: 0;
            transform: translateY(12px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes proposal-builder-orbit {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        .proposal-builder-step {
          animation:
            proposal-builder-enter
            350ms ease-out both;
        }

        .proposal-builder-orbit {
          animation:
            proposal-builder-orbit
            14s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .proposal-builder-step,
          .proposal-builder-orbit {
            animation: none;
          }
        }
      `}</style>

      {!started ? (
        <section
          className="
            proposal-builder-step
            relative isolate overflow-hidden
            rounded-3xl border border-border
            bg-surface p-7
            sm:px-12 sm:py-16
          "
        >
          <div
            aria-hidden="true"
            className="
              absolute -right-32 -top-32
              -z-10 h-96 w-96
              rounded-full bg-primary/10
              blur-[120px]
            "
          />

          <div className="mx-auto max-w-3xl text-center">
            <div
              aria-hidden="true"
              className="
                relative mx-auto mb-9
                flex h-36 w-36
                items-center justify-center
              "
            >
              <div
                className="
                  proposal-builder-orbit
                  absolute inset-0
                  rounded-full border
                  border-dashed border-primary/30
                "
              >
                <span
                  className="
                    absolute left-1/2 top-0
                    h-2 w-2 rounded-full
                    bg-primary
                  "
                />
              </div>

              <div
                className="
                  absolute inset-4 rounded-full
                  border border-primary/15
                "
              />

              <div
                className="
                  relative flex h-20 w-20
                  items-center justify-center
                  rounded-2xl border
                  border-primary/20
                  bg-primary/10
                  text-primary-light
                "
              >
                <ClipboardList
                  size={36}
                  strokeWidth={1.5}
                />
              </div>
            </div>

            <h2
              className="
                text-3xl font-bold tracking-tight
                text-foreground sm:text-5xl
              "
            >
              {t.welcomeTitle}
            </h2>

            <p
              className="
                mt-5 text-sm leading-8
                text-text-secondary
                sm:text-base
              "
            >
              {t.welcomeDescription}
            </p>

            <div
              className="
                mt-8 rounded-2xl
                border border-amber-500/25
                bg-amber-500/5 p-5
                text-left sm:p-6
              "
            >
              <div className="flex items-start gap-3">
                <Info
                  size={22}
                  className="
                    mt-1 shrink-0
                    text-amber-500
                  "
                />

                <div>
                  <h3 className="font-semibold text-foreground">
                    {t.before}
                  </h3>

                  <p
                    className="
                      mt-3 text-sm leading-7
                      text-text-secondary
                    "
                  >
                    {t.notice}
                  </p>

                  <p
                    className="
                      mt-3 text-xs leading-6
                      text-text-muted
                    "
                  >
                    {t.sensitive}
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={startPlanning}
              className="btn-primary mt-8"
            >
              {t.start}

              <ArrowRight size={17} />
            </button>

            <div
              className="
                mt-6 flex items-center
                justify-center gap-2
              "
            >
              <LockKeyhole
                size={15}
                className="
                  shrink-0 text-success
                "
              />

              <p
                className="
                  text-xs leading-6
                  text-text-muted
                "
              >
                {t.privacy}
              </p>
            </div>
          </div>
        </section>
      ) : (
        <div className="space-y-6">
          {/* Persistent planning notice */}

          <div
            className="
              flex items-start gap-3
              rounded-xl border
              border-amber-500/20
              bg-amber-500/5 p-4
            "
          >
            <Info
              size={17}
              className="
                mt-1 shrink-0
                text-amber-500
              "
            />

            <p
              className="
                text-xs leading-6
                text-text-secondary
              "
            >
              {t.notice}
            </p>
          </div>

          {/* Imported project configuration */}

          {importedSimulation && (
            <div
              role="status"
              className="
                rounded-2xl border
                border-success/20
                bg-success/5 p-5
              "
            >
              <div
                className="
                  flex flex-col items-start
                  justify-between gap-4
                  sm:flex-row sm:items-center
                "
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    size={22}
                    className="
                      mt-0.5 shrink-0
                      text-success
                    "
                  />

                  <div className="min-w-0">
                    <h3
                      className="
                        text-sm font-semibold
                        text-foreground
                      "
                    >
                      {journey.imported}
                    </h3>

                    <p
                      className="
                        mt-2 text-xs leading-6
                        text-text-secondary
                      "
                    >
                      {journey.importedDescription}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={removeImportedSimulation}
                  className="
                    shrink-0 text-xs
                    text-text-muted
                    transition-colors
                    hover:text-foreground
                  "
                >
                  {journey.remove}
                </button>
              </div>
            </div>
          )}

          {/* Progress */}

          <div
            className="
              rounded-2xl border
              border-border bg-surface p-5
            "
          >
            <div className="grid grid-cols-5 gap-2">
              {t.steps.map((title, index) => {
                const Icon = stepIcons[index];

                return (
                  <button
                    key={title}
                    type="button"
                    disabled={index > step}
                    onClick={() =>
                      goToStep(index)
                    }
                    aria-current={
                      index === step
                        ? 'step'
                        : undefined
                    }
                    className="
                      flex min-w-0 flex-col
                      items-center gap-3
                    "
                  >
                    <span
                      className={`
                        flex h-10 w-10
                        items-center
                        justify-center
                        rounded-xl border

                        ${
                          index === step
                            ? 'border-primary/40 bg-primary/10 text-primary-light'
                            : index < step
                              ? 'border-success/25 bg-success/5 text-success'
                              : 'border-border text-text-muted'
                        }
                      `}
                    >
                      {index < step ? (
                        <Check size={19} />
                      ) : (
                        <Icon size={19} />
                      )}
                    </span>

                    <span
                      className={`
                        text-center
                        text-[10px] sm:text-xs

                        ${
                          index === step
                            ? 'font-semibold text-foreground'
                            : 'text-text-muted'
                        }
                      `}
                    >
                      {title}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              className="
                mt-5 h-1 overflow-hidden
                rounded-full bg-border
              "
            >
              <div
                style={{
                  width: `${(step + 1) * 20}%`,
                }}
                className="
                  h-full rounded-full
                  bg-linear-to-r
                  from-primary to-accent
                  transition-all duration-500
                  motion-reduce:transition-none
                "
              />
            </div>
          </div>

          {/* Main workspace */}

          <div
            className="
              rounded-2xl border border-border
              bg-surface p-6 sm:p-10
            "
          >
            <div
              key={step}
              className="proposal-builder-step"
            >
              <header className="mb-8">
                <p className="font-mono text-xs text-primary-light">
                  {String(step + 1).padStart(
                    2,
                    '0',
                  )}
                  {' / 05'}
                </p>

                <h2
                  ref={headingRef}
                  tabIndex={-1}
                  className="
                    mt-4 text-2xl font-bold
                    tracking-tight
                    text-foreground
                    outline-none
                    sm:text-3xl
                  "
                >
                  {titles[step]}
                </h2>

                <p
                  className="
                    mt-3 text-sm leading-7
                    text-text-secondary
                  "
                >
                  {descriptions[step]}
                </p>
              </header>

              {/* STEP 1 — Business information */}

              {step === 0 && (
                <div className="space-y-6">
                  <div>
                    <label
                      htmlFor="proposal-name"
                      className="
                        mb-3 block text-sm
                        font-medium
                        text-foreground
                      "
                    >
                      {t.projectName}

                      <span
                        className="
                          ml-2 text-xs
                          text-text-muted
                        "
                      >
                        ({t.required})
                      </span>
                    </label>

                    <input
                      id="proposal-name"
                      type="text"
                      required
                      maxLength={100}
                      value={proposal.projectName}
                      placeholder={
                        t.projectPlaceholder
                      }
                      onChange={(event) =>
                        updateField(
                          'projectName',
                          event.target.value,
                        )
                      }
                      className={fieldClass}
                    />
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <SelectField
                      id="proposal-industry"
                      label={t.industry}
                      value={proposal.industry}
                      options={industries}
                      locale={locale}
                      placeholder={t.choose}
                      onChange={(value) =>
                        updateField(
                          'industry',
                          value,
                        )
                      }
                    />

                    <SelectField
                      id="proposal-organization"
                      label={t.organization}
                      value={
                        proposal.organization
                      }
                      options={organizations}
                      locale={locale}
                      placeholder={t.choose}
                      onChange={(value) =>
                        updateField(
                          'organization',
                          value,
                        )
                      }
                    />
                  </div>
                </div>
              )}

              {/* STEP 2 — Objectives */}

              {step === 1 && (
                <div className="space-y-7">
                  <div>
                    <label
                      htmlFor="proposal-objective"
                      className="
                        mb-3 block text-sm
                        font-medium
                        text-foreground
                      "
                    >
                      {t.objective}

                      <span
                        className="
                          ml-2 text-xs
                          text-text-muted
                        "
                      >
                        ({t.required})
                      </span>
                    </label>

                    <textarea
                      id="proposal-objective"
                      required
                      rows={6}
                      maxLength={2000}
                      value={proposal.objective}
                      placeholder={
                        t.objectivePlaceholder
                      }
                      onChange={(event) =>
                        updateField(
                          'objective',
                          event.target.value,
                        )
                      }
                      className={
                        `${fieldClass} resize-y`
                      }
                    />

                    <p
                      className="
                        mt-2 text-right
                        font-mono text-[10px]
                        text-text-muted
                      "
                    >
                      {proposal.objective.length}
                      {' / 2000'}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="proposal-audience"
                      className="
                        mb-3 block text-sm
                        font-medium
                        text-foreground
                      "
                    >
                      {t.audience}

                      <span
                        className="
                          ml-2 text-xs
                          text-text-muted
                        "
                      >
                        ({t.optional})
                      </span>
                    </label>

                    <textarea
                      id="proposal-audience"
                      rows={4}
                      maxLength={1000}
                      value={proposal.audience}
                      placeholder={
                        t.audiencePlaceholder
                      }
                      onChange={(event) =>
                        updateField(
                          'audience',
                          event.target.value,
                        )
                      }
                      className={
                        `${fieldClass} resize-y`
                      }
                    />
                  </div>
                </div>
              )}

              {/* STEP 3 — Requirements */}

              {step === 2 && (
                <div className="space-y-8">
                  <SelectField
                    id="proposal-type"
                    label={t.projectType}
                    value={proposal.projectType}
                    options={projectTypes}
                    locale={locale}
                    placeholder={t.choose}
                    onChange={(value) =>
                      updateField(
                        'projectType',
                        value,
                      )
                    }
                  />

                  <section>
                    <h3
                      className="
                        mb-4 text-sm
                        font-semibold
                        text-foreground
                      "
                    >
                      {t.platforms}
                    </h3>

                    <OptionGrid
                      options={platforms}
                      selected={proposal.platforms}
                      locale={locale}
                      onToggle={(id) =>
                        toggleOption(
                          'platforms',
                          id,
                        )
                      }
                    />
                  </section>

                  <section>
                    <div
                      className="
                        mb-4 flex items-center
                        justify-between
                      "
                    >
                      <h3
                        className="
                          text-sm font-semibold
                          text-foreground
                        "
                      >
                        {t.features}
                      </h3>

                      <span
                        className="
                          font-mono text-xs
                          text-primary-light
                        "
                      >
                        {proposal.features.length}
                        {' / '}
                        {features.length}
                      </span>
                    </div>

                    <OptionGrid
                      options={features}
                      selected={proposal.features}
                      locale={locale}
                      onToggle={(id) =>
                        toggleOption(
                          'features',
                          id,
                        )
                      }
                    />
                  </section>
                </div>
              )}

              {/* STEP 4 — Preferences */}

              {step === 3 && (
                <div className="space-y-7">
                  {importedSimulation && (
                    <div
                      className="
                        rounded-xl border
                        border-primary/20
                        bg-primary/5 p-5
                      "
                    >
                      <div className="flex items-start gap-3">
                        <ClipboardList
                          size={21}
                          className="
                            mt-0.5 shrink-0
                            text-primary-light
                          "
                        />

                        <div className="min-w-0">
                          <h3
                            className="
                              text-sm font-semibold
                              text-foreground
                            "
                          >
                            {journey.imported}
                          </h3>

                          <p
                            className="
                              mt-4 whitespace-pre-wrap
                              break-words text-xs
                              leading-7
                              text-text-secondary
                            "
                          >
                            {importedSimulation}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="proposal-budget"
                        className="
                          mb-3 block text-sm
                          font-medium
                          text-foreground
                        "
                      >
                        {t.budget}

                        <span
                          className="
                            ml-2 text-xs
                            text-text-muted
                          "
                        >
                          ({t.optional})
                        </span>
                      </label>

                      <input
                        id="proposal-budget"
                        type="number"
                        min={1}
                        max={Number.MAX_SAFE_INTEGER}
                        value={proposal.budget}
                        placeholder={
                          t.budgetPlaceholder
                        }
                        onChange={(event) =>
                          updateField(
                            'budget',
                            event.target.value,
                          )
                        }
                        className={fieldClass}
                        aria-invalid={!validBudget}
                      />

                      <p
                        className="
                          mt-2 text-xs leading-6
                          text-text-muted
                        "
                      >
                        {t.budgetNotice}
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="proposal-currency"
                        className="
                          mb-3 block text-sm
                          font-medium
                          text-foreground
                        "
                      >
                        {t.currency}
                      </label>

                      <select
                        id="proposal-currency"
                        value={proposal.currency}
                        onChange={(event) =>
                          updateField(
                            'currency',
                            event.target.value as Currency,
                          )
                        }
                        className={fieldClass}
                      >
                        {CURRENCIES.map(
                          (currency) => (
                            <option
                              key={currency}
                              value={currency}
                            >
                              {currency}
                              {' — '}
                              {CURRENCY_SETTINGS[currency].name}
                            </option>
                          ),
                        )}
                      </select>
                    </div>
                  </div>

                  <SelectField
                    id="proposal-timeline"
                    label={t.timeline}
                    value={proposal.timeline}
                    options={timelines}
                    locale={locale}
                    placeholder={t.choose}
                    onChange={(value) =>
                      updateField(
                        'timeline',
                        value,
                      )
                    }
                  />

                  <p
                    className="
                      text-xs leading-6
                      text-text-muted
                    "
                  >
                    {t.timelineNotice}
                  </p>

                  <div>
                    <label
                      htmlFor="proposal-notes"
                      className="
                        mb-3 block text-sm
                        font-medium
                        text-foreground
                      "
                    >
                      {t.notes}

                      <span
                        className="
                          ml-2 text-xs
                          text-text-muted
                        "
                      >
                        ({t.optional})
                      </span>
                    </label>

                    <textarea
                      id="proposal-notes"
                      rows={6}
                      maxLength={2000}
                      value={proposal.notes}
                      placeholder={
                        t.notesPlaceholder
                      }
                      onChange={(event) =>
                        updateField(
                          'notes',
                          event.target.value,
                        )
                      }
                      className={
                        `${fieldClass} resize-y`
                      }
                    />

                    <p
                      className="
                        mt-2 text-right
                        font-mono text-[10px]
                        text-text-muted
                      "
                    >
                      {proposal.notes.length}
                      {' / 2000'}
                    </p>
                  </div>
                </div>
              )}

              {/* STEP 5 — Generated project brief */}

              {step === 4 && (
                <div className="space-y-7">
                  <div
                    className="
                      flex items-center gap-3
                      rounded-xl border
                      border-success/20
                      bg-success/5 p-4
                    "
                  >
                    <CheckCircle2
                      size={25}
                      className="
                        shrink-0 text-success
                      "
                    />

                    <p
                      className="
                        text-sm font-medium
                        text-foreground
                      "
                    >
                      {t.resultTitle}
                    </p>
                  </div>

                  <article
                    className="
                      overflow-hidden rounded-2xl
                      border border-border
                      bg-background
                    "
                  >
                    <header
                      className="
                        border-b border-border
                        p-6
                      "
                    >
                      <div className="flex items-center gap-3">
                        <FileText
                          size={23}
                          className="text-primary-light"
                        />

                        <p
                          className="
                            text-xs font-medium
                            text-text-muted
                          "
                        >
                          {t.summary}
                        </p>
                      </div>

                      <h3
                        className="
                          mt-5 break-words
                          text-2xl font-bold
                          text-foreground
                        "
                      >
                        {proposal.projectName}
                      </h3>
                    </header>

                    <dl className="divide-y divide-border">
                      {summaryFields.map(
                        (item, index) => (
                          <div
                            key={`${index}-${item.label}`}
                            className="
                              grid gap-3 p-5
                              sm:grid-cols-[180px_minmax(0,1fr)]
                            "
                          >
                            <dt
                              className="
                                text-xs font-medium
                                text-text-muted
                              "
                            >
                              {item.label}
                            </dt>

                            <dd
                              className="
                                min-w-0
                                whitespace-pre-wrap
                                break-words
                                text-sm leading-7
                                text-foreground
                              "
                            >
                              {
                                item.value ||
                                t.notSpecified
                              }
                            </dd>
                          </div>
                        ),
                      )}
                    </dl>

                    <footer
                      className="
                        border-t border-border
                        p-5
                      "
                    >
                      <p
                        className="
                          text-xs leading-6
                          text-text-muted
                        "
                      >
                        {t.disclaimer}
                      </p>
                    </footer>
                  </article>

                  {/* Connected Client Journey */}

                  <div
                    className="
                      rounded-2xl border
                      border-primary/20
                      bg-primary/5 p-5
                      sm:p-6
                    "
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="
                          flex h-12 w-12
                          shrink-0 items-center
                          justify-center
                          rounded-xl border
                          border-primary/20
                          bg-primary/10
                          text-primary-light
                        "
                      >
                        <ClipboardList size={24} />
                      </div>

                      <div className="min-w-0">
                        <h3
                          className="
                            text-sm font-semibold
                            text-foreground
                          "
                        >
                          {journey.consultation}
                        </h3>

                        <p
                          className="
                            mt-3 text-xs
                            leading-7
                            text-text-secondary
                          "
                        >
                          {
                            journey.consultationDescription
                          }
                        </p>

                        <button
                          type="button"
                          onClick={
                            continueToConsultation
                          }
                          className="
                            btn-primary mt-5
                          "
                        >
                          {journey.consultation}

                          <ArrowRight size={17} />
                        </button>

                        {transferError !== 'idle' && (
                          <p
                            role="alert"
                            className="
                              mt-3 text-xs
                              leading-6 text-danger
                            "
                          >
                            {transferError === 'length'
                              ? journey.tooLong
                              : journey.transferError}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Document actions */}

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={downloadSummary}
                      className="btn-primary"
                    >
                      <Download size={17} />

                      {t.download}
                    </button>

                    <button
                      type="button"
                      onClick={copySummary}
                      className="btn-secondary"
                    >
                      {copyStatus === 'success' ? (
                        <Check size={16} />
                      ) : (
                        <Copy size={16} />
                      )}

                      {copyStatus === 'success'
                        ? t.copied
                        : t.copy}
                    </button>

                    <button
                      type="button"
                      onClick={reset}
                      className="btn-secondary"
                    >
                      <RotateCcw size={16} />

                      {t.restart}
                    </button>
                  </div>

                  {copyStatus === 'error' && (
                    <p
                      role="alert"
                      className="
                        text-xs text-danger
                      "
                    >
                      {t.copyError}
                    </p>
                  )}

                  <div
                    className="
                      rounded-xl border
                      border-primary/15
                      bg-primary/5 p-5
                    "
                  >
                    <p
                      className="
                        text-sm leading-7
                        text-text-secondary
                      "
                    >
                      {t.contactDescription}
                    </p>

                    <Link
                      href={`/${locale}/contact`}
                      className="
                        mt-4 inline-flex
                        items-center gap-2
                        text-sm font-semibold
                        text-primary-light
                        hover:text-foreground
                      "
                    >
                      {t.contact}

                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Navigation */}

            <div
              className="
                mt-9 flex flex-wrap
                items-center justify-between
                gap-3 border-t border-border
                pt-6
              "
            >
              <button
                type="button"
                disabled={step === 0}
                onClick={() =>
                  goToStep(step - 1)
                }
                className="
                  btn-secondary
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
              >
                <ArrowLeft size={16} />

                {t.back}
              </button>

              {step < 4 && (
                <button
                  type="button"
                  disabled={!canContinue}
                  onClick={() => {
                    if (canContinue) {
                      goToStep(step + 1);
                    }
                  }}
                  className="
                    btn-primary
                    disabled:cursor-not-allowed
                    disabled:opacity-40
                  "
                >
                  {step === 3
                    ? t.generate
                    : t.next}

                  <ArrowRight size={17} />
                </button>
              )}
            </div>
          </div>

          <div
            className="
              flex items-start gap-2
              text-xs leading-6
              text-text-muted
            "
          >
            <LockKeyhole
              size={15}
              className="
                mt-1 shrink-0
                text-success
              "
            />

            {t.privacy}
          </div>
        </div>
      )}
    </div>
  );
}
