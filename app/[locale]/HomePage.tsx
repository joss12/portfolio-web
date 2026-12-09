'use client';

import Link from 'next/link';
import Image from 'next/image';

import { useLocale, useTranslations } from 'next-intl';

import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Github,
  Globe2,
  Server,
  Layers3,
  Database,
  FlaskConical,
} from 'lucide-react';

import { projects } from '@/lib/projects';

import AnimatedSkills from '@/components/ui/AnimatedSkills';
import AnimatedProjects from '@/components/ui/AnimatedProjects';
import OtherProjects from '@/components/ui/OtherProjects';
import Services from '@/components/ui/Services';
import DevelopmentProcess from '@/components/ui/DevelopmentProcess';
import EstimatorPreview from '@/components/ui/EstimatorPreview';
import BusinessSolutions from '@/components/ui/BusinessSolutions';
import ServicePackages from '@/components/ui/ServicePackages';
import ProposalPreview from '@/components/ui/ProposalPreview';
import ConsultationCenter from '@/components/ui/ConsultationCenter';
import CommercialCaseStudies from '@/components/ui/CommercialCaseStudies';
import CommercialFAQ from '@/components/ui/CommercialFAQ';


const content = {
  en: {
    availability: 'Available for new opportunities',
    role: 'Independent Software Developer',

    headline: 'Building software',
    headlineAccent: 'that makes a difference.',

    description:
      'I design and develop reliable web applications, scalable backend systems and digital solutions for businesses, startups and ambitious ideas.',

    primaryAction: 'Start a Project',
    secondaryAction: 'Explore My Work',

    location: 'Based in South Korea',
    profileRole: 'Software Developer',
    expertiseLabel: 'Core expertise',

    capabilities: {
      frontend: 'Web Applications',
      backend: 'Backend & APIs',
      architecture: 'Software Architecture',
      database: 'Database Systems',
    },

    projectsLabel: 'Portfolio',
    projectsTitle: 'Selected projects',

    projectsDescription:
      'A collection of applications and software systems built to solve practical problems and explore modern technologies.',

    engineeringLabel: 'Research & Development',
    engineeringTitle: 'Lab',

    engineeringDescription:
      'Exploring programming languages, networking, distributed systems and the fundamentals of software engineering.',

    playground: {
      label: 'Interactive Lab',
      title: 'Playground',
      experiments: '06 Experiments',
      description:
        'Explore networking, concurrency, distributed systems and memory management through interactive simulations.',
      action: 'Explore Playground',
    },

    skillsLabel: 'Technology',
    skillsTitle: 'Technical expertise',

    skillsDescription:
      'Modern technologies and engineering practices for building reliable, maintainable and scalable software.',

    aboutLabel: 'Introduction',
    aboutTitle: 'Behind the code',
    aboutAction: 'More about me',

    contactTitle: 'Have something in mind?',

    contactDescription:
      'Whether you need a new application, a reliable backend or help improving an existing system, I would be happy to discuss your project.',

    contactAction: "Let's Talk",
  },

  ko: {
    availability: '새로운 프로젝트 및 채용 기회 환영',
    role: '독립 소프트웨어 개발자',

    headline: '가치를 만드는',
    headlineAccent: '소프트웨어를 개발합니다.',

    description:
      '기업과 스타트업을 위한 안정적인 웹 애플리케이션, 확장 가능한 백엔드 시스템 및 디지털 솔루션을 설계하고 개발합니다.',

    primaryAction: '프로젝트 문의',
    secondaryAction: '프로젝트 보기',

    location: '대한민국 거주',
    profileRole: '소프트웨어 개발자',
    expertiseLabel: '핵심 전문 분야',

    capabilities: {
      frontend: '웹 애플리케이션',
      backend: '백엔드 및 API',
      architecture: '소프트웨어 아키텍처',
      database: '데이터베이스 시스템',
    },

    projectsLabel: '포트폴리오',
    projectsTitle: '주요 프로젝트',

    projectsDescription:
      '실제 문제를 해결하고 현대적인 기술을 탐구하기 위해 개발한 애플리케이션과 소프트웨어 시스템입니다.',

    engineeringLabel: '연구 및 개발',
    engineeringTitle: '랩',

    engineeringDescription:
      '프로그래밍 언어, 네트워크, 분산 시스템 및 소프트웨어 엔지니어링의 핵심 기술을 탐구합니다.',

    playground: {
      label: '인터랙티브 랩',
      title: 'Playground',
      experiments: '06개 실험',
      description:
        '네트워크, 동시성, 분산 시스템 및 메모리 관리의 핵심 원리를 인터랙티브 시뮬레이션으로 탐구합니다.',
      action: 'Playground 체험',
    },

    skillsLabel: '기술',
    skillsTitle: '기술 전문성',

    skillsDescription:
      '안정적이고 유지보수가 쉬우며 확장 가능한 소프트웨어를 개발하기 위한 현대적인 기술과 개발 방법론입니다.',

    aboutLabel: '자기소개',
    aboutTitle: '개발자 소개',
    aboutAction: '더 알아보기',

    contactTitle: '함께 만들고 싶은 프로젝트가 있나요?',

    contactDescription:
      '새로운 애플리케이션 개발, 백엔드 구축 또는 기존 시스템 개선이 필요하다면 언제든지 문의해 주세요.',

    contactAction: '문의하기',
  },

  fr: {
    availability: 'Disponible pour de nouvelles opportunités',
    role: 'Développeur logiciel indépendant',

    headline: 'Créer des logiciels',
    headlineAccent: 'qui font la différence.',

    description:
      'Je conçois et développe des applications web fiables, des systèmes backend évolutifs et des solutions numériques pour les entreprises, les startups et les projets ambitieux.',

    primaryAction: 'Démarrer un projet',
    secondaryAction: 'Découvrir mes projets',

    location: 'Basé en Corée du Sud',
    profileRole: 'Développeur logiciel',
    expertiseLabel: 'Domaines d’expertise',

    capabilities: {
      frontend: 'Applications web',
      backend: 'Backend et API',
      architecture: 'Architecture logicielle',
      database: 'Bases de données',
    },

    projectsLabel: 'Portfolio',
    projectsTitle: 'Projets sélectionnés',

    projectsDescription:
      'Une sélection d’applications et de systèmes logiciels conçus pour résoudre des problèmes concrets et explorer les technologies modernes.',

    engineeringLabel: 'Recherche et développement',
    engineeringTitle: 'Lab',

    engineeringDescription:
      'Exploration des langages de programmation, des réseaux, des systèmes distribués et des fondamentaux du génie logiciel.',

    playground: {
      label: 'Lab interactif',
      title: 'Playground',
      experiments: '06 Expériences',
      description:
        'Explorez les réseaux, la concurrence, les systèmes distribués et la gestion de la mémoire à travers des simulations interactives.',
      action: 'Explorer le Playground',
    },

    skillsLabel: 'Technologies',
    skillsTitle: 'Expertise technique',

    skillsDescription:
      'Des technologies modernes et des pratiques d’ingénierie pour créer des logiciels fiables, maintenables et évolutifs.',

    aboutLabel: 'Présentation',
    aboutTitle: 'Derrière le code',
    aboutAction: 'En savoir plus',

    contactTitle: 'Vous avez un projet en tête ?',

    contactDescription:
      'Que vous ayez besoin d’une nouvelle application, d’un backend fiable ou d’améliorer un système existant, je serais ravi de discuter de votre projet.',

    contactAction: 'Discutons ensemble',
  },
} as const;

type SupportedLocale = keyof typeof content;

const technologies = [
  'Node.js',
  'TypeScript',
  'Go',
  'Java',
  'Spring Boot',
  'React',
  'Next.js',
  'PostgreSQL',
];

const playgroundTopics = [
  {
    label: 'DNS',
    color: '#38bdf8',
  },
  {
    label: 'Concurrency',
    color: '#a78bfa',
  },
  {
    label: 'Gossip Protocol',
    color: '#34d399',
  },
  {
    label: 'Memory',
    color: '#fbbf24',
  },
  {
    label: 'Load Balancing',
    color: '#60a5fa',
  },
  {
    label: 'TCP/IP',
    color: '#22d3ee',
  },
] as const;

export default function Home() {
  const locale = useLocale();
  const t = useTranslations();

  const copy = content[locale as SupportedLocale] ?? content.en;

  const homePath = `/${locale}`;

  const capabilities = [
    {
      icon: Globe2,
      title: copy.capabilities.frontend,
    },
    {
      icon: Server,
      title: copy.capabilities.backend,
    },
    {
      icon: Layers3,
      title: copy.capabilities.architecture,
    },
    {
      icon: Database,
      title: copy.capabilities.database,
    },
  ];

  return (
    <main>
      {/* Hero */}

      <section id="home" className="relative isolate overflow-hidden">
        <div className="site-container grid items-center gap-16 py-20 md:py-28 lg:min-h-[680px] lg:grid-cols-[1.35fr_0.65fr] lg:gap-20">
          {/* Introduction */}

          <div className="min-w-0">
            <div className="border-success/20 bg-success/5 text-success mb-8 inline-flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs font-medium">
              <span className="status-dot" />

              {copy.availability}
            </div>

            <p className="text-primary-light mb-5 text-sm font-semibold tracking-wide md:text-base">
              {copy.role}
            </p>

            <h1 className="text-foreground max-w-3xl text-[clamp(2.8rem,5.5vw,5rem)] leading-[1.08] font-bold tracking-[-0.055em]">
              {copy.headline}

              <span className="hero-gradient mt-2 block">
                {copy.headlineAccent}
              </span>
            </h1>

            <p className="text-text-secondary mt-7 max-w-xl text-base leading-relaxed md:text-lg md:leading-8">
              {copy.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href={`${homePath}/contact`} className="btn-primary">
                {copy.primaryAction}

                <ArrowUpRight size={18} />
              </Link>

              <Link href="#projects" className="btn-secondary">
                {copy.secondaryAction}

                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="text-text-muted mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
              <span className="inline-flex items-center gap-2">
                <MapPin size={15} />

                {copy.location}
              </span>

              <a
                href="https://github.com/joss12"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground inline-flex items-center gap-2 transition-colors"
              >
                <Github size={16} />
                GitHub
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>

          {/* Profile */}

          <div className="relative mx-auto w-full max-w-[360px] lg:mr-0 lg:ml-auto">
            <div
              aria-hidden="true"
              className="bg-primary/5 dark:bg-primary/10 absolute -inset-5 rounded-[40px] blur-3xl"
            />

            <div className="border-border bg-surface relative overflow-hidden rounded-3xl border p-3 shadow-2xl shadow-slate-900/15 dark:shadow-black/30">
              <div className="bg-background-secondary relative aspect-[4/5] overflow-hidden rounded-2xl">
                <Image
                  src="/photo/photo_final.jpeg"
                  alt="Eddy Mouity"
                  fill
                  priority
                  quality={90}
                  sizes="(max-width: 768px) 90vw, 360px"
                  className="object-cover object-top"
                />

                {/* Permanent dark photographic overlay */}

                <div
                  aria-hidden="true"
                  className="profile-photo-overlay pointer-events-none absolute inset-0"
                />

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-2xl font-semibold tracking-tight text-white">
                    Eddy Mouity
                  </p>

                  <p className="mt-1 text-sm text-slate-200">
                    {copy.profileRole}
                  </p>
                </div>
              </div>

              <div className="px-3 pt-5 pb-3">
                <p className="text-text-muted mb-3 text-[10px] font-semibold tracking-[0.16em] uppercase">
                  {copy.expertiseLabel}
                </p>

                <div className="flex flex-wrap gap-2">
                  {technologies.map((technology) => (
                    <span
                      key={technology}
                      className="border-border bg-background-secondary text-text-secondary rounded-md border px-2.5 py-1.5 text-[11px] font-medium"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise strip */}

      <section
        aria-label={copy.expertiseLabel}
        className="border-border bg-background-secondary/60 border-y"
      >
        <div className="site-container grid grid-cols-2 gap-3 py-5 lg:grid-cols-4 lg:gap-6 lg:py-7">
          {capabilities.map((capability) => {
            const Icon = capability.icon;

            return (
              <div
                key={capability.title}
                className="flex min-w-0 items-center gap-3 rounded-xl p-3 md:gap-4 md:p-4"
              >
                <div className="border-primary/15 bg-primary/10 text-primary-light flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border">
                  <Icon size={21} strokeWidth={1.7} />
                </div>

                <span className="text-text-secondary text-xs leading-relaxed font-medium md:text-sm">
                  {capability.title}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Selected projects */}

      <section id="projects" className="section-spacing section-divider">
        <div className="site-container">
          <div className="mb-12">
            <span className="section-label">{copy.projectsLabel}</span>

            <h2 className="section-title mt-4">{copy.projectsTitle}</h2>

            <p className="section-description mt-4">
              {copy.projectsDescription}
            </p>
          </div>

          <AnimatedProjects projects={projects} />
        </div>
      </section>

      {/* Commercial Case Studies */}

      <CommercialCaseStudies />

      {/* Technical expertise */}

      <section id="skills" className="section-spacing section-divider">
        <div className="site-container">
          <div className="mb-12">
            <span className="section-label">{copy.skillsLabel}</span>

            <h2 className="section-title mt-4">{copy.skillsTitle}</h2>

            <p className="section-description mt-4">{copy.skillsDescription}</p>
          </div>

          <AnimatedSkills />
        </div>
      </section>

      {/* Lab */}

      <section
        id="engineering"
        className="section-spacing section-divider bg-background-secondary/40"
      >
        <div className="site-container">
          <div className="mb-12">
            <span className="section-label">{copy.engineeringLabel}</span>

            <h2 className="section-title mt-4">{copy.engineeringTitle}</h2>

            <p className="section-description mt-4">
              {copy.engineeringDescription}
            </p>
          </div>

          {/* Playground */}

          <Link
            href={`${homePath}/playground`}
            className="group border-border bg-surface hover:border-primary/40 relative mb-8 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl border p-6 transition-all duration-300 sm:flex-row sm:items-center sm:p-8"
          >
            <div
              aria-hidden="true"
              className="via-primary pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent to-transparent"
            />

            <div
              aria-hidden="true"
              className="bg-primary/5 pointer-events-none absolute -top-32 -right-20 h-64 w-64 rounded-full blur-3xl"
            />

            <div className="relative min-w-0">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="border-primary/20 bg-primary/5 text-primary-light inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase">
                  <span className="bg-success h-1.5 w-1.5 animate-pulse rounded-full motion-reduce:animate-none" />

                  {copy.playground.label}
                </span>

                <span className="text-text-muted font-mono text-[10px] tracking-wider uppercase">
                  {copy.playground.experiments}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="border-primary/15 bg-primary/10 text-primary-light flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border">
                  <FlaskConical size={23} strokeWidth={1.7} />
                </div>

                <h3 className="text-foreground text-2xl font-semibold tracking-tight">
                  {copy.playground.title}
                </h3>
              </div>

              <p className="text-text-secondary mt-4 max-w-xl text-sm leading-7">
                {copy.playground.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {playgroundTopics.map((topic) => (
                  <span
                    key={topic.label}
                    style={{
                      color: `color-mix(
                        in srgb,
                        ${topic.color} 60%,
                        var(--foreground)
                      )`,

                      borderColor: `${topic.color}35`,

                      backgroundColor: `${topic.color}0D`,
                    }}
                    className="rounded-md border px-2.5 py-1 font-mono text-[10px]"
                  >
                    {topic.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-primary/20 bg-primary/5 text-primary-light group-hover:bg-primary/10 relative flex shrink-0 items-center justify-center gap-2 rounded-lg border px-5 py-3 text-sm font-medium transition-colors">
              {copy.playground.action}

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </div>
          </Link>

          <OtherProjects />
        </div>
      </section>

      {/* Services */}

      <Services />

      {/* Business Solutions */}

      <BusinessSolutions />

      {/* Development Process */}

      <DevelopmentProcess />

      {/* Development Packages */}

      <ServicePackages />

      {/* Project Estimator */}

      <EstimatorPreview />

      {/* Project Brief Builder */}

      <ProposalPreview />

      {/* About */}

      <section
        id="about"
        className="section-spacing section-divider bg-background-secondary/40"
      >
        <div className="site-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <span className="section-label">{copy.aboutLabel}</span>

            <h2 className="section-title mt-4">{copy.aboutTitle}</h2>
          </div>

          <div className="text-text-secondary space-y-5 text-base leading-8">
            <p>{t('about.p1')}</p>

            <p>{t('about.p2')}</p>

            <p>{t('about.p3')}</p>

            <Link
              href={`${homePath}/about`}
              className="text-primary-light hover:text-foreground mt-3 inline-flex items-center gap-2 text-sm font-semibold"
            >
              {copy.aboutAction}

              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Commercial FAQ */}

      <CommercialFAQ />

      {/* International Consultation Center */}

      <ConsultationCenter />

      {/* Contact CTA */}

      <section id="contact" className="section-spacing section-divider">
        <div className="site-container">
          <div className="border-border bg-surface relative isolate overflow-hidden rounded-3xl border px-6 py-14 text-center md:px-16 md:py-20">
            <div
              aria-hidden="true"
              className="bg-primary/5 dark:bg-primary/15 absolute -top-48 left-1/2 -z-10 h-[400px] w-[600px] -translate-x-1/2 rounded-full blur-[120px]"
            />

            <h2 className="text-foreground mx-auto max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">
              {copy.contactTitle}
            </h2>

            <p className="text-text-secondary mx-auto mt-6 max-w-xl text-base leading-7">
              {copy.contactDescription}
            </p>

            <div className="mt-9">
              <Link href={`${homePath}/contact`} className="btn-primary">
                {copy.contactAction}

                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
