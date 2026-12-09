'use client';

import Link from 'next/link';
import { useLocale } from 'next-intl';

import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Calculator,
  ClipboardList,
  Globe2,
  Languages,
  Layers3,
  MessageSquare,
  Package,
  ShieldCheck,
  Wallet,
} from 'lucide-react';

import type { LucideIcon } from 'lucide-react';

type Locale = 'en' | 'ko' | 'fr';

type LocalizedText = Record<Locale, string>;

interface HubDestination {
  id: string;
  icon: LucideIcon;
  color: string;
  href: string;
  simulation?: boolean;
  title: LocalizedText;
  description: LocalizedText;
  action: LocalizedText;
}

function text(
  en: string,
  ko: string,
  fr: string,
): LocalizedText {
  return { en, ko, fr };
}

const destinations: HubDestination[] = [
  {
    id: 'business-solutions',
    icon: Building2,
    color: '#60a5fa',
    href: '#business-solutions',

    title: text(
      'Business Solutions',
      '비즈니스 솔루션',
      'Solutions professionnelles',
    ),

    description: text(
      'Discover software solutions designed around your industry and business requirements.',
      '업종과 비즈니스 요구사항에 맞춘 소프트웨어 솔루션을 살펴보세요.',
      'Découvrez des solutions logicielles adaptées à votre secteur et à vos besoins.',
    ),

    action: text(
      'Explore Solutions',
      '솔루션 살펴보기',
      'Explorer les solutions',
    ),
  },

  {
    id: 'service-packages',
    icon: Package,
    color: '#34d399',
    href: '#service-packages',
    simulation: true,

    title: text(
      'Development Packages',
      '개발 서비스 패키지',
      'Services de développement',
    ),

    description: text(
      'Explore individual development services and simulate the cost of focused assignments.',
      '개별 개발 서비스를 선택하고 예상 비용을 시뮬레이션하세요.',
      'Explorez des services individuels et simulez le coût de missions ciblées.',
    ),

    action: text(
      'Explore Packages',
      '패키지 살펴보기',
      'Explorer les services',
    ),
  },

  {
    id: 'project-estimator',
    icon: Calculator,
    color: '#a78bfa',
    href: '/estimator',
    simulation: true,

    title: text(
      'Project Estimator',
      '프로젝트 견적 시뮬레이터',
      'Estimateur de projet',
    ),

    description: text(
      'Explore indicative project budgets and development timelines in eight international currencies.',
      '8개 국제 통화로 프로젝트 예상 비용과 개발 기간을 확인하세요.',
      'Explorez les budgets et délais indicatifs dans huit devises internationales.',
    ),

    action: text(
      'Start Simulation',
      '시뮬레이션 시작',
      'Démarrer la simulation',
    ),
  },

  {
    id: 'proposal-builder',
    icon: ClipboardList,
    color: '#fbbf24',
    href: '/proposal',

    title: text(
      'Project Brief Builder',
      '프로젝트 기획서 작성',
      'Créateur de cahier des charges',
    ),

    description: text(
      'Organize your business objectives, software requirements and project preferences.',
      '비즈니스 목표, 소프트웨어 요구사항 및 프로젝트 환경을 정리하세요.',
      'Organisez vos objectifs, vos besoins logiciels et vos préférences.',
    ),

    action: text(
      'Start Planning',
      '프로젝트 계획 시작',
      'Commencer la planification',
    ),
  },

  {
    id: 'consultation',
    icon: MessageSquare,
    color: '#f472b6',
    href: '#consultation',

    title: text(
      'Consultation Center',
      '프로젝트 상담 센터',
      'Centre de consultation',
    ),

    description: text(
      'Prepare inquiries about projects, technical assistance, employment or partnerships.',
      '프로젝트, 기술 지원, 채용 및 파트너십 관련 문의를 준비하세요.',
      'Préparez vos demandes concernant les projets, l’assistance, l’emploi ou les partenariats.',
    ),

    action: text(
      'Prepare an Inquiry',
      '문의 준비',
      'Préparer une demande',
    ),
  },

  {
    id: 'selected-projects',
    icon: Layers3,
    color: '#22d3ee',
    href: '#projects',

    title: text(
      'Selected Projects',
      '주요 프로젝트',
      'Projets sélectionnés',
    ),

    description: text(
      'Discover applications and software systems demonstrating my development capabilities.',
      '개발 역량을 보여주는 애플리케이션과 소프트웨어 프로젝트를 살펴보세요.',
      'Découvrez les applications et systèmes illustrant mes compétences en développement.',
    ),

    action: text(
      'Explore My Work',
      '프로젝트 보기',
      'Découvrir mes projets',
    ),
  },
];

const content = {
  en: {
    label: 'Global Business Hub',

    title: 'Your next project starts here.',

    description:
      'Everything you need to explore software development services, plan your next project and start a professional conversation.',

    directory: 'Explore the business hub',

    simulation: 'Simulation',

    planning: 'Planning & exploration',

    international: 'Global collaboration',

    internationalDescription:
      'Open to international projects, remote development and professional partnerships.',

    languages: 'Supported website languages',

    currencies: 'Simulation currencies',

    privacy:
      'Planning tools are free to explore. No registration, payment or commitment required.',

    contactTitle: 'Ready to discuss a real project?',

    contactDescription:
      'Get in touch to discuss your requirements, development opportunities or potential collaboration.',

    contactAction: 'Start a Conversation',
  },

  ko: {
    label: '글로벌 비즈니스 허브',

    title: '새로운 프로젝트는 여기에서 시작됩니다.',

    description:
      '소프트웨어 개발 서비스를 살펴보고 프로젝트를 계획하며 전문적인 협업을 시작하는 데 필요한 모든 도구를 제공합니다.',

    directory: '비즈니스 허브 살펴보기',

    simulation: '시뮬레이션',

    planning: '계획 및 탐색',

    international: '글로벌 협업',

    internationalDescription:
      '국제 프로젝트, 원격 개발 및 전문적인 파트너십을 환영합니다.',

    languages: '웹사이트 지원 언어',

    currencies: '시뮬레이션 지원 통화',

    privacy:
      '계획 도구는 무료로 이용할 수 있으며 회원가입, 결제 및 계약 의무가 없습니다.',

    contactTitle: '실제 프로젝트를 논의하고 싶으신가요?',

    contactDescription:
      '프로젝트 요구사항, 개발 기회 및 협업 가능성에 대해 문의하세요.',

    contactAction: '프로젝트 문의',
  },

  fr: {
    label: 'Espace professionnel international',

    title: 'Votre prochain projet commence ici.',

    description:
      'Tout ce dont vous avez besoin pour découvrir mes services, préparer votre projet et commencer une collaboration professionnelle.',

    directory: 'Explorer l’espace professionnel',

    simulation: 'Simulation',

    planning: 'Planification et découverte',

    international: 'Collaboration internationale',

    internationalDescription:
      'Disponible pour des projets internationaux, le développement à distance et les partenariats professionnels.',

    languages: 'Langues du site',

    currencies: 'Devises de simulation',

    privacy:
      'Les outils de planification sont gratuits, sans inscription, paiement ni engagement.',

    contactTitle: 'Prêt à discuter d’un projet réel ?',

    contactDescription:
      'Contactez-moi pour discuter de vos besoins, de vos opportunités ou d’une collaboration potentielle.',

    contactAction: 'Commencer une conversation',
  },
} as const;

const currencies = [
  { code: 'USD', symbol: '$' },
  { code: 'EUR', symbol: '€' },
  { code: 'KRW', symbol: '₩' },
  { code: 'GBP', symbol: '£' },
  { code: 'CAD', symbol: 'C$' },
  { code: 'AUD', symbol: 'A$' },
  { code: 'XAF', symbol: 'FCFA' },
  { code: 'XOF', symbol: 'FCFA' },
] as const;

export default function GlobalBusinessHub() {
  const currentLocale = useLocale();

  const locale: Locale =
    currentLocale === 'ko' ||
    currentLocale === 'fr'
      ? currentLocale
      : 'en';

  const copy = content[locale];

  function resolveHref(href: string) {
    if (href.startsWith('#')) {
      return href;
    }

    return `/${locale}${href}`;
  }

  return (
    <section
      id="business-hub"
      className="
        section-spacing section-divider
        scroll-mt-24
      "
    >
      <style>{`
        .global-hub-shell {
          position: relative;
          isolation: isolate;
          overflow: hidden;
        }

        .global-hub-shell::before {
          content: '';
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;

          background:
            radial-gradient(
              ellipse at 100% 0%,
              rgba(59, 130, 246, 0.08),
              transparent 45%
            ),
            radial-gradient(
              ellipse at 0% 100%,
              rgba(139, 92, 246, 0.05),
              transparent 40%
            );
        }

        .global-hub-top-line {
          background: linear-gradient(
            90deg,
            transparent,
            #60a5fa,
            #34d399,
            #a78bfa,
            #22d3ee,
            transparent
          );

          background-size: 250% 100%;

          animation:
            global-hub-line-flow
            8s linear infinite;
        }

        .global-hub-card {
          position: relative;
          isolation: isolate;
          overflow: hidden;

          transition:
            transform 300ms ease,
            border-color 300ms ease,
            box-shadow 300ms ease;
        }

        .global-hub-card::before {
          content: '';
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;

          background: radial-gradient(
            ellipse at 100% 0%,
            color-mix(
              in srgb,
              var(--hub-color) 9%,
              transparent
            ),
            transparent 60%
          );
        }

        .global-hub-card::after {
          content: '';
          position: absolute;
          inset: 0 0 auto;
          height: 1px;
          pointer-events: none;

          background: linear-gradient(
            90deg,
            transparent,
            var(--hub-color),
            transparent
          );

          background-size: 200% 100%;

          animation:
            global-hub-line-flow
            7s linear infinite;

          opacity: 0.6;
        }

        .global-hub-card:hover {
          transform: translateY(-4px);

          border-color: color-mix(
            in srgb,
            var(--hub-color) 45%,
            var(--border)
          );

          box-shadow:
            0 14px 36px color-mix(
              in srgb,
              var(--hub-color) 7%,
              transparent
            );
        }

        .global-hub-card:focus-visible {
          outline: 2px solid var(--primary);
          outline-offset: 3px;
        }

        .global-hub-icon {
          transition: transform 300ms ease;
        }

        .global-hub-card:hover .global-hub-icon {
          transform: scale(1.08);
        }

        .global-hub-orbit {
          animation:
            global-hub-rotate
            18s linear infinite;
        }

        .global-hub-orbit-reverse {
          animation:
            global-hub-rotate
            24s linear infinite reverse;
        }

        .global-hub-glow {
          animation:
            global-hub-pulse
            5s ease-in-out infinite;
        }

        .global-hub-currency {
          transition:
            border-color 250ms ease,
            transform 250ms ease;
        }

        .global-hub-currency:hover {
          transform: translateY(-2px);
          border-color: var(--primary);
        }

        @keyframes global-hub-line-flow {
          from {
            background-position: 250% 0;
          }

          to {
            background-position: 0% 0;
          }
        }

        @keyframes global-hub-rotate {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        @keyframes global-hub-pulse {
          0%, 100% {
            opacity: 0.35;
            transform: scale(1);
          }

          50% {
            opacity: 0.7;
            transform: scale(1.12);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .global-hub-top-line,
          .global-hub-card::after,
          .global-hub-orbit,
          .global-hub-orbit-reverse,
          .global-hub-glow {
            animation: none;
          }

          .global-hub-card,
          .global-hub-icon,
          .global-hub-currency {
            transition: none;
          }

          .global-hub-card:hover,
          .global-hub-card:hover .global-hub-icon,
          .global-hub-currency:hover {
            transform: none;
          }
        }
      `}</style>

      <div className="site-container">
        <div
          className="
            global-hub-shell
            rounded-3xl border border-border
            bg-surface
          "
        >
          <div
            aria-hidden="true"
            className="
              global-hub-top-line
              pointer-events-none absolute
              inset-x-0 top-0 h-px
            "
          />

          {/* Hub introduction */}

          <header
            className="
              relative grid items-center
              gap-8 px-6 py-10
              sm:px-10 sm:py-12
              lg:grid-cols-[minmax(0,1fr)_200px]
              lg:px-12
            "
          >
            <div className="min-w-0">
              <div
                className="
                  inline-flex items-center gap-2
                  rounded-full
                  border border-primary/20
                  bg-primary/5 px-4 py-2
                  text-xs font-medium
                  text-primary-light
                "
              >
                <span
                  className="
                    h-1.5 w-1.5 rounded-full
                    bg-success animate-pulse
                    motion-reduce:animate-none
                  "
                />

                {copy.label}
              </div>

              <h2
                className="
                  mt-6 max-w-3xl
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
                  mt-5 max-w-2xl
                  text-sm leading-8
                  text-text-secondary
                  sm:text-base
                "
              >
                {copy.description}
              </p>
            </div>

            {/* Animated global collaboration symbol */}

            <div
              aria-hidden="true"
              className="
                relative mx-auto hidden
                h-44 w-44 items-center
                justify-center lg:flex
              "
            >
              <div
                className="
                  global-hub-glow
                  absolute inset-6 rounded-full
                  bg-primary/20 blur-3xl
                "
              />

              <div
                className="
                  global-hub-orbit
                  absolute inset-0
                  rounded-full border border-dashed
                  border-primary/30
                "
              >
                <span
                  className="
                    absolute left-1/2 top-0
                    h-2.5 w-2.5 rounded-full
                    bg-primary
                  "
                />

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
                  global-hub-orbit-reverse
                  absolute inset-4
                  rounded-full border
                  border-primary/20
                "
              >
                <span
                  className="
                    absolute right-0 top-1/2
                    h-2 w-2 rounded-full
                    bg-violet-400
                  "
                />
              </div>

              <div
                className="
                  relative flex h-24 w-24
                  items-center justify-center
                  rounded-3xl
                  border border-primary/20
                  bg-primary/5
                  text-primary-light
                "
              >
                <Globe2
                  size={48}
                  strokeWidth={1.2}
                />
              </div>
            </div>
          </header>

          {/* Commercial tool directory */}

          <nav
            aria-label={copy.directory}
            className="
              grid gap-4 px-6 pb-10
              sm:grid-cols-2 sm:px-10
              lg:grid-cols-3 lg:px-12
            "
          >
            {destinations.map((destination) => {
              const Icon = destination.icon;

              return (
                <Link
                  key={destination.id}
                  href={resolveHref(destination.href)}
                  style={
                    {
                      '--hub-color': destination.color,
                    } as React.CSSProperties
                  }
                  className="
                    global-hub-card group
                    flex min-w-0 flex-col
                    rounded-2xl border border-border
                    bg-background-secondary/30
                    p-5 sm:p-6
                  "
                >
                  <div className="flex items-center justify-between gap-3">
                    <div
                      style={{
                        color: `color-mix(
                          in srgb,
                          ${destination.color} 75%,
                          var(--foreground)
                        )`,

                        backgroundColor:
                          `${destination.color}12`,

                        borderColor:
                          `${destination.color}25`,
                      }}
                      className="
                        global-hub-icon
                        flex h-12 w-12
                        shrink-0 items-center
                        justify-center rounded-xl
                        border
                      "
                    >
                      <Icon
                        size={25}
                        strokeWidth={1.7}
                      />
                    </div>

                    {destination.simulation && (
                      <span
                        className="
                          rounded-full
                          border border-amber-500/20
                          bg-amber-500/5
                          px-2.5 py-1
                          text-[10px]
                          text-amber-500
                        "
                      >
                        {copy.simulation}
                      </span>
                    )}
                  </div>

                  <h3
                    className="
                      mt-5 text-lg font-semibold
                      tracking-tight text-foreground
                    "
                  >
                    {destination.title[locale]}
                  </h3>

                  <p
                    className="
                      mt-3 flex-1
                      text-xs leading-7
                      text-text-secondary
                    "
                  >
                    {destination.description[locale]}
                  </p>

                  <div
                    className="
                      mt-6 flex items-center
                      justify-between gap-3
                      border-t border-border pt-4
                      text-xs font-semibold
                      text-primary-light
                    "
                  >
                    {destination.action[locale]}

                    <ArrowUpRight
                      size={17}
                      className="
                        shrink-0 transition-transform
                        duration-300
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                        motion-reduce:transform-none
                      "
                    />
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* International collaboration information */}

          <div
            className="
              border-t border-border
              bg-background-secondary/30
              px-6 py-8
              sm:px-10 lg:px-12
            "
          >
            <div
              className="
                grid items-start gap-8
                lg:grid-cols-[1fr_1fr]
              "
            >
              {/* Global availability */}

              <div>
                <div className="flex items-center gap-3">
                  <div
                    className="
                      flex h-10 w-10
                      items-center justify-center
                      rounded-xl bg-primary/10
                      text-primary-light
                    "
                  >
                    <Globe2 size={21} />
                  </div>

                  <h3 className="font-semibold text-foreground">
                    {copy.international}
                  </h3>
                </div>

                <p className="mt-4 text-xs leading-7 text-text-secondary">
                  {copy.internationalDescription}
                </p>

                <div className="mt-6">
                  <div
                    className="
                      mb-3 flex items-center gap-2
                      text-[10px] font-semibold
                      uppercase tracking-wider
                      text-text-muted
                    "
                  >
                    <Languages size={14} />

                    {copy.languages}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {[
                      'English',
                      'Français',
                      '한국어',
                    ].map((language) => (
                      <span
                        key={language}
                        className="
                          rounded-lg border border-border
                          bg-surface px-3 py-2
                          text-xs text-text-secondary
                        "
                      >
                        {language}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Supported international currencies */}

              <div>
                <div
                  className="
                    mb-4 flex items-center gap-2
                    text-[10px] font-semibold
                    uppercase tracking-wider
                    text-text-muted
                  "
                >
                  <Wallet size={15} />

                  {copy.currencies}
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {currencies.map((currency) => (
                    <div
                      key={currency.code}
                      className="
                        global-hub-currency
                        flex flex-col items-center
                        justify-center gap-2
                        rounded-xl border border-border
                        bg-surface px-2 py-3
                      "
                    >
                      <span
                        className="
                          text-sm font-semibold
                          text-primary-light
                        "
                      >
                        {currency.symbol}
                      </span>

                      <span
                        className="
                          font-mono text-[10px]
                          text-text-muted
                        "
                      >
                        {currency.code}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Planning tool notice */}

            <div
              className="
                mt-7 flex items-start gap-2
                border-t border-border pt-5
              "
            >
              <ShieldCheck
                size={16}
                className="mt-1 shrink-0 text-success"
              />

              <p className="text-xs leading-6 text-text-muted">
                {copy.privacy}
              </p>
            </div>
          </div>

          {/* Real project contact CTA */}

          <footer
            className="
              flex flex-col items-start
              justify-between gap-6
              border-t border-border
              px-6 py-8
              sm:px-10
              lg:flex-row lg:items-center
              lg:px-12
            "
          >
            <div className="flex items-start gap-4">
              <div
                className="
                  flex h-12 w-12 shrink-0
                  items-center justify-center
                  rounded-xl
                  border border-primary/15
                  bg-primary/5
                  text-primary-light
                "
              >
                <BriefcaseBusiness size={24} />
              </div>

              <div className="min-w-0">
                <h3
                  className="
                    text-lg font-semibold
                    tracking-tight text-foreground
                  "
                >
                  {copy.contactTitle}
                </h3>

                <p className="mt-2 max-w-xl text-xs leading-7 text-text-secondary">
                  {copy.contactDescription}
                </p>
              </div>
            </div>

            <Link
              href={`/${locale}/contact`}
              className="btn-primary group shrink-0"
            >
              {copy.contactAction}

              <ArrowRight
                size={17}
                className="
                  transition-transform
                  group-hover:translate-x-1
                  motion-reduce:transform-none
                "
              />
            </Link>
          </footer>
        </div>
      </div>
    </section>
  );
}
