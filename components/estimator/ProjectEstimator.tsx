'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calculator,
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  Code2,
  Copy,
  Globe2,
  Info,
  Layers3,
  LayoutDashboard,
  LockKeyhole,
  RotateCcw,
  Server,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  Wallet,
} from 'lucide-react';

import {
  PROJECT_TYPES,
  FEATURES,
  COMPLEXITIES,
  DELIVERY_OPTIONS,
  CURRENCY_SETTINGS,
  CURRENCIES,
} from '@/lib/estimator/config';

import {
  calculateEstimate,
  formatCurrency,
  getRecommendedFeatures,
  getDefaultEstimateInput,
} from '@/lib/estimator/calculate';

import {
  consumeJourney,
  saveJourney,
  clearJourney,
} from '@/lib/commercial/journey';

import type {
  Currency,
  ProjectType,
  ProjectFeature,
  SupportedLocale,
} from '@/lib/estimator/config';

import type {
  EstimateInput,
} from '@/lib/estimator/calculate';

const projectIcons = {
  ecommerce: ShoppingCart,
  saas: Layers3,
  erp: Building2,
  'web-application': Globe2,
  'backend-api': Server,
  booking: CalendarDays,
  dashboard: LayoutDashboard,
  custom: Code2,
};

const copy = {
  en: {
    label: 'Interactive project planning',

    welcomeTitle: 'Explore your project possibilities',

    welcomeDescription:
      'Discover how different requirements, features and development scopes can influence the estimated cost of a software project.',

    simulationTitle: 'Before you begin',

    simulationNotice:
      'This tool is a simulation. All prices and timelines are illustrative estimates and do not constitute an official quotation, contract or guaranteed delivery schedule.',

    privacy:
      'No registration. No payment. No personal information collected by this simulator.',

    start: 'Start Simulation',

    steps: [
      'Project',
      'Features',
      'Complexity',
      'Delivery',
      'Estimate',
    ],

    projectTitle: 'What would you like to build?',

    projectDescription:
      'Choose the type of application that best matches your idea.',

    featuresTitle: 'What features do you need?',

    featuresDescription:
      'Select the functionality you would like to include.',

    recommended: 'Recommended',

    selectRecommended: 'Select recommended features',

    clearFeatures: 'Clear selection',

    selected: 'Selected features',

    complexityTitle: 'How complex is your project?',

    complexityDescription:
      'Choose the level of functionality and architecture required.',

    deliveryTitle: 'Choose your delivery preference',

    deliveryDescription:
      'Experiment with different project scheduling preferences.',

    currency: 'Display currency',

    currencyNotice:
      'Currency conversions use fixed illustrative rates, not live exchange rates.',

    preview: 'Live estimate',

    budget: 'Indicative budget',

    duration: 'Estimated duration',

    weeks: 'weeks',

    hours: 'hours',

    effort: 'Estimated effort',

    next: 'Continue',

    back: 'Previous',

    results: 'View Estimate',

    reset: 'Reset',

    restart: 'New Simulation',

    resultTitle: 'Your project estimate',

    resultDescription:
      'Here is an illustrative overview of your selected project configuration.',

    summary: 'Project summary',

    project: 'Project type',

    complexity: 'Complexity',

    delivery: 'Delivery preference',

    breakdown: 'Estimated effort breakdown',

    development: 'Development',

    planning: 'Planning',

    testing: 'Testing & quality assurance',

    contingency: 'Contingency',

    copy: 'Copy Summary',

    copied: 'Summary copied',

    copyError: 'Unable to copy. Please try again.',

    disclaimer:
      'Simulation only. Estimates exclude taxes, hosting, third-party services and ongoing maintenance. Actual costs and timelines depend on detailed project requirements.',

    consultation:
      'Complex or priority projects require additional review before any real quotation or delivery commitment.',

    noFeatures: 'No additional features selected.',

    contact: 'Discuss a real project',

    contactDescription:
      'Have an actual project in mind? Get in touch to discuss your requirements separately.',

    priorityNotice:
      'Priority delivery increases the simulated price but does not guarantee a shorter timeline.',
  },

  ko: {
    label: '인터랙티브 프로젝트 계획',

    welcomeTitle: '프로젝트의 가능성을 탐색하세요',

    welcomeDescription:
      '요구사항, 기능 및 개발 범위에 따라 소프트웨어 프로젝트의 예상 비용이 어떻게 달라지는지 확인하세요.',

    simulationTitle: '시작하기 전에',

    simulationNotice:
      '이 도구는 시뮬레이션입니다. 모든 가격과 일정은 참고용이며 공식 견적, 계약 또는 납품 일정 보장을 의미하지 않습니다.',

    privacy:
      '회원가입 및 결제가 필요하지 않으며 이 시뮬레이터는 개인정보를 수집하지 않습니다.',

    start: '시뮬레이션 시작',

    steps: [
      '프로젝트',
      '기능',
      '복잡도',
      '일정',
      '견적',
    ],

    projectTitle: '어떤 프로젝트를 개발하고 싶으신가요?',

    projectDescription:
      '아이디어에 가장 적합한 애플리케이션 유형을 선택하세요.',

    featuresTitle: '어떤 기능이 필요하신가요?',

    featuresDescription:
      '프로젝트에 포함할 기능을 선택하세요.',

    recommended: '추천',

    selectRecommended: '추천 기능 선택',

    clearFeatures: '선택 초기화',

    selected: '선택한 기능',

    complexityTitle: '프로젝트의 복잡도를 선택하세요',

    complexityDescription:
      '필요한 기능과 아키텍처 수준을 선택하세요.',

    deliveryTitle: '개발 일정 옵션을 선택하세요',

    deliveryDescription:
      '다양한 개발 일정 옵션을 비교해 보세요.',

    currency: '표시 통화',

    currencyNotice:
      '실시간 환율이 아닌 시뮬레이션용 고정 환율을 사용합니다.',

    preview: '실시간 예상 견적',

    budget: '예상 비용',

    duration: '예상 개발 기간',

    weeks: '주',

    hours: '시간',

    effort: '예상 작업 시간',

    next: '다음',

    back: '이전',

    results: '견적 보기',

    reset: '초기화',

    restart: '새 시뮬레이션',

    resultTitle: '프로젝트 예상 견적',

    resultDescription:
      '선택한 프로젝트 구성에 대한 참고용 예상 견적입니다.',

    summary: '프로젝트 요약',

    project: '프로젝트 유형',

    complexity: '복잡도',

    delivery: '개발 일정',

    breakdown: '예상 작업 시간 분석',

    development: '개발',

    planning: '기획',

    testing: '테스트 및 품질 관리',

    contingency: '예비 작업 시간',

    copy: '요약 복사',

    copied: '복사 완료',

    copyError: '복사할 수 없습니다. 다시 시도해 주세요.',

    disclaimer:
      '시뮬레이션 전용입니다. 세금, 호스팅, 외부 서비스 및 유지보수 비용은 포함되지 않습니다. 실제 비용과 일정은 상세 요구사항에 따라 달라집니다.',

    consultation:
      '복잡한 프로젝트 또는 우선 개발은 실제 견적과 일정 확정 전에 추가 검토가 필요합니다.',

    noFeatures: '추가 기능이 선택되지 않았습니다.',

    contact: '실제 프로젝트 문의',

    contactDescription:
      '실제 프로젝트가 있으신가요? 자세한 요구사항은 별도로 문의해 주세요.',

    priorityNotice:
      '우선 개발은 예상 비용을 증가시키지만 더 짧은 개발 기간을 보장하지 않습니다.',
  },

  fr: {
    label: 'Planification interactive de projet',

    welcomeTitle: 'Explorez les possibilités de votre projet',

    welcomeDescription:
      'Découvrez comment les fonctionnalités, les besoins et la complexité influencent le coût estimé d’un projet logiciel.',

    simulationTitle: 'Avant de commencer',

    simulationNotice:
      'Cet outil est une simulation. Les prix et délais sont indicatifs et ne constituent ni un devis officiel, ni un contrat, ni une garantie de livraison.',

    privacy:
      'Aucune inscription, aucun paiement et aucune donnée personnelle collectée par ce simulateur.',

    start: 'Démarrer la simulation',

    steps: [
      'Projet',
      'Fonctions',
      'Complexité',
      'Livraison',
      'Estimation',
    ],

    projectTitle: 'Que souhaitez-vous développer ?',

    projectDescription:
      'Choisissez le type d’application qui correspond à votre idée.',

    featuresTitle: 'Quelles fonctionnalités souhaitez-vous ?',

    featuresDescription:
      'Sélectionnez les fonctionnalités de votre projet.',

    recommended: 'Recommandé',

    selectRecommended: 'Sélectionner les recommandations',

    clearFeatures: 'Effacer la sélection',

    selected: 'Fonctionnalités sélectionnées',

    complexityTitle: 'Quelle est la complexité du projet ?',

    complexityDescription:
      'Choisissez le niveau de fonctionnalités et d’architecture.',

    deliveryTitle: 'Choisissez votre préférence de livraison',

    deliveryDescription:
      'Comparez différentes options de planification.',

    currency: 'Devise d’affichage',

    currencyNotice:
      'Les conversions utilisent des taux indicatifs fixes et non des taux en temps réel.',

    preview: 'Estimation instantanée',

    budget: 'Budget indicatif',

    duration: 'Durée estimée',

    weeks: 'semaines',

    hours: 'heures',

    effort: 'Temps de travail estimé',

    next: 'Continuer',

    back: 'Précédent',

    results: 'Voir l’estimation',

    reset: 'Réinitialiser',

    restart: 'Nouvelle simulation',

    resultTitle: 'Votre estimation de projet',

    resultDescription:
      'Voici une estimation indicative de la configuration sélectionnée.',

    summary: 'Résumé du projet',

    project: 'Type de projet',

    complexity: 'Complexité',

    delivery: 'Préférence de livraison',

    breakdown: 'Répartition du temps de travail',

    development: 'Développement',

    planning: 'Planification',

    testing: 'Tests et assurance qualité',

    contingency: 'Marge de sécurité',

    copy: 'Copier le résumé',

    copied: 'Résumé copié',

    copyError: 'Impossible de copier. Veuillez réessayer.',

    disclaimer:
      'Simulation uniquement. Les taxes, l’hébergement, les services tiers et la maintenance ne sont pas inclus. Les coûts et délais réels dépendent des besoins détaillés.',

    consultation:
      'Les projets complexes ou prioritaires nécessitent une étude complémentaire avant tout devis ou engagement.',

    noFeatures: 'Aucune fonctionnalité supplémentaire sélectionnée.',

    contact: 'Discuter d’un projet réel',

    contactDescription:
      'Vous avez un projet concret ? Contactez-moi pour discuter de vos besoins séparément.',

    priorityNotice:
      'La livraison prioritaire augmente le prix simulé sans garantir un délai plus court.',
  },
};

const journeyCopy = {
  en: {
    action: 'Continue to Project Brief',

    description:
      'Transfer your current project configuration, selected features and simulated budget to the Project Brief Builder.',

    error:
      'Unable to transfer your selection. Please try again.',

    imported: 'Project configuration imported successfully.',
  },

  ko: {
    action: '프로젝트 기획서 작성',

    description:
      '현재 프로젝트 구성, 선택한 기능 및 예상 비용을 프로젝트 기획서 작성 도구로 전달하세요.',

    error:
      '정보를 전달하지 못했습니다. 다시 시도해 주세요.',

    imported: '프로젝트 구성을 가져왔습니다.',
  },

  fr: {
    action: 'Continuer vers le cahier des charges',

    description:
      'Transférez votre configuration, vos fonctionnalités et votre budget simulé vers le créateur de cahier des charges.',

    error:
      'Impossible de transférer votre sélection. Réessayez.',

    imported: 'Configuration du projet importée avec succès.',
  },
} as const;

function resolveLocale(
  locale: string,
): SupportedLocale {
  if (locale === 'ko' || locale === 'fr') {
    return locale;
  }

  return 'en';
}

function SelectionCard({
  selected,
  title,
  description,
  children,
  onClick,
}: {
  selected: boolean;
  title: string;
  description: string;
  children?: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`
        estimator-option group relative
        flex min-w-0 flex-col
        items-start rounded-2xl border
        p-5 text-left

        ${
          selected
            ? 'border-primary/60 bg-primary/5'
            : 'border-border bg-surface hover:border-primary/30'
        }
      `}
    >
      <div className="mb-4 flex w-full items-center justify-between gap-3">
        <div
          className={`
            flex h-11 w-11 items-center
            justify-center rounded-xl

            ${
              selected
                ? 'bg-primary/15 text-primary-light'
                : 'bg-background-secondary text-text-muted'
            }
          `}
        >
          {children ?? <Layers3 size={21} />}
        </div>

        <span
          className={`
            flex h-5 w-5 shrink-0
            items-center justify-center
            rounded-full border

            ${
              selected
                ? 'border-primary bg-primary text-white'
                : 'border-border'
            }
          `}
        >
          {selected && <Check size={12} />}
        </span>
      </div>

      <h3 className="text-sm font-semibold text-foreground">
        {title}
      </h3>

      <p className="mt-2 text-xs leading-6 text-text-secondary">
        {description}
      </p>
    </button>
  );
}

export default function ProjectEstimator() {
  const locale = resolveLocale(useLocale());

  const router = useRouter();

  const t = copy[locale];

  const journey = journeyCopy[locale];

  const [started, setStarted] = useState(false);

  const [step, setStep] = useState(0);

  const [transferError, setTransferError] =
    useState(false);

  const [imported, setImported] =
    useState(false);

  const [input, setInput] =
    useState<EstimateInput>(() =>
      getDefaultEstimateInput(locale),
    );

  const [copyStatus, setCopyStatus] =
    useState<'idle' | 'success' | 'error'>(
      'idle',
    );

  const headingRef =
    useRef<HTMLHeadingElement>(null);

  const estimate = calculateEstimate(input);

  const project = PROJECT_TYPES.find(
    (item) => item.id === input.projectType,
  )!;

  const complexity = COMPLEXITIES.find(
    (item) => item.id === input.complexity,
  )!;

  const delivery = DELIVERY_OPTIONS.find(
    (item) => item.id === input.delivery,
  )!;

  const recommended =
    getRecommendedFeatures(input.projectType);

  const selectedFeatures = FEATURES.filter(
    (feature) =>
      input.features.includes(feature.id),
  );

  const breakdown = [
    {
      title: t.development,
      hours: estimate.breakdown.developmentHours,
      color: '#60a5fa',
    },

    {
      title: t.planning,
      hours: estimate.breakdown.planningHours,
      color: '#a78bfa',
    },

    {
      title: t.testing,
      hours: estimate.breakdown.testingHours,
      color: '#34d399',
    },

    {
      title: t.contingency,
      hours: estimate.breakdown.contingencyHours,
      color: '#fbbf24',
    },
  ];

  useEffect(() => {
    if (started) {
      headingRef.current?.focus();
    }
  }, [step, started]);

  function startSimulation() {
    const transferred = consumeJourney('estimator');

    if (transferred) {
      setInput({
        ...getDefaultEstimateInput(locale),

        projectType: transferred.projectType,

        features: getRecommendedFeatures(
          transferred.projectType,
        ),
      });

      setImported(true);
    } else {
      setImported(false);
    }

    setTransferError(false);

    setCopyStatus('idle');

    setStep(0);

    setStarted(true);
  }

  function continueToProposal() {
    const saved = saveJourney('proposal', {
      input: {
        ...input,
        features: [...input.features],
      },

      locale,

      minimumPrice: estimate.minimumPrice,

      maximumPrice: estimate.maximumPrice,

      minimumWeeks: estimate.minimumWeeks,

      maximumWeeks: estimate.maximumWeeks,
    });

    if (!saved) {
      setTransferError(true);
      return;
    }

    setTransferError(false);

    router.push(`/${locale}/proposal`);
  }

  function selectProject(id: ProjectType) {
    setInput((previous) => ({
      ...previous,

      projectType: id,

      features:
        id === previous.projectType
          ? previous.features
          : [],
    }));

    setImported(false);

    setTransferError(false);

    setCopyStatus('idle');
  }

  function toggleFeature(id: ProjectFeature) {
    setInput((previous) => ({
      ...previous,

      features: previous.features.includes(id)
        ? previous.features.filter(
            (feature) => feature !== id,
          )
        : [...previous.features, id],
    }));

    setCopyStatus('idle');
  }

  function selectRecommended() {
    setInput((previous) => ({
      ...previous,

      features: [
        ...new Set([
          ...previous.features,
          ...recommended,
        ]),
      ],
    }));

    setCopyStatus('idle');
  }

  function clearFeatures() {
    setInput((previous) => ({
      ...previous,
      features: [],
    }));

    setCopyStatus('idle');
  }

  function resetSimulation() {
    clearJourney('estimator');

    setTransferError(false);

    setImported(false);

    setInput(getDefaultEstimateInput(locale));

    setStep(0);

    setCopyStatus('idle');

    setStarted(false);
  }

  function changeCurrency(currency: Currency) {
    setInput((previous) => ({
      ...previous,
      currency,
    }));

    setCopyStatus('idle');

    setTransferError(false);
  }

  function goToStep(nextStep: number) {
    setCopyStatus('idle');

    setTransferError(false);

    setStep(Math.max(0, Math.min(4, nextStep)));
  }

  async function copySummary() {
    const summary = [
      t.resultTitle,

      '',

      `${t.project}: ${project.title[locale]}`,

      `${t.complexity}: ${complexity.title[locale]}`,

      `${t.delivery}: ${delivery.title[locale]}`,

      '',

      `${t.budget}: ${formatCurrency(
        estimate.minimumPrice,
        input.currency,
        locale,
      )} – ${formatCurrency(
        estimate.maximumPrice,
        input.currency,
        locale,
      )}`,

      `${t.duration}: ${estimate.minimumWeeks}–${estimate.maximumWeeks} ${t.weeks}`,

      `${t.effort}: ${estimate.breakdown.totalHours} ${t.hours}`,

      '',

      `${t.selected}:`,

      ...selectedFeatures.map(
        (feature) => `- ${feature.title[locale]}`,
      ),

      '',

      t.currencyNotice,

      '',

      t.disclaimer,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);

      setCopyStatus('success');
    } catch {
      setCopyStatus('error');
    }
  }

  const stepTitles = [
    t.projectTitle,
    t.featuresTitle,
    t.complexityTitle,
    t.deliveryTitle,
    t.resultTitle,
  ];

  const stepDescriptions = [
    t.projectDescription,
    t.featuresDescription,
    t.complexityDescription,
    t.deliveryDescription,
    t.resultDescription,
  ];

  return (
    <div className="estimator-root">
      <style>{`
        .estimator-option {
          transition:
            transform 250ms ease,
            border-color 250ms ease,
            background-color 250ms ease,
            box-shadow 250ms ease;
        }

        .estimator-option:hover {
          transform: translateY(-3px);

          box-shadow:
            0 10px 30px
            rgba(59, 130, 246, 0.06);
        }

        .estimator-option:focus-visible {
          outline: 2px solid var(--primary);
          outline-offset: 3px;
        }

        .estimator-step-enter {
          animation:
            estimator-step-enter
            350ms ease-out both;
        }

        .estimator-orbit {
          animation:
            estimator-orbit
            12s linear infinite;
        }

        .estimator-orbit-reverse {
          animation:
            estimator-orbit
            18s linear infinite reverse;
        }

        .estimator-glow {
          animation:
            estimator-glow
            4s ease-in-out infinite;
        }

        @keyframes estimator-step-enter {
          from {
            opacity: 0;
            transform: translateY(12px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes estimator-orbit {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        @keyframes estimator-glow {
          0%, 100% {
            opacity: 0.35;
            transform: scale(1);
          }

          50% {
            opacity: 0.75;
            transform: scale(1.12);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .estimator-option,
          .estimator-step-enter,
          .estimator-orbit,
          .estimator-orbit-reverse,
          .estimator-glow {
            animation: none;
            transition: none;
          }

          .estimator-option:hover {
            transform: none;
          }
        }
      `}</style>

      {!started ? (
        <section
          className="
            estimator-step-enter
            relative isolate overflow-hidden
            rounded-3xl border border-border
            bg-surface px-6 py-12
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
            {/* Animated introduction */}

            <div
              aria-hidden="true"
              className="
                relative mx-auto mb-10
                flex h-36 w-36
                items-center justify-center
              "
            >
              <div
                className="
                  estimator-glow absolute
                  inset-6 rounded-full
                  bg-primary/20 blur-2xl
                "
              />

              <div
                className="
                  estimator-orbit absolute
                  inset-0 rounded-full
                  border border-dashed
                  border-primary/30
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
                  estimator-orbit-reverse
                  absolute inset-3
                  rounded-full border
                  border-primary/15
                "
              >
                <span
                  className="
                    absolute bottom-0 left-1/2
                    h-2 w-2 rounded-full
                    bg-emerald-400
                  "
                />
              </div>

              <div
                className="
                  relative flex h-20 w-20
                  items-center justify-center
                  rounded-2xl border
                  border-primary/20
                  bg-surface text-primary-light
                "
              >
                <Calculator
                  size={36}
                  strokeWidth={1.5}
                />
              </div>
            </div>

            <span className="section-label">
              {t.label}
            </span>

            <h2
              className="
                mt-5 text-3xl font-bold
                tracking-tight text-foreground
                sm:text-5xl
              "
            >
              {t.welcomeTitle}
            </h2>

            <p
              className="
                mx-auto mt-5 max-w-xl
                text-sm leading-7
                text-text-secondary
                sm:text-base
              "
            >
              {t.welcomeDescription}
            </p>

            {/* Mandatory simulation notice */}

            <div
              className="
                mt-9 rounded-2xl
                border border-amber-500/25
                bg-amber-500/5 p-5
                text-left sm:p-6
              "
            >
              <div className="flex items-start gap-3">
                <Info
                  size={22}
                  className="
                    mt-0.5 shrink-0
                    text-amber-500
                  "
                />

                <div>
                  <h3 className="font-semibold text-foreground">
                    {t.simulationTitle}
                  </h3>

                  <p
                    className="
                      mt-2 text-sm leading-7
                      text-text-secondary
                    "
                  >
                    {t.simulationNotice}
                  </p>

                  <p
                    className="
                      mt-3 text-xs leading-6
                      text-text-muted
                    "
                  >
                    {t.currencyNotice}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={startSimulation}
                className="btn-primary"
              >
                {t.start}

                <ArrowRight size={18} />
              </button>
            </div>

            <div
              className="
                mt-6 flex items-center
                justify-center gap-2
                text-xs leading-6
                text-text-muted
              "
            >
              <ShieldCheck
                size={15}
                className="shrink-0 text-success"
              />

              {t.privacy}
            </div>
          </div>
        </section>
      ) : (
        <div className="space-y-6">
          {/* Persistent simulation notice */}

          <div
            className="
              flex items-start gap-3
              rounded-xl border
              border-amber-500/20
              bg-amber-500/5 p-4
            "
          >
            <Info
              size={18}
              className="
                mt-1 shrink-0
                text-amber-500
              "
            />

            <p className="text-xs leading-6 text-text-secondary">
              {t.simulationNotice}
            </p>
          </div>

          {imported && step === 0 && (
            <div
              role="status"
              className="
                flex items-center gap-3
                rounded-xl border
                border-success/20
                bg-success/5 p-4
              "
            >
              <CheckCircle2
                size={19}
                className="shrink-0 text-success"
              />

              <p className="text-xs text-text-secondary">
                {journey.imported}
              </p>
            </div>
          )}

          {/* Wizard progress */}

          <div
            className="
              rounded-2xl border
              border-border bg-surface
              p-5 sm:p-6
            "
          >
            <div className="grid grid-cols-5 gap-2">
              {t.steps.map((title, index) => (
                <button
                  key={title}
                  type="button"
                  disabled={index > step}
                  onClick={() => goToStep(index)}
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
                      items-center justify-center
                      rounded-xl border
                      text-xs font-semibold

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
                      <Check size={17} />
                    ) : (
                      String(index + 1).padStart(2, '0')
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
              ))}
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

          {/* Main estimator workspace */}

          <div
            className="
              grid items-start gap-6
              lg:grid-cols-[minmax(0,1fr)_340px]
            "
          >
            <section
              className="
                min-w-0 rounded-2xl
                border border-border
                bg-surface p-5 sm:p-8
              "
            >
              <div
                key={step}
                className="estimator-step-enter"
              >
                <header className="mb-8">
                  <p className="font-mono text-xs text-primary-light">
                    {String(step + 1).padStart(2, '0')}
                    {' / 05'}
                  </p>

                  <h2
                    ref={headingRef}
                    tabIndex={-1}
                    className="
                      mt-4 text-2xl font-bold
                      tracking-tight
                      text-foreground
                      outline-none sm:text-3xl
                    "
                  >
                    {stepTitles[step]}
                  </h2>

                  <p
                    className="
                      mt-3 text-sm leading-7
                      text-text-secondary
                    "
                  >
                    {stepDescriptions[step]}
                  </p>
                </header>

                {/* STEP 1 — Project type */}

                {step === 0 && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {PROJECT_TYPES.map((item) => {
                      const Icon =
                        projectIcons[item.id] ??
                        Layers3;

                      return (
                        <SelectionCard
                          key={item.id}
                          selected={
                            input.projectType === item.id
                          }
                          title={item.title[locale]}
                          description={
                            item.description[locale]
                          }
                          onClick={() =>
                            selectProject(item.id)
                          }
                        >
                          <Icon
                            size={23}
                            strokeWidth={1.7}
                          />
                        </SelectionCard>
                      );
                    })}
                  </div>
                )}

                {/* STEP 2 — Features */}

                {step === 1 && (
                  <div className="space-y-6">
                    <div
                      className="
                        flex flex-wrap
                        items-center justify-between
                        gap-3 rounded-xl
                        border border-border
                        bg-background-secondary/30
                        p-4
                      "
                    >
                      <div className="flex items-center gap-2">
                        <SlidersHorizontal
                          size={17}
                          className="text-primary-light"
                        />

                        <span className="text-xs text-text-secondary">
                          {t.selected}
                        </span>

                        <span className="font-mono text-xs font-semibold text-primary-light">
                          {input.features.length}
                          {' / '}
                          {FEATURES.length}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={selectRecommended}
                        className="btn-secondary"
                      >
                        <Sparkles size={15} />

                        {t.selectRecommended}
                      </button>

                      <button
                        type="button"
                        onClick={clearFeatures}
                        className="btn-secondary"
                      >
                        <RotateCcw size={15} />

                        {t.clearFeatures}
                      </button>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {FEATURES.map((feature) => {
                        const selected =
                          input.features.includes(
                            feature.id,
                          );

                        const isRecommended =
                          recommended.includes(
                            feature.id,
                          );

                        return (
                          <button
                            key={feature.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() =>
                              toggleFeature(feature.id)
                            }
                            className={`
                              estimator-option
                              flex min-w-0 flex-col
                              items-start
                              rounded-xl border
                              p-4 text-left

                              ${
                                selected
                                  ? 'border-primary/50 bg-primary/5'
                                  : 'border-border bg-surface'
                              }
                            `}
                          >
                            <div
                              className="
                                flex w-full
                                items-start
                                justify-between
                                gap-3
                              "
                            >
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-foreground">
                                  {feature.title[locale]}
                                </p>

                                {isRecommended && (
                                  <span
                                    className="
                                      mt-2 inline-flex
                                      items-center gap-1
                                      rounded-md
                                      bg-success/5
                                      px-2 py-1
                                      text-[10px]
                                      text-success
                                    "
                                  >
                                    <Sparkles size={11} />

                                    {t.recommended}
                                  </span>
                                )}
                              </div>

                              <span
                                className={`
                                  flex h-5 w-5
                                  shrink-0
                                  items-center
                                  justify-center
                                  rounded-md border

                                  ${
                                    selected
                                      ? 'border-primary bg-primary text-white'
                                      : 'border-border'
                                  }
                                `}
                              >
                                {selected && (
                                  <Check size={13} />
                                )}
                              </span>
                            </div>

                            <p
                              className="
                                mt-3 text-xs
                                leading-6
                                text-text-secondary
                              "
                            >
                              {feature.description[locale]}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 3 — Complexity */}

                {step === 2 && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {COMPLEXITIES.map((item) => (
                      <SelectionCard
                        key={item.id}
                        selected={
                          input.complexity === item.id
                        }
                        title={item.title[locale]}
                        description={
                          item.description[locale]
                        }
                        onClick={() =>
                          setInput((previous) => ({
                            ...previous,
                            complexity: item.id,
                          }))
                        }
                      >
                        <Layers3
                          size={23}
                          strokeWidth={1.7}
                        />
                      </SelectionCard>
                    ))}
                  </div>
                )}

                {/* STEP 4 — Delivery */}

                {step === 3 && (
                  <div className="space-y-4">
                    {DELIVERY_OPTIONS.map((item) => (
                      <SelectionCard
                        key={item.id}
                        selected={
                          input.delivery === item.id
                        }
                        title={item.title[locale]}
                        description={
                          item.description[locale]
                        }
                        onClick={() =>
                          setInput((previous) => ({
                            ...previous,
                            delivery: item.id,
                          }))
                        }
                      >
                        <Clock size={23} />
                      </SelectionCard>
                    ))}

                    {input.delivery === 'priority' && (
                      <p
                        className="
                          rounded-xl border
                          border-amber-500/20
                          bg-amber-500/5 p-4
                          text-xs leading-6
                          text-text-secondary
                        "
                      >
                        {t.priorityNotice}
                      </p>
                    )}
                  </div>
                )}

                {/* STEP 5 — Results */}

                {step === 4 && (
                  <div className="space-y-6">
                    <div
                      className="
                        rounded-2xl border
                        border-primary/20
                        bg-primary/5 p-6
                      "
                    >
                      <CheckCircle2
                        size={29}
                        className="text-success"
                      />

                      <p className="mt-5 text-xs text-text-muted">
                        {t.budget}
                      </p>

                      <p
                        className="
                          mt-3 break-words
                          text-2xl font-bold
                          tracking-tight
                          text-foreground sm:text-3xl
                        "
                      >
                        {formatCurrency(
                          estimate.minimumPrice,
                          input.currency,
                          locale,
                        )}

                        <span className="mx-2 text-text-muted">
                          –
                        </span>

                        {formatCurrency(
                          estimate.maximumPrice,
                          input.currency,
                          locale,
                        )}
                      </p>

                      <div className="mt-6 grid grid-cols-2 gap-3">
                        <div>
                          <p className="text-xs text-text-muted">
                            {t.duration}
                          </p>

                          <p className="mt-2 font-semibold text-foreground">
                            {estimate.minimumWeeks}
                            {'–'}
                            {estimate.maximumWeeks}
                            {' '}
                            {t.weeks}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-text-muted">
                            {t.effort}
                          </p>

                          <p className="mt-2 font-semibold text-foreground">
                            {estimate.breakdown.totalHours}
                            {' '}
                            {t.hours}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Project summary */}

                    <div className="rounded-xl border border-border p-5">
                      <h3 className="font-semibold text-foreground">
                        {t.summary}
                      </h3>

                      <dl className="mt-5 space-y-4">
                        {[
                          {
                            title: t.project,
                            value: project.title[locale],
                          },
                          {
                            title: t.complexity,
                            value: complexity.title[locale],
                          },
                          {
                            title: t.delivery,
                            value: delivery.title[locale],
                          },
                          {
                            title: t.currency,
                            value: input.currency,
                          },
                        ].map((item) => (
                          <div
                            key={item.title}
                            className="
                              flex flex-wrap
                              justify-between gap-2
                              border-b border-border
                              pb-3 text-sm
                            "
                          >
                            <dt className="text-text-muted">
                              {item.title}
                            </dt>

                            <dd className="font-medium text-foreground">
                              {item.value}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      <h4 className="mt-6 text-xs font-semibold text-text-secondary">
                        {t.selected}
                      </h4>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {selectedFeatures.map((feature) => (
                          <span
                            key={feature.id}
                            className="
                              rounded-md border
                              border-primary/15
                              bg-primary/5 px-3 py-2
                              text-xs text-primary-light
                            "
                          >
                            {feature.title[locale]}
                          </span>
                        ))}

                        {selectedFeatures.length === 0 && (
                          <p className="text-xs text-text-muted">
                            {t.noFeatures}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Effort distribution */}

                    <div className="rounded-xl border border-border p-5">
                      <h3 className="font-semibold text-foreground">
                        {t.breakdown}
                      </h3>

                      <div
                        className="
                          mt-5 flex h-3
                          overflow-hidden
                          rounded-full
                        "
                      >
                        {breakdown.map((item) => (
                          <div
                            key={item.title}
                            title={`${item.title}: ${item.hours}`}
                            style={{
                              width: `${
                                estimate.breakdown.totalHours > 0
                                  ? (
                                      item.hours /
                                      estimate.breakdown.totalHours
                                    ) * 100
                                  : 0
                              }%`,

                              backgroundColor: item.color,
                            }}
                          />
                        ))}
                      </div>

                      <div className="mt-6 space-y-4">
                        {breakdown.map((item) => (
                          <div
                            key={item.title}
                            className="
                              flex items-center
                              justify-between
                              gap-3 text-xs
                            "
                          >
                            <div className="flex items-center gap-2">
                              <span
                                style={{
                                  backgroundColor: item.color,
                                }}
                                className="
                                  h-2 w-2
                                  shrink-0
                                  rounded-full
                                "
                              />

                              <span className="text-text-secondary">
                                {item.title}
                              </span>
                            </div>

                            <span className="font-mono text-foreground">
                              {item.hours} {t.hours}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {estimate.requiresConsultation && (
                      <div
                        className="
                          rounded-xl border
                          border-amber-500/20
                          bg-amber-500/5 p-4
                        "
                      >
                        <p className="text-xs leading-6 text-text-secondary">
                          {t.consultation}
                        </p>
                      </div>
                    )}

                    {/* Connected Client Journey */}

                    <div
                      className="
                        rounded-xl border
                        border-primary/20
                        bg-primary/5 p-5
                      "
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className="
                            flex h-11 w-11
                            shrink-0 items-center
                            justify-center
                            rounded-xl
                            border border-primary/20
                            bg-primary/10
                            text-primary-light
                          "
                        >
                          <ClipboardList size={22} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-foreground">
                            {journey.action}
                          </p>

                          <p className="mt-3 text-xs leading-6 text-text-secondary">
                            {journey.description}
                          </p>

                          <button
                            type="button"
                            onClick={continueToProposal}
                            className="btn-primary mt-5"
                          >
                            {journey.action}

                            <ArrowRight size={17} />
                          </button>

                          {transferError && (
                            <p
                              role="alert"
                              className="mt-3 text-xs leading-6 text-danger"
                            >
                              {journey.error}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Report actions */}

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={copySummary}
                        className="btn-primary"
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
                        onClick={resetSimulation}
                        className="btn-secondary"
                      >
                        <RotateCcw size={16} />

                        {t.restart}
                      </button>
                    </div>

                    {copyStatus === 'error' && (
                      <p
                        role="alert"
                        className="text-xs text-danger"
                      >
                        {t.copyError}
                      </p>
                    )}

                    <div className="border-t border-border pt-6">
                      <p className="text-xs leading-6 text-text-muted">
                        {t.disclaimer}
                      </p>

                      <p className="mt-5 text-sm leading-7 text-text-secondary">
                        {t.contactDescription}
                      </p>

                      <a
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

                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* Wizard navigation */}

              <div
                className="
                  mt-8 flex flex-wrap
                  items-center justify-between
                  gap-3 border-t border-border
                  pt-6
                "
              >
                <button
                  type="button"
                  onClick={() => goToStep(step - 1)}
                  disabled={step === 0}
                  className="
                    btn-secondary
                    disabled:opacity-40
                    disabled:cursor-not-allowed
                  "
                >
                  <ArrowLeft size={16} />

                  {t.back}
                </button>

                {step < 4 && (
                  <button
                    type="button"
                    onClick={() => goToStep(step + 1)}
                    className="btn-primary"
                  >
                    {step === 3
                      ? t.results
                      : t.next}

                    <ArrowRight size={17} />
                  </button>
                )}
              </div>
            </section>

            {/* Live estimation sidebar */}

            <aside
              className="
                min-w-0 space-y-5
                lg:sticky lg:top-28
              "
            >
              <section
                className="
                  overflow-hidden rounded-2xl
                  border border-border
                  bg-surface
                "
              >
                <header className="flex items-center gap-3 border-b border-border p-5">
                  <div
                    className="
                      flex h-10 w-10
                      items-center justify-center
                      rounded-xl bg-primary/10
                      text-primary-light
                    "
                  >
                    <Calculator size={21} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {t.preview}
                    </h3>

                    <p className="mt-1 text-[10px] text-text-muted">
                      {input.currency}
                    </p>
                  </div>
                </header>

                <div className="space-y-6 p-5">
                  <div>
                    <div className="mb-3 flex items-center gap-2 text-text-muted">
                      <Wallet size={15} />

                      <span className="text-xs">
                        {t.budget}
                      </span>
                    </div>

                    <p
                      className="
                        break-words text-2xl
                        font-bold tracking-tight
                        text-foreground
                      "
                    >
                      {formatCurrency(
                        estimate.minimumPrice,
                        input.currency,
                        locale,
                      )}
                    </p>

                    <p className="my-2 text-xs text-text-muted">
                      –
                    </p>

                    <p className="break-words text-lg font-semibold text-primary-light">
                      {formatCurrency(
                        estimate.maximumPrice,
                        input.currency,
                        locale,
                      )}
                    </p>
                  </div>

                  <div className="space-y-4 border-t border-border pt-5">
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="flex items-center gap-2 text-text-muted">
                        <CalendarDays size={15} />

                        {t.duration}
                      </span>

                      <span className="text-right font-medium text-foreground">
                        {estimate.minimumWeeks}
                        {'–'}
                        {estimate.maximumWeeks}
                        {' '}
                        {t.weeks}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="flex items-center gap-2 text-text-muted">
                        <Clock size={15} />

                        {t.effort}
                      </span>

                      <span className="text-right font-medium text-foreground">
                        {estimate.breakdown.totalHours}
                        {' '}
                        {t.hours}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="flex items-center gap-2 text-text-muted">
                        <SlidersHorizontal size={15} />

                        {t.selected}
                      </span>

                      <span className="font-medium text-foreground">
                        {estimate.featureCount}
                      </span>
                    </div>
                  </div>

                  {/* Currency selector */}

                  <div className="border-t border-border pt-5">
                    <label
                      htmlFor="estimator-currency"
                      className="
                        mb-3 flex items-center
                        gap-2 text-xs
                        text-text-secondary
                      "
                    >
                      <Globe2 size={15} />

                      {t.currency}
                    </label>

                    <select
                      id="estimator-currency"
                      value={input.currency}
                      onChange={(event) =>
                        changeCurrency(
                          event.target.value as Currency,
                        )
                      }
                      className="
                        w-full rounded-xl
                        border border-border
                        bg-background-secondary
                        px-3 py-3 text-xs
                        text-foreground
                      "
                    >
                      {CURRENCIES.map((currency) => (
                        <option
                          key={currency}
                          value={currency}
                        >
                          {currency}
                          {' — '}
                          {CURRENCY_SETTINGS[currency].name}
                        </option>
                      ))}
                    </select>

                    <p className="mt-3 text-[10px] leading-5 text-text-muted">
                      {t.currencyNotice}
                    </p>
                  </div>
                </div>
              </section>

              <div className="rounded-xl border border-border bg-surface p-4">
                <div className="flex items-start gap-2">
                  <LockKeyhole
                    size={16}
                    className="mt-0.5 shrink-0 text-success"
                  />

                  <p className="text-xs leading-6 text-text-muted">
                    {t.privacy}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={resetSimulation}
                  className="
                    mt-4 flex items-center
                    gap-2 text-xs
                    text-text-secondary
                    hover:text-primary-light
                  "
                >
                  <RotateCcw size={14} />

                  {t.reset}
                </button>
              </div>
            </aside>
          </div>
        </div>
      )}
    </div>
  );
}
