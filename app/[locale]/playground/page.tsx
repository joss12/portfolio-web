import type { Metadata } from 'next';

import Link from 'next/link';

import {
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  FlaskConical,
  Globe,
  Cpu,
  Network,
  Binary,
  Server,
  ArrowLeftRight,
} from 'lucide-react';

import DnsSimulator from '@/components/playground/DnsSimulator';
import WorkerPoolSimulator from '@/components/playground/WorkerPoolSimulator';
import GossipSimulator from '@/components/playground/GossipSimulator';
import MemorySimulator from '@/components/playground/MemorySimulator';
import LoadBalancerSimulator from '@/components/playground/LoadBalancerSimulator';
import TcpSimulator from '@/components/playground/TcpSimulator';

export const metadata: Metadata = {
  title: 'Playground',

  description:
    'Interactive experiments exploring networking, concurrency, distributed systems, memory management and backend infrastructure.',
};

const laboratories = [
  {
    id: 'dns',
    title: 'DNS Resolution',
    category: 'Network Engineering',
    icon: Globe,
    color: '#38bdf8',
    component: DnsSimulator,
  },
  {
    id: 'concurrency',
    title: 'Worker Pool',
    category: 'Concurrency Engineering',
    icon: Cpu,
    color: '#a78bfa',
    component: WorkerPoolSimulator,
  },
  {
    id: 'distributed',
    title: 'Gossip Protocol',
    category: 'Distributed Systems',
    icon: Network,
    color: '#34d399',
    component: GossipSimulator,
  },
  {
    id: 'memory',
    title: 'Memory Allocation',
    category: 'Low-Level Programming',
    icon: Binary,
    color: '#fbbf24',
    component: MemorySimulator,
  },
  {
    id: 'load-balancing',
    title: 'Load Balancing',
    category: 'Infrastructure Engineering',
    icon: Server,
    color: '#60a5fa',
    component: LoadBalancerSimulator,
  },
  {
    id: 'tcp',
    title: 'TCP Communication',
    category: 'Transport Layer',
    icon: ArrowLeftRight,
    color: '#22d3ee',
    component: TcpSimulator,
  },
] as const;

interface PlaygroundPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default async function PlaygroundPage({
  params,
}: PlaygroundPageProps) {
  const { locale } = await params;

  return (
    <main
      id="playground-top"
      className="section-spacing"
    >
      <div className="site-container">

        {/* Back navigation */}

        <Link
          href={`/${locale}#engineering`}
          className="
            inline-flex items-center gap-2
            text-sm text-text-secondary
            transition-colors
            hover:text-primary-light
          "
        >
          <ArrowLeft size={16} />

          {locale === 'ko'
            ? 'Lab으로 돌아가기'
            : locale === 'fr'
              ? 'Retour au Lab'
              : 'Back to Lab'}
        </Link>

        {/* Playground introduction */}

        <header className="mb-12 mt-10">
          <div
            className="
              inline-flex items-center gap-2
              rounded-full border border-primary/20
              bg-primary/5 px-4 py-2
              text-xs font-medium
              text-primary-light
            "
          >
            <FlaskConical size={15} />

            Interactive Engineering Laboratory
          </div>

          <h1
            className="
              mt-6 text-4xl font-bold
              tracking-tight
              sm:text-5xl lg:text-6xl
            "
          >
            <span className="hero-gradient">
              Playground
            </span>
          </h1>

          <p
            className="
              mt-6 max-w-3xl text-base
              leading-8 text-text-secondary
              sm:text-lg
            "
          >
            Explore the engineering principles behind
            modern software systems through interactive
            simulations, network experiments, concurrency
            models and distributed architectures.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {[
              'Interactive Simulations',
              'Computer Systems',
              'Software Engineering',
            ].map((label) => (
              <span
                key={label}
                className="
                  rounded-md border border-border
                  bg-surface px-3 py-1.5
                  font-mono text-xs
                  text-text-secondary
                "
              >
                {label}
              </span>
            ))}
          </div>
        </header>

        {/* Laboratory directory */}

        <section
          id="laboratory-directory"
          className="
            mb-14 scroll-mt-28
            rounded-2xl border border-border
            bg-surface p-6
          "
        >
          <style>{`
            .playground-lab-link {
              position: relative;
              overflow: hidden;

              transition:
                border-color 300ms ease,
                box-shadow 300ms ease,
                transform 300ms ease;
            }

            .playground-lab-link::before {
              content: '';
              position: absolute;
              top: 0;
              left: 0;
              right: 0;
              height: 1px;

              background: linear-gradient(
                90deg,
                transparent,
                var(--lab-color),
                transparent
              );

              background-size: 200% 100%;

              animation:
                playground-lab-flow
                4s linear infinite;

              opacity: 0.7;
            }

            .playground-lab-link:hover {
              transform: translateY(-3px);

              border-color: color-mix(
                in srgb,
                var(--lab-color) 45%,
                var(--border)
              );

              box-shadow:
                0 8px 24px color-mix(
                  in srgb,
                  var(--lab-color) 8%,
                  transparent
                );
            }

            @keyframes playground-lab-flow {
              from {
                background-position: 200% 0;
              }

              to {
                background-position: 0% 0;
              }
            }

            @media (prefers-reduced-motion: reduce) {
              .playground-lab-link::before {
                animation: none;
              }

              .playground-lab-link:hover {
                transform: none;
              }
            }
          `}</style>

          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <FlaskConical
                size={20}
                className="text-primary-light"
              />

              <h2 className="text-lg font-semibold text-foreground">
                Explore the Laboratories
              </h2>
            </div>

            <span
              className="
                inline-flex items-center gap-2
                rounded-full border border-success/20
                bg-success/5 px-3 py-1.5
                font-mono text-[11px]
                text-success
              "
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-success" />

              {laboratories.length} AVAILABLE
            </span>
          </div>

          <nav
            aria-label="Playground laboratories"
            className="
              grid gap-3
              sm:grid-cols-2 lg:grid-cols-3
              xl:grid-cols-6
            "
          >
            {laboratories.map((lab) => {
              const Icon = lab.icon;

              return (
                <a
                  key={lab.id}
                  href={`#${lab.id}`}
                  style={
                    {
                      '--lab-color': lab.color,
                    } as React.CSSProperties
                  }
                  className="
                    playground-lab-link
                    group rounded-xl
                    border border-border
                    bg-background-secondary/40
                    p-4
                  "
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      style={{
                        color: lab.color,
                        backgroundColor:
                          `${lab.color}12`,
                      }}
                      className="
                        flex h-10 w-10
                        items-center justify-center
                        rounded-lg
                      "
                    >
                      <Icon size={20} />
                    </div>

                    <ArrowUpRight
                      size={14}
                      className="
                        text-text-muted
                        transition-transform
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                      "
                    />
                  </div>

                  <h3 className="mt-4 text-xs font-semibold text-foreground">
                    {lab.title}
                  </h3>

                  <p className="mt-2 text-[10px] leading-5 text-text-muted">
                    {lab.category}
                  </p>
                </a>
              );
            })}
          </nav>
        </section>

        {/* Interactive laboratories */}

        {laboratories.map((lab) => {
          const Icon = lab.icon;

          const Simulator = lab.component;

          return (
            <section
              key={lab.id}
              id={lab.id}
              className="mb-16 scroll-mt-28"
            >
              <div
                className="
                  mb-6 flex flex-wrap
                  items-center justify-between gap-4
                "
              >
                <div className="flex items-center gap-3">
                  <Icon
                    size={22}
                    style={{
                      color: lab.color,
                    }}
                  />

                  <h2
                    className="
                      text-2xl font-semibold
                      tracking-tight text-foreground
                    "
                  >
                    {lab.category}
                  </h2>
                </div>

                <span
                  className="
                    inline-flex items-center gap-2
                    rounded-full border border-success/20
                    bg-success/5 px-3 py-1.5
                    text-xs text-success
                  "
                >
                  <span className="h-2 w-2 animate-pulse rounded-full bg-success" />

                  Available
                </span>
              </div>

              <Simulator />

              <div className="mt-5 flex justify-end">
                <a
                  href="#laboratory-directory"
                  className="
                    inline-flex items-center gap-2
                    text-xs text-text-muted
                    transition-colors
                    hover:text-primary-light
                  "
                >
                  <ArrowUp size={13} />

                  Back to laboratories
                </a>
              </div>
            </section>
          );
        })}

        {/* Playground footer */}

        <footer className="border-t border-border pt-10">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <FlaskConical
                  size={20}
                  className="text-primary-light"
                />

                <h2 className="text-lg font-semibold text-foreground">
                  Built for exploration
                </h2>
              </div>

              <p className="mt-4 text-sm leading-7 text-text-secondary">
                These interactive experiments are
                designed to make software engineering
                concepts easier to understand through
                visualization, experimentation and
                observation.
              </p>

              <p className="mt-3 text-xs leading-6 text-text-muted">
                All simulations execute locally in
                your browser. No real infrastructure
                or network traffic is generated.
              </p>
            </div>

            <a
              href="#playground-top"
              className="btn-secondary"
            >
              <ArrowUp size={15} />

              Back to top
            </a>
          </div>
        </footer>

      </div>
    </main>
  );
}
