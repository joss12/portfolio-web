'use client';

import Link from 'next/link';

import { useLocale } from 'next-intl';

import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  CalendarDays,
  Check,
  Globe2,
  Info,
  Layers3,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Wallet,
} from 'lucide-react';

const content = {
  en: {
    label: 'Interactive Project Planning',

    title: 'What would your project cost?',

    description:
      'Explore different project configurations, select the features you need and discover an indicative development budget before starting a real conversation.',

    action: 'Simulate Your Project',

    simulation: 'Simulation only. No commitment required.',

    international: 'International currencies',

    languages: 'Available in 3 languages',

    instant: 'Instant estimates',

    previewTitle: 'Project Estimator',

    previewLabel: 'Interactive preview',

    project: 'Project type',

    projectValue: 'Custom Web Application',

    features: 'Project requirements',

    featuresValue: 'Choose your features',

    budget: 'Estimated budget',

    budgetValue: 'Calculate your estimate',

    timeline: 'Development timeline',

    timelineValue: 'Based on your requirements',

    privacy: 'No registration or payment required',

    currencies: 'Supported currencies',
  },

  ko: {
    label: '인터랙티브 프로젝트 계획',

    title: '프로젝트 개발 비용은 얼마일까요?',

    description:
      '다양한 프로젝트 구성을 탐색하고 필요한 기능을 선택하여 실제 상담 전에 예상 개발 비용을 확인해 보세요.',

    action: '프로젝트 시뮬레이션',

    simulation: '시뮬레이션 전용이며 계약 의무가 없습니다.',

    international: '다양한 국제 통화',

    languages: '3개 언어 지원',

    instant: '즉시 예상 견적',

    previewTitle: '프로젝트 견적 시뮬레이터',

    previewLabel: '인터랙티브 미리보기',

    project: '프로젝트 유형',

    projectValue: '맞춤형 웹 애플리케이션',

    features: '프로젝트 요구사항',

    featuresValue: '필요한 기능 선택',

    budget: '예상 개발 비용',

    budgetValue: '예상 견적 계산',

    timeline: '개발 일정',

    timelineValue: '요구사항에 따른 예상 기간',

    privacy: '회원가입 및 결제 불필요',

    currencies: '지원 통화',
  },

  fr: {
    label: 'Planification interactive de projet',

    title: 'Combien coûterait votre projet ?',

    description:
      'Explorez différentes configurations, sélectionnez les fonctionnalités nécessaires et découvrez un budget indicatif avant de discuter de votre projet réel.',

    action: 'Simuler votre projet',

    simulation: 'Simulation uniquement. Sans engagement.',

    international: 'Devises internationales',

    languages: 'Disponible en 3 langues',

    instant: 'Estimations instantanées',

    previewTitle: 'Estimateur de projet',

    previewLabel: 'Aperçu interactif',

    project: 'Type de projet',

    projectValue: 'Application web sur mesure',

    features: 'Besoins du projet',

    featuresValue: 'Choisissez vos fonctionnalités',

    budget: 'Budget estimé',

    budgetValue: 'Calculer votre estimation',

    timeline: 'Délai de développement',

    timelineValue: 'Selon vos besoins',

    privacy: 'Aucune inscription ni paiement requis',

    currencies: 'Devises disponibles',
  },
} as const;

const currencies = [
  {
    code: 'USD',
    symbol: '$',
    color: '#34d399',
  },
  {
    code: 'EUR',
    symbol: '€',
    color: '#60a5fa',
  },
  {
    code: 'KRW',
    symbol: '₩',
    color: '#a78bfa',
  },
  {
    code: 'GBP',
    symbol: '£',
    color: '#f472b6',
  },
  {
    code: 'CAD',
    symbol: 'C$',
    color: '#fb7185',
  },
  {
    code: 'AUD',
    symbol: 'A$',
    color: '#22d3ee',
  },
  {
    code: 'XAF',
    symbol: 'FCFA',
    color: '#fbbf24',
  },
  {
    code: 'XOF',
    symbol: 'FCFA',
    color: '#4ade80',
  },
] as const;

type SupportedLocale = keyof typeof content;

export default function EstimatorPreview() {
  const locale = useLocale();

  const copy =
    content[locale as SupportedLocale] ??
    content.en;

  const benefits = [
    {
      icon: Globe2,
      title: copy.international,
    },
    {
      icon: Layers3,
      title: copy.languages,
    },
    {
      icon: Sparkles,
      title: copy.instant,
    },
  ];

  const previewItems = [
    {
      icon: Layers3,
      title: copy.project,
      value: copy.projectValue,
      color: '#60a5fa',
    },
    {
      icon: SlidersHorizontal,
      title: copy.features,
      value: copy.featuresValue,
      color: '#a78bfa',
    },
    {
      icon: Wallet,
      title: copy.budget,
      value: copy.budgetValue,
      color: '#34d399',
    },
    {
      icon: CalendarDays,
      title: copy.timeline,
      value: copy.timelineValue,
      color: '#fbbf24',
    },
  ];

  return (
    <section
      id="project-estimator"
      className="
        section-spacing section-divider
        scroll-mt-24
      "
    >
      <style>{`
        .estimator-preview-shell {
          position: relative;
          isolation: isolate;
          overflow: hidden;
        }

        .estimator-preview-shell::before {
          content: '';
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;

          background:
            radial-gradient(
              ellipse at 95% 0%,
              rgba(59, 130, 246, 0.09),
              transparent 45%
            ),
            radial-gradient(
              ellipse at 0% 100%,
              rgba(139, 92, 246, 0.06),
              transparent 40%
            );
        }

        .estimator-preview-top-line {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            #60a5fa,
            #a78bfa,
            #34d399,
            transparent
          );

          background-size: 200% 100%;

          animation:
            estimator-preview-line-flow
            7s linear infinite;
        }

        .estimator-preview-window {
          animation:
            estimator-preview-float
            6s ease-in-out infinite;
        }

        .estimator-preview-orb {
          animation:
            estimator-preview-glow
            5s ease-in-out infinite;
        }

        .estimator-preview-currency {
          transition:
            transform 250ms ease,
            border-color 250ms ease,
            background-color 250ms ease;
        }

        .estimator-preview-currency:hover {
          transform: translateY(-3px);

          border-color:
            color-mix(
              in srgb,
              var(--currency-color) 60%,
              var(--border)
            );

          background-color:
            color-mix(
              in srgb,
              var(--currency-color) 8%,
              var(--surface)
            );
        }

        .estimator-preview-item {
          transition:
            transform 300ms ease,
            border-color 300ms ease;
        }

        .estimator-preview-item:hover {
          transform: translateX(3px);
          border-color: var(--primary);
        }

        .estimator-preview-action {
          position: relative;
          overflow: hidden;
        }

        .estimator-preview-action::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -100%;
          width: 50%;
          height: 200%;

          pointer-events: none;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.18),
            transparent
          );

          transform: skewX(-20deg);

          animation:
            estimator-preview-shine
            5s ease-in-out infinite;
        }

        @keyframes estimator-preview-line-flow {
          from {
            background-position: 200% 0;
          }

          to {
            background-position: 0% 0;
          }
        }

        @keyframes estimator-preview-float {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-7px);
          }
        }

        @keyframes estimator-preview-glow {
          0%, 100% {
            opacity: 0.35;
            transform: scale(1);
          }

          50% {
            opacity: 0.65;
            transform: scale(1.12);
          }
        }

        @keyframes estimator-preview-shine {
          0%, 65% {
            left: -100%;
          }

          90%, 100% {
            left: 160%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .estimator-preview-top-line,
          .estimator-preview-window,
          .estimator-preview-orb,
          .estimator-preview-action::after {
            animation: none;
          }

          .estimator-preview-currency,
          .estimator-preview-item {
            transition: none;
          }

          .estimator-preview-currency:hover,
          .estimator-preview-item:hover {
            transform: none;
          }
        }
      `}</style>

      <div className="site-container">
        <div
          className="
            estimator-preview-shell
            rounded-3xl border border-border
            bg-surface
          "
        >
          <div
            aria-hidden="true"
            className="estimator-preview-top-line"
          />

          <div
            className="
              grid items-center gap-12
              px-6 py-10
              sm:px-10 sm:py-14
              lg:grid-cols-[1.15fr_0.85fr]
              lg:gap-16 lg:px-14 lg:py-16
            "
          >
            {/* Commercial introduction */}

            <div className="min-w-0">
              <div
                className="
                  inline-flex items-center gap-2
                  rounded-full
                  border border-primary/20
                  bg-primary/5
                  px-3.5 py-2
                  text-xs font-medium
                  text-primary-light
                "
              >
                <Calculator size={15} />

                {copy.label}
              </div>

              <h2
                className="
                  mt-6 max-w-xl
                  text-3xl font-bold
                  leading-tight
                  tracking-[-0.035em]
                  text-foreground
                  sm:text-4xl lg:text-5xl
                "
              >
                {copy.title}
              </h2>

              <p
                className="
                  mt-5 max-w-xl
                  text-sm leading-7
                  text-text-secondary
                  sm:text-base sm:leading-8
                "
              >
                {copy.description}
              </p>

              {/* Benefits */}

              <div className="mt-7 flex flex-wrap gap-2.5">
                {benefits.map((benefit) => {
                  const Icon = benefit.icon;

                  return (
                    <span
                      key={benefit.title}
                      className="
                        inline-flex items-center
                        gap-2 rounded-lg
                        border border-border
                        bg-background-secondary/50
                        px-3 py-2
                        text-xs text-text-secondary
                      "
                    >
                      <Icon
                        size={14}
                        className="shrink-0 text-primary-light"
                      />

                      {benefit.title}
                    </span>
                  );
                })}
              </div>

              {/* International currencies */}

              <div className="mt-8">
                <p
                  className="
                    mb-3 text-[10px]
                    font-semibold uppercase
                    tracking-[0.14em]
                    text-text-muted
                  "
                >
                  {copy.currencies}
                </p>

                <div className="flex flex-wrap gap-2">
                  {currencies.map((currency) => (
                    <div
                      key={currency.code}
                      style={
                        {
                          '--currency-color':
                            currency.color,
                        } as React.CSSProperties
                      }
                      className="
                        estimator-preview-currency
                        flex min-w-14 flex-col
                        items-center justify-center
                        gap-1 rounded-xl
                        border border-border
                        bg-background-secondary/40
                        px-3 py-3
                      "
                    >
                      <span
                        style={{
                          color: `color-mix(
                            in srgb,
                            ${currency.color} 65%,
                            var(--foreground)
                          )`,
                        }}
                        className="
                          text-sm font-semibold
                        "
                      >
                        {currency.symbol}
                      </span>

                      <span
                        className="
                          font-mono text-[9px]
                          text-text-muted
                        "
                      >
                        {currency.code}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Main commercial action */}

              <div className="mt-9">
                <Link
                  href={`/${locale}/estimator`}
                  className="
                    estimator-preview-action
                    btn-primary
                    group
                  "
                >
                  {copy.action}

                  <ArrowUpRight
                    size={18}
                    className="
                      transition-transform
                      duration-300
                      group-hover:-translate-y-0.5
                      group-hover:translate-x-0.5
                      motion-reduce:transform-none
                    "
                  />
                </Link>
              </div>

              {/* Simulation notice */}

              <div
                className="
                  mt-5 flex items-start
                  gap-2 text-xs
                  leading-6 text-text-muted
                "
              >
                <Info
                  size={15}
                  className="
                    mt-1 shrink-0
                    text-amber-500
                  "
                />

                <span>{copy.simulation}</span>
              </div>
            </div>

            {/* Visual estimator preview */}

            <div className="relative min-w-0">
              <div
                aria-hidden="true"
                className="
                  estimator-preview-orb
                  pointer-events-none absolute
                  -inset-8 rounded-full
                  bg-primary/10 blur-[65px]
                "
              />

              <div
                className="
                  estimator-preview-window
                  relative overflow-hidden
                  rounded-2xl border border-border
                  bg-background
                  shadow-xl shadow-slate-900/5
                  dark:shadow-black/20
                "
              >
                {/* Application window header */}

                <div
                  className="
                    flex items-center
                    justify-between gap-3
                    border-b border-border
                    px-5 py-4
                  "
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="
                        h-2.5 w-2.5 rounded-full
                        bg-rose-400/80
                      "
                    />

                    <span
                      className="
                        h-2.5 w-2.5 rounded-full
                        bg-amber-400/80
                      "
                    />

                    <span
                      className="
                        h-2.5 w-2.5 rounded-full
                        bg-emerald-400/80
                      "
                    />
                  </div>

                  <span
                    className="
                      text-[10px]
                      text-text-muted
                    "
                  >
                    {copy.previewLabel}
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <div
                      className="
                        flex h-12 w-12 shrink-0
                        items-center justify-center
                        rounded-xl
                        border border-primary/15
                        bg-primary/10
                        text-primary-light
                      "
                    >
                      <Calculator
                        size={24}
                        strokeWidth={1.7}
                      />
                    </div>

                    <div className="min-w-0">
                      <h3
                        className="
                          text-sm font-semibold
                          text-foreground
                          sm:text-base
                        "
                      >
                        {copy.previewTitle}
                      </h3>

                      <div
                        className="
                          mt-1 flex items-center
                          gap-1.5
                          text-[10px] text-success
                        "
                      >
                        <span
                          className="
                            h-1.5 w-1.5 rounded-full
                            bg-success
                            animate-pulse
                            motion-reduce:animate-none
                          "
                        />

                        Simulation
                      </div>
                    </div>
                  </div>

                  {/* Decorative wizard progress */}

                  <div
                    aria-hidden="true"
                    className="
                      mt-7 grid grid-cols-5
                      gap-1.5
                    "
                  >
                    {[0, 1, 2, 3, 4].map((step) => (
                      <span
                        key={step}
                        className={`
                          h-1.5 rounded-full
                          ${
                            step < 2
                              ? 'bg-primary'
                              : 'bg-border'
                          }
                        `}
                      />
                    ))}
                  </div>

                  {/* Preview configuration */}

                  <div className="mt-6 space-y-3">
                    {previewItems.map((item) => {
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.title}
                          className="
                            estimator-preview-item
                            flex items-center gap-3
                            rounded-xl
                            border border-border
                            bg-surface p-3.5
                          "
                        >
                          <div
                            style={{
                              color: `color-mix(
                                in srgb,
                                ${item.color} 75%,
                                var(--foreground)
                              )`,

                              backgroundColor:
                                `${item.color}12`,

                              borderColor:
                                `${item.color}25`,
                            }}
                            className="
                              flex h-10 w-10 shrink-0
                              items-center justify-center
                              rounded-lg border
                            "
                          >
                            <Icon
                              size={19}
                              strokeWidth={1.7}
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <p
                              className="
                                text-[10px]
                                text-text-muted
                              "
                            >
                              {item.title}
                            </p>

                            <p
                              className="
                                mt-1 text-xs
                                font-medium
                                leading-5
                                text-foreground
                              "
                            >
                              {item.value}
                            </p>
                          </div>

                          <Check
                            size={15}
                            className="
                              shrink-0
                              text-text-muted
                            "
                            aria-hidden="true"
                          />
                        </div>
                      );
                    })}
                  </div>

                  {/* Secondary entrance */}

                  <Link
                    href={`/${locale}/estimator`}
                    className="
                      group mt-6 flex w-full
                      items-center justify-center
                      gap-2 rounded-xl
                      border border-primary/20
                      bg-primary/5
                      px-4 py-3.5
                      text-sm font-semibold
                      text-primary-light
                      transition-colors
                      hover:bg-primary/10
                    "
                  >
                    {copy.action}

                    <ArrowRight
                      size={17}
                      className="
                        transition-transform
                        group-hover:translate-x-1
                        motion-reduce:transform-none
                      "
                    />
                  </Link>

                  <div
                    className="
                      mt-4 flex items-center
                      justify-center gap-2
                      text-center
                      text-[10px] leading-5
                      text-text-muted
                    "
                  >
                    <ShieldCheck
                      size={14}
                      className="shrink-0 text-success"
                    />

                    {copy.privacy}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
