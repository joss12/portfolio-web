'use client';

import Link from 'next/link';
import { useLocale } from 'next-intl';

import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ClipboardList,
  FileText,
  Layers3,
  ShieldCheck,
  Target,
  Wallet,
} from 'lucide-react';

const content = {
  en: {
    label: 'Project Planning',
    title: 'Have an idea? Give it structure.',
    description:
      'Define your business goals, select the functionality you need and generate a structured project brief before beginning development.',
    action: 'Build Your Project Brief',
    notice:
      'Free planning tool. No registration or commitment required.',
    document: 'Your project brief',
    items: [
      'Business information',
      'Project objectives',
      'Functional requirements',
      'Budget & delivery preferences',
    ],
    result: 'Downloadable project brief',
  },

  ko: {
    label: '프로젝트 계획',
    title: '아이디어를 체계적으로 정리하세요.',
    description:
      '비즈니스 목표를 설정하고 필요한 기능을 선택하여 개발을 시작하기 전에 프로젝트 기획서를 작성하세요.',
    action: '프로젝트 기획서 작성',
    notice:
      '무료 계획 도구입니다. 회원가입 및 계약 의무가 없습니다.',
    document: '프로젝트 기획서',
    items: [
      '비즈니스 정보',
      '프로젝트 목표',
      '기능 요구사항',
      '예산 및 개발 일정',
    ],
    result: '다운로드 가능한 기획서',
  },

  fr: {
    label: 'Planification de projet',
    title: 'Une idée ? Donnez-lui une structure.',
    description:
      'Définissez vos objectifs, sélectionnez les fonctionnalités nécessaires et générez un cahier des charges avant de commencer le développement.',
    action: 'Créer votre cahier des charges',
    notice:
      'Outil gratuit, sans inscription ni engagement.',
    document: 'Votre cahier des charges',
    items: [
      'Informations professionnelles',
      'Objectifs du projet',
      'Besoins fonctionnels',
      'Budget et délais souhaités',
    ],
    result: 'Document téléchargeable',
  },
} as const;

const icons = [
  Building2,
  Target,
  Layers3,
  Wallet,
];

type SupportedLocale = keyof typeof content;

export default function ProposalPreview() {
  const locale = useLocale();

  const copy =
    content[locale as SupportedLocale] ?? content.en;

  return (
    <section
      id="project-proposal"
      className="
        section-spacing section-divider
        scroll-mt-24
      "
    >
      <style>{`
        @keyframes proposal-preview-flow {
          from {
            background-position: 200% 0;
          }

          to {
            background-position: 0% 0;
          }
        }

        @keyframes proposal-preview-float {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-7px);
          }
        }

        @keyframes proposal-preview-scan {
          0% {
            top: -10%;
            opacity: 0;
          }

          15% {
            opacity: 0.65;
          }

          85% {
            opacity: 0.65;
          }

          100% {
            top: 110%;
            opacity: 0;
          }
        }

        .proposal-preview-line {
          background: linear-gradient(
            90deg,
            transparent,
            #60a5fa,
            #34d399,
            #a78bfa,
            transparent
          );

          background-size: 200% 100%;

          animation:
            proposal-preview-flow
            7s linear infinite;
        }

        .proposal-preview-document {
          animation:
            proposal-preview-float
            6s ease-in-out infinite;
        }

        .proposal-preview-scan {
          animation:
            proposal-preview-scan
            7s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .proposal-preview-line,
          .proposal-preview-document,
          .proposal-preview-scan {
            animation: none;
          }

          .proposal-preview-scan {
            display: none;
          }
        }
      `}</style>

      <div className="site-container">
        <div
          className="
            relative isolate overflow-hidden
            rounded-3xl border border-border
            bg-surface
          "
        >
          <div
            aria-hidden="true"
            className="
              proposal-preview-line
              pointer-events-none absolute
              inset-x-0 top-0 h-px
            "
          />

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -right-24 -top-32 -z-10
              h-96 w-96 rounded-full
              bg-primary/10 blur-[120px]
            "
          />

          <div
            className="
              grid items-center gap-12
              p-7 sm:p-12
              lg:grid-cols-[1.15fr_0.85fr]
              lg:gap-16 lg:p-16
            "
          >
            {/* Commercial content */}

            <div className="min-w-0">
              <div
                className="
                  inline-flex items-center gap-2
                  rounded-full border border-primary/20
                  bg-primary/5 px-4 py-2
                  text-xs font-medium text-primary-light
                "
              >
                <ClipboardList size={15} />
                {copy.label}
              </div>

              <h2
                className="
                  mt-6 text-3xl font-bold
                  tracking-[-0.035em]
                  text-foreground sm:text-4xl lg:text-5xl
                "
              >
                {copy.title}
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-8 text-text-secondary sm:text-base">
                {copy.description}
              </p>

              <Link
                href={`/${locale}/proposal`}
                className="btn-primary group mt-8"
              >
                {copy.action}

                <ArrowUpRight
                  size={17}
                  className="
                    transition-transform
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                    motion-reduce:transform-none
                  "
                />
              </Link>

              <div className="mt-5 flex items-start gap-2">
                <ShieldCheck
                  size={16}
                  className="mt-1 shrink-0 text-success"
                />

                <p className="text-xs leading-6 text-text-muted">
                  {copy.notice}
                </p>
              </div>
            </div>

            {/* Animated document preview */}

            <div
              className="
                proposal-preview-document
                relative overflow-hidden
                rounded-2xl border border-border
                bg-background
                shadow-xl shadow-slate-900/5
                dark:shadow-black/20
              "
            >
              <div
                aria-hidden="true"
                className="
                  proposal-preview-scan
                  pointer-events-none absolute
                  inset-x-0 z-10 h-12
                  bg-linear-to-b
                  from-transparent
                  via-primary/5
                  to-transparent
                "
              />

              <div className="flex items-center gap-3 border-b border-border p-5">
                <div
                  className="
                    flex h-12 w-12 items-center
                    justify-center rounded-xl
                    border border-primary/15
                    bg-primary/10 text-primary-light
                  "
                >
                  <FileText size={24} strokeWidth={1.7} />
                </div>

                <h3 className="text-sm font-semibold text-foreground">
                  {copy.document}
                </h3>
              </div>

              <div className="space-y-3 p-5">
                {copy.items.map((item, index) => {
                  const Icon = icons[index];

                  return (
                    <div
                      key={item}
                      className="
                        flex items-center gap-3
                        rounded-xl border border-border
                        bg-surface p-4
                      "
                    >
                      <Icon
                        size={19}
                        className="shrink-0 text-primary-light"
                      />

                      <span className="min-w-0 flex-1 text-xs leading-6 text-text-secondary">
                        {item}
                      </span>

                      <CheckCircle2
                        size={16}
                        className="shrink-0 text-success"
                        aria-hidden="true"
                      />
                    </div>
                  );
                })}

                <div
                  className="
                    mt-5 flex items-center
                    justify-center gap-2
                    rounded-xl border border-success/20
                    bg-success/5 p-4
                    text-center text-xs text-success
                  "
                >
                  <FileText size={17} className="shrink-0" />
                  {copy.result}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
