'use client';

import Link from 'next/link';
import { useLocale } from 'next-intl';
import type { CSSProperties } from 'react';

import { Network, Cpu, Layers3, Binary, ArrowUpRight } from 'lucide-react';

import TechnologySphere from './TechnologySphere';

const disciplines = [
  {
    id: 'network',
    icon: Network,
    color: '#38BDF8',
    lightColor: '#036B91',
    topics: ['TCP/IP', 'UDP', 'DNS', 'Sockets'],
  },
  {
    id: 'concurrency',
    icon: Cpu,
    color: '#A78BFA',
    lightColor: '#6941B5',
    topics: ['Goroutines', 'Threads', 'Synchronization', 'Parallelism'],
  },
  {
    id: 'distributed',
    icon: Layers3,
    color: '#34D399',
    lightColor: '#17634E',
    topics: ['Replication', 'Consistency', 'Coordination', 'Fault tolerance'],
  },
  {
    id: 'lowLevel',
    icon: Binary,
    color: '#FBBF24',
    lightColor: '#85530B',
    topics: [
      'Memory',
      'Pointers',
      'Operating systems',
      'Computer architecture',
    ],
  },
] as const;

const content = {
  en: {
    occasionalDescription:
      'C/C++ — occasional experimentation and low-level programming, approximately 3–5 times per year.',

    engineeringLabel: 'Long-term engineering goals',

    engineeringTitle: 'Software Engineering',

    engineeringDescription:
      'Beyond application development, my ambition is to develop deep expertise in computer systems and the engineering principles behind reliable, efficient software.',

    network: {
      title: 'Network Programming',
      description:
        'Understanding network protocols, socket programming and communication between software systems.',
    },

    concurrency: {
      title: 'Concurrency',
      description:
        'Designing efficient concurrent and parallel software through synchronization and resource management.',
    },

    distributed: {
      title: 'Distributed Systems',
      description:
        'Exploring replication, consistency, coordination and fault-tolerant system architectures.',
    },

    lowLevel: {
      title: 'Low-Level Programming',
      description:
        'Understanding memory, operating systems and the relationship between software and hardware.',
    },

    labAction: 'Explore my Lab',
  },

  ko: {
    occasionalDescription:
      'C/C++ — 실험 및 저수준 프로그래밍을 위해 연간 약 3~5회 사용합니다.',

    engineeringLabel: '장기적인 기술 목표',

    engineeringTitle: '소프트웨어 엔지니어링',

    engineeringDescription:
      '애플리케이션 개발을 넘어 컴퓨터 시스템과 안정적이고 효율적인 소프트웨어를 위한 엔지니어링 원리에 대한 전문성을 갖추는 것이 목표입니다.',

    network: {
      title: '네트워크 프로그래밍',
      description:
        '네트워크 프로토콜, 소켓 프로그래밍 및 시스템 간 통신 원리를 학습합니다.',
    },

    concurrency: {
      title: '동시성',
      description:
        '동기화와 자원 관리를 통해 효율적인 동시 및 병렬 소프트웨어 설계 역량을 키웁니다.',
    },

    distributed: {
      title: '분산 시스템',
      description:
        '복제, 일관성, 조정 및 장애 허용 시스템 아키텍처를 연구합니다.',
    },

    lowLevel: {
      title: '저수준 프로그래밍',
      description:
        '메모리, 운영체제 및 소프트웨어와 하드웨어의 상호작용을 이해합니다.',
    },

    labAction: 'Lab 둘러보기',
  },

  fr: {
    occasionalDescription:
      'C/C++ — expérimentation et programmation bas niveau, environ 3 à 5 fois par an.',

    engineeringLabel: 'Objectifs techniques à long terme',

    engineeringTitle: 'Ingénierie logicielle',

    engineeringDescription:
      'Au-delà du développement applicatif, mon ambition est de développer une expertise approfondie en systèmes informatiques et en ingénierie de logiciels fiables et efficaces.',

    network: {
      title: 'Programmation réseau',
      description:
        'Comprendre les protocoles réseau, la programmation socket et les communications entre systèmes.',
    },

    concurrency: {
      title: 'Concurrence',
      description:
        'Concevoir des logiciels concurrents et parallèles efficaces grâce à la synchronisation et à la gestion des ressources.',
    },

    distributed: {
      title: 'Systèmes distribués',
      description:
        'Explorer la réplication, la cohérence, la coordination et les architectures tolérantes aux pannes.',
    },

    lowLevel: {
      title: 'Programmation bas niveau',
      description:
        'Comprendre la mémoire, les systèmes d’exploitation et les interactions entre logiciels et matériel.',
    },

    labAction: 'Explorer mon Lab',
  },
} as const;

export default function AnimatedSkills() {
  const locale = useLocale();

  const language = locale === 'ko' || locale === 'fr' ? locale : 'en';

  const copy = content[language];

  return (
    <div className="space-y-12">
      <style>{`
.engineering-discipline > div:last-child > span {
  --topic-color: var(--discipline-color);

  animation: technology-motion 3.2s ease-in-out infinite;
}

/* Network Programming */

.engineering-discipline:nth-child(1) > div:last-child > span:nth-child(1) {
  --topic-color: #38bdf8;
}

.engineering-discipline:nth-child(1) > div:last-child > span:nth-child(2) {
  --topic-color: #22d3ee;
}

.engineering-discipline:nth-child(1) > div:last-child > span:nth-child(3) {
  --topic-color: #60a5fa;
}

.engineering-discipline:nth-child(1) > div:last-child > span:nth-child(4) {
  --topic-color: #2dd4bf;
}

/* Concurrency */

.engineering-discipline:nth-child(2) > div:last-child > span:nth-child(1) {
  --topic-color: #22d3ee;
}

.engineering-discipline:nth-child(2) > div:last-child > span:nth-child(2) {
  --topic-color: #a78bfa;
}

.engineering-discipline:nth-child(2) > div:last-child > span:nth-child(3) {
  --topic-color: #c084fc;
}

.engineering-discipline:nth-child(2) > div:last-child > span:nth-child(4) {
  --topic-color: #f472b6;
}

/* Distributed Systems */

.engineering-discipline:nth-child(3) > div:last-child > span:nth-child(1) {
  --topic-color: #34d399;
}

.engineering-discipline:nth-child(3) > div:last-child > span:nth-child(2) {
  --topic-color: #4ade80;
}

.engineering-discipline:nth-child(3) > div:last-child > span:nth-child(3) {
  --topic-color: #2dd4bf;
}

.engineering-discipline:nth-child(3) > div:last-child > span:nth-child(4) {
  --topic-color: #a3e635;
}

/* Low-Level Programming */

.engineering-discipline:nth-child(4) > div:last-child > span:nth-child(1) {
  --topic-color: #fbbf24;
}

.engineering-discipline:nth-child(4) > div:last-child > span:nth-child(2) {
  --topic-color: #fb923c;
}

.engineering-discipline:nth-child(4) > div:last-child > span:nth-child(3) {
  --topic-color: #facc15;
}

.engineering-discipline:nth-child(4) > div:last-child > span:nth-child(4) {
  --topic-color: #f87171;
}

/* Sequential animation */

.engineering-discipline > div:last-child > span:nth-child(1) {
  animation-delay: 0s;
}

.engineering-discipline > div:last-child > span:nth-child(2) {
  animation-delay: -2.4s;
}

.engineering-discipline > div:last-child > span:nth-child(3) {
  animation-delay: -1.6s;
}

.engineering-discipline > div:last-child > span:nth-child(4) {
  animation-delay: -0.8s;
}

/* Continuous colored animation */

@keyframes technology-motion {
  0%, 100% {
    transform: translateY(0) scale(1);

    color: var(--topic-color);

    text-shadow:
      0 0 2px var(--topic-color);
  }

  15% {
    transform: translateY(-2px) scale(1.03);

    color: var(--topic-color);

    text-shadow:
      0 0 4px var(--topic-color),
      0 0 8px var(--topic-color);
  }

  25% {
    transform: translateY(-4px) scale(1.06);

    color: var(--foreground);

    text-shadow:
      0 0 4px var(--topic-color),
      0 0 8px var(--topic-color),
      0 0 14px var(--topic-color);
  }

  40% {
    transform: translateY(0) scale(1);

    color: var(--topic-color);

    text-shadow:
      0 0 2px var(--topic-color);
  }
}

/* Titanium light theme */

:root[data-theme='light']
.engineering-discipline > div:last-child > span {
  --topic-color: var(--discipline-light);
}

/* Accessibility */

@media (prefers-reduced-motion: reduce) {
  .engineering-discipline > div:last-child > span {
    animation: none;
    color: var(--topic-color);
  }
}    `}</style>

      {/* Interactive technology visualization */}

      <div>
        <TechnologySphere />

        <p className="text-text-muted flex items-start justify-center gap-2.5 text-xs leading-6">
          <span
            aria-hidden="true"
            className="bg-warning mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
          />

          {copy.occasionalDescription}
        </p>
      </div>

      {/* Software engineering ambitions */}

      <section className="border-border border-t pt-12">
        <div className="mb-8 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="section-label">{copy.engineeringLabel}</span>

            <h3 className="text-foreground mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              {copy.engineeringTitle}
            </h3>

            <p className="text-text-secondary mt-4 max-w-3xl text-sm leading-7 sm:text-base">
              {copy.engineeringDescription}
            </p>
          </div>

          <Link
            href={`/${locale}#engineering`}
            className="btn-secondary shrink-0"
          >
            {copy.labAction}

            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {disciplines.map((discipline) => {
            const Icon = discipline.icon;

            const details = copy[discipline.id];

            return (
              <article
                key={discipline.id}
                className="engineering-discipline border-border bg-surface hover:border-border-hover hover:bg-surface-hover dark:bg-surface/60 dark:hover:bg-surface/60 relative flex flex-col overflow-hidden rounded-xl border p-5 shadow-sm shadow-black/5 transition-colors duration-300"
                style={
                  {
                    '--discipline-dark': discipline.color,

                    '--discipline-light': discipline.lightColor,
                  } as CSSProperties
                }
              >
                <div
                  aria-hidden="true"
                  className="engineering-discipline-accent absolute inset-x-0 top-0 h-px"
                />

                <div className="mb-5 flex items-center justify-between">
                  <div className="engineering-discipline-icon flex h-10 w-10 items-center justify-center rounded-lg">
                    <Icon size={22} strokeWidth={1.7} />
                  </div>
                </div>

                <h4 className="text-foreground text-base font-semibold tracking-tight">
                  {details.title}
                </h4>

                <p className="text-text-secondary mt-3 mb-5 flex-1 text-xs leading-6">
                  {details.description}
                </p>

                <div className="border-border flex flex-wrap gap-1.5 border-t pt-4">
                  {discipline.topics.map((topic) => (
                    <span
                      key={topic}
                      className="bg-background-secondary text-text-secondary dark:text-text-muted rounded-md px-2 py-1 font-mono text-[10px]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
