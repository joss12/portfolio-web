import type { Metadata } from 'next';

import Link from 'next/link';

import {
  ArrowLeft,
  Calculator,
  Globe2,
  ShieldCheck,
} from 'lucide-react';

import ProjectEstimator from '@/components/estimator/ProjectEstimator';


import {
  createSEOMetadata,
  resolveSEOLocale,
} from '@/lib/seo';

const content = {
  en: {
    title: 'Project Estimator',

    metadataDescription:
      'Explore illustrative software project budgets and development timelines with an interactive estimation simulator.',

    label: 'Project Planning',

    description:
      'Explore different project configurations and discover how your requirements influence estimated development costs and timelines.',

    back: 'Back to portfolio',

    international: 'International currencies',

    private: 'No personal information required',

    simulation: 'Simulation only',
  },

  ko: {
    title: '프로젝트 견적 시뮬레이터',

    metadataDescription:
      '인터랙티브 시뮬레이터를 통해 소프트웨어 프로젝트의 예상 비용 및 개발 일정을 확인하세요.',

    label: '프로젝트 계획',

    description:
      '다양한 프로젝트 구성을 탐색하고 요구사항이 예상 개발 비용 및 일정에 미치는 영향을 확인하세요.',

    back: '포트폴리오로 돌아가기',

    international: '다양한 국제 통화',

    private: '개인정보 입력 불필요',

    simulation: '시뮬레이션 전용',
  },

  fr: {
    title: 'Estimateur de projet',

    metadataDescription:
      'Explorez les budgets et délais indicatifs de projets logiciels grâce à un simulateur interactif.',

    label: 'Planification de projet',

    description:
      'Explorez différentes configurations et découvrez comment vos besoins influencent les coûts et délais estimés de développement.',

    back: 'Retour au portfolio',

    international: 'Devises internationales',

    private: 'Aucune donnée personnelle requise',

    simulation: 'Simulation uniquement',
  },
} as const;

type SupportedLocale = keyof typeof content;

interface EstimatorPageProps {
  params: Promise<{
    locale: string;
  }>;
}

function getCopy(locale: string) {
  return (
    content[locale as SupportedLocale] ??
    content.en
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{
    locale: string;
  }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return createSEOMetadata(
    resolveSEOLocale(locale),
    'estimator',
  );
}

export default async function EstimatorPage({
  params,
}: EstimatorPageProps) {
  const { locale } = await params;

  const copy = getCopy(locale);

  return (
    <main className="section-spacing">
      <div className="site-container">

        <Link
          href={`/${locale}`}
          className="
            inline-flex items-center
            gap-2 text-sm
            text-text-secondary
            transition-colors
            hover:text-primary-light
          "
        >
          <ArrowLeft size={16} />

          {copy.back}
        </Link>

        <header className="mb-10 mt-10">
          <div
            className="
              inline-flex items-center
              gap-2 rounded-full
              border border-primary/20
              bg-primary/5 px-4 py-2
              text-xs font-medium
              text-primary-light
            "
          >
            <Calculator size={15} />

            {copy.label}
          </div>

          <h1
            className="
              mt-6 text-4xl font-bold
              tracking-tight
              sm:text-5xl lg:text-6xl
            "
          >
            <span className="hero-gradient">
              {copy.title}
            </span>
          </h1>

          <p
            className="
              mt-5 max-w-3xl
              text-base leading-8
              text-text-secondary
              sm:text-lg
            "
          >
            {copy.description}
          </p>

          <div
            className="
              mt-6 flex flex-wrap
              gap-3 text-xs
              text-text-muted
            "
          >
            <span
              className="
                inline-flex items-center
                gap-2 rounded-lg
                border border-border
                bg-surface px-3 py-2
              "
            >
              <Globe2 size={14} />

              {copy.international}
            </span>

            <span
              className="
                inline-flex items-center
                gap-2 rounded-lg
                border border-border
                bg-surface px-3 py-2
              "
            >
              <ShieldCheck size={14} />

              {copy.private}
            </span>

            <span
              className="
                inline-flex items-center
                gap-2 rounded-lg
                border border-amber-500/20
                bg-amber-500/5 px-3 py-2
                text-amber-500
              "
            >
              <Calculator size={14} />

              {copy.simulation}
            </span>
          </div>
        </header>

        <ProjectEstimator />

      </div>
    </main>
  );
}
