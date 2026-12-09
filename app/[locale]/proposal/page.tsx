import type { Metadata } from 'next';

import Link from 'next/link';

import {
  ArrowLeft,
  ClipboardList,
  FileText,
  Globe2,
  ShieldCheck,
} from 'lucide-react';

import ProposalBuilder from '@/components/proposal/ProposalBuilder';


import {
  createSEOMetadata,
  resolveSEOLocale,
} from '@/lib/seo';

const content = {
  en: {
    title: 'Project Proposal Builder',
    description:
      'Define your business objectives, organize software requirements and generate a preliminary project brief.',
    label: 'Business Project Planning',
    back: 'Back to portfolio',
    languages: 'Multilingual',
    document: 'Downloadable project brief',
    privacy: 'Private planning session',
  },

  ko: {
    title: '프로젝트 기획서 작성 도구',
    description:
      '비즈니스 목표와 소프트웨어 요구사항을 정리하고 예비 프로젝트 기획서를 생성하세요.',
    label: '비즈니스 프로젝트 계획',
    back: '포트폴리오로 돌아가기',
    languages: '다국어 지원',
    document: '기획서 다운로드',
    privacy: '개인 프로젝트 계획',
  },

  fr: {
    title: 'Créateur de cahier des charges',
    description:
      'Définissez vos objectifs, organisez vos besoins logiciels et générez un cahier des charges préliminaire.',
    label: 'Planification de projet',
    back: 'Retour au portfolio',
    languages: 'Multilingue',
    document: 'Document téléchargeable',
    privacy: 'Session de planification privée',
  },
} as const;

type SupportedLocale = keyof typeof content;

interface ProposalPageProps {
  params: Promise<{
    locale: string;
  }>;
}

function getCopy(locale: string) {
  return content[locale as SupportedLocale] ?? content.en;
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
    'proposal',
  );
}

export default async function ProposalPage({
  params,
}: ProposalPageProps) {
  const { locale } = await params;
  const copy = getCopy(locale);

  return (
    <main className="section-spacing">
      <div className="site-container">
        <Link
          href={`/${locale}#project-proposal`}
          className="
            inline-flex items-center gap-2
            text-sm text-text-secondary
            transition-colors hover:text-primary-light
          "
        >
          <ArrowLeft size={16} />
          {copy.back}
        </Link>

        <header className="mb-10 mt-10">
          <div
            className="
              inline-flex items-center gap-2
              rounded-full border border-primary/20
              bg-primary/5 px-4 py-2
              text-xs font-medium text-primary-light
            "
          >
            <ClipboardList size={16} />
            {copy.label}
          </div>

          <h1
            className="
              mt-6 text-4xl font-bold
              tracking-tight sm:text-5xl lg:text-6xl
            "
          >
            <span className="hero-gradient">
              {copy.title}
            </span>
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-8 text-text-secondary sm:text-lg">
            {copy.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {[
              {
                icon: Globe2,
                label: copy.languages,
              },
              {
                icon: FileText,
                label: copy.document,
              },
              {
                icon: ShieldCheck,
                label: copy.privacy,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <span
                  key={item.label}
                  className="
                    inline-flex items-center gap-2
                    rounded-lg border border-border
                    bg-surface px-3 py-2
                    text-xs text-text-muted
                  "
                >
                  <Icon size={15} />
                  {item.label}
                </span>
              );
            })}
          </div>
        </header>

        <ProposalBuilder />
      </div>
    </main>
  );
}
