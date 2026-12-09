'use client';

import {
  useEffect,
  useState,
} from 'react';

import {
  Activity,
  Check,
  Circle,
  Database,
  Globe,
  Monitor,
  Network,
  Pause,
  Play,
  RotateCcw,
  Server,
  Terminal,
} from 'lucide-react';

const stages = [
  {
    id: 'client',
    name: 'Client',
    icon: Monitor,
    description: 'DNS query initialized',
    color: '#38bdf8',
  },
  {
    id: 'resolver',
    name: 'Resolver',
    icon: Server,
    description: 'Recursive resolver contacted',
    color: '#60a5fa',
  },
  {
    id: 'root',
    name: 'Root',
    icon: Globe,
    description: 'Root nameserver queried',
    color: '#a78bfa',
  },
  {
    id: 'tld',
    name: 'TLD',
    icon: Network,
    description: 'TLD nameserver located',
    color: '#34d399',
  },
  {
    id: 'authoritative',
    name: 'Authoritative',
    icon: Database,
    description: 'Authoritative nameserver contacted',
    color: '#fbbf24',
  },
] as const;

type SimulationStatus =
  | 'idle'
  | 'running'
  | 'paused'
  | 'completed';

interface LogEntry {
  id: number;
  message: string;
  type: 'info' | 'success';
}

function normalizeDomain(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .split('/')[0]
    .replace(/\.$/, '');
}

function isValidDomain(value: string): boolean {
  if (value.length > 253) {
    return false;
  }

  return /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(
    value,
  );
}

export default function DnsSimulator() {
  const [domain, setDomain] = useState('example.com');

  const [activeDomain, setActiveDomain] =
    useState('example.com');

  const [status, setStatus] =
    useState<SimulationStatus>('idle');

  const [currentStage, setCurrentStage] =
    useState(-1);

  const [logs, setLogs] =
    useState<LogEntry[]>([]);

  const [error, setError] = useState('');

  const [speed, setSpeed] = useState(900);

  const isRunning = status === 'running';

  const isPaused = status === 'paused';

  const isCompleted = status === 'completed';

  const progress =
    isCompleted
      ? 100
      : Math.max(
          0,
          Math.round(
            ((currentStage + 1) / (stages.length + 1)) *
              100,
          ),
        );

  useEffect(() => {
    if (status !== 'running') {
      return;
    }

    const timer = window.setTimeout(() => {
      const nextStage = currentStage + 1;

      if (nextStage >= stages.length) {
        setStatus('completed');

        setLogs((previous) => [
          ...previous,
          {
            id: previous.length,
            message: `Simulated DNS response for ${activeDomain}: 192.0.2.10`,
            type: 'success',
          },
        ]);

        return;
      }

      const stage = stages[nextStage];

      setCurrentStage(nextStage);

      setLogs((previous) => [
        ...previous,
        {
          id: previous.length,
          message: `${stage.description} — ${activeDomain}`,
          type: 'info',
        },
      ]);
    }, speed);

    return () => {
      window.clearTimeout(timer);
    };
  }, [
    status,
    currentStage,
    activeDomain,
    speed,
  ]);

  function startSimulation() {
    const normalized = normalizeDomain(domain);

    if (!isValidDomain(normalized)) {
      setError('Enter a valid domain name.');
      return;
    }

    setError('');
    setActiveDomain(normalized);
    setCurrentStage(-1);
    setLogs([]);
    setStatus('running');
  }

  function pauseSimulation() {
    if (status === 'running') {
      setStatus('paused');
    }
  }

  function resumeSimulation() {
    if (status === 'paused') {
      setStatus('running');
    }
  }

  function resetSimulation() {
    setStatus('idle');
    setCurrentStage(-1);
    setLogs([]);
    setError('');
  }

  return (
    <article
      className="
        overflow-hidden rounded-2xl
        border border-border bg-surface
        dark:bg-surface/60
      "
    >
      <style>{`
        @keyframes dns-node-pulse {
          0%, 100% {
            box-shadow: 0 0 0 0 transparent;
          }

          50% {
            box-shadow:
              0 0 18px
              color-mix(
                in srgb,
                var(--dns-node-color) 40%,
                transparent
              );
          }
        }

        @keyframes dns-data-flow {
          from {
            background-position: 200% 0;
          }

          to {
            background-position: 0% 0;
          }
        }

        @keyframes dns-log-enter {
          from {
            opacity: 0;
            transform: translateY(5px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .dns-simulator-node-active {
          animation:
            dns-node-pulse 1.8s ease-in-out infinite;
        }

        .dns-simulator-connection {
          background: linear-gradient(
            90deg,
            transparent,
            #38bdf8,
            #93c5fd,
            #38bdf8,
            transparent
          );

          background-size: 200% 100%;

          animation:
            dns-data-flow 1.5s linear infinite;
        }

        .dns-simulator-log {
          animation:
            dns-log-enter 250ms ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .dns-simulator-node-active,
          .dns-simulator-connection,
          .dns-simulator-log {
            animation: none;
          }
        }
      `}</style>

      {/* Header */}

      <header
        className="
          flex flex-wrap items-center
          justify-between gap-4
          border-b border-border
          px-6 py-5
        "
      >
        <div className="flex items-center gap-3">
          <div
            className="
              flex h-11 w-11 items-center
              justify-center rounded-xl
              bg-primary/10 text-primary-light
            "
          >
            <Globe size={23} />
          </div>

          <div>
            <h3
              className="
                font-semibold
                text-foreground
              "
            >
              DNS Resolution Simulator
            </h3>

            <p className="mt-1 text-xs text-text-muted">
              Interactive network engineering simulation
            </p>
          </div>
        </div>

        <div
          className="
            flex items-center gap-2
            rounded-full border border-border
            px-3 py-1.5 text-[11px]
            font-mono text-text-secondary
          "
        >
          <Activity
            size={13}
            className={
              isRunning
                ? 'animate-pulse text-success'
                : 'text-text-muted'
            }
          />

          {status.toUpperCase()}
        </div>
      </header>

      <div className="space-y-8 p-6">

        {/* Domain input */}

        <div>
          <label
            htmlFor="dns-simulator-domain"
            className="
              mb-2 block text-xs
              font-medium text-text-secondary
            "
          >
            DOMAIN NAME
          </label>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="dns-simulator-domain"
              value={domain}
              disabled={isRunning || isPaused}
              onChange={(event) => {
                setDomain(event.target.value);
                setError('');
              }}
              onKeyDown={(event) => {
                if (
                  event.key === 'Enter' &&
                  !isRunning &&
                  !isPaused
                ) {
                  startSimulation();
                }
              }}
              placeholder="example.com"
              className="
                form-control min-w-0
                flex-1 font-mono
              "
            />

            <button
              type="button"
              onClick={startSimulation}
              disabled={isRunning || isPaused}
              className="btn-primary shrink-0"
            >
              <Play size={16} />

              Resolve
            </button>
          </div>

          {error && (
            <p className="mt-2 text-xs text-danger">
              {error}
            </p>
          )}
        </div>

        {/* Resolution architecture */}

        <div
          className="
            rounded-xl border border-border
            bg-background-secondary/50
            p-5
          "
        >
          <div
            className="
              mb-6 flex items-center
              justify-between
            "
          >
            <span
              className="
                font-mono text-[10px]
                tracking-widest text-text-muted
              "
            >
              RESOLUTION PATH
            </span>

            <span className="font-mono text-xs text-primary-light">
              {progress}%
            </span>
          </div>

          <div
            className="
              flex flex-col items-center gap-3
              md:flex-row md:items-start md:gap-2
            "
          >
            {stages.map((stage, index) => {
              const Icon = stage.icon;

              const isActive =
                currentStage === index &&
                (isRunning || isPaused);

              const isDone =
                currentStage > index ||
                isCompleted;

              const isReached =
                currentStage >= index ||
                isCompleted;

              return (
                <div
                  key={stage.id}
                  className="
                    flex w-full flex-col
                    items-center gap-3
                    md:min-w-0 md:flex-1
                    md:flex-row md:items-start
                  "
                >
                  <div
                    className="
                      flex min-w-0 flex-1
                      flex-col items-center gap-3
                    "
                  >
                    <div
                      style={{
                        '--dns-node-color': stage.color,
                        color: isReached
                          ? stage.color
                          : 'var(--text-muted)',
                        borderColor: isReached
                          ? stage.color
                          : 'var(--border)',
                      } as React.CSSProperties}
                      className={`
                        flex h-16 w-16
                        items-center justify-center
                        rounded-xl border
                        bg-surface
                        transition-colors duration-300

                        ${
                          isActive && isRunning
                            ? 'dns-simulator-node-active'
                            : ''
                        }
                      `}
                    >
                      <Icon
                        size={26}
                        strokeWidth={1.6}
                      />
                    </div>

                    <span
                      className="
                        text-center text-xs
                        font-medium text-text-secondary
                      "
                    >
                      {stage.name}
                    </span>

                    {isDone ? (
                      <Check
                        size={14}
                        className="text-success"
                      />
                    ) : (
                      <Circle
                        size={10}
                        className={
                          isActive
                            ? 'text-primary-light'
                            : 'text-text-muted'
                        }
                      />
                    )}
                  </div>

                  {index < stages.length - 1 && (
                    <div
                      className={`
                        h-6 w-px shrink-0
                        bg-border
                        md:mt-8 md:h-px md:w-5
                        ${
                          currentStage > index ||
                          isCompleted
                            ? 'bg-success/60'
                            : ''
                        }
                        ${
                          currentStage === index &&
                          isRunning
                            ? 'dns-simulator-connection'
                            : ''
                        }
                      `}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Progress bar */}

          <div
            className="
              mt-6 h-1 overflow-hidden
              rounded-full bg-border
            "
          >
            <div
              style={{
                width: `${progress}%`,
              }}
              className="
                h-full rounded-full
                bg-gradient-to-r
                from-primary to-accent
                transition-all duration-500
              "
            />
          </div>
        </div>

        {/* Resolution terminal */}

        <div
          className="
            overflow-hidden rounded-xl
            border border-border bg-background
          "
        >
          <div
            className="
              flex items-center gap-2
              border-b border-border
              px-4 py-3
            "
          >
            <Terminal
              size={15}
              className="text-primary-light"
            />

            <span
              className="
                font-mono text-xs
                text-text-secondary
              "
            >
              Resolution trace
            </span>

            <div className="ml-auto flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-danger/70" />
              <span className="h-2 w-2 rounded-full bg-warning/70" />
              <span className="h-2 w-2 rounded-full bg-success/70" />
            </div>
          </div>

          <div
            aria-live="polite"
            className="
              min-h-48 space-y-3
              overflow-x-auto p-4
              font-mono text-xs leading-6
            "
          >
            {logs.length === 0 && (
              <p className="text-text-muted">
                {'>'} Awaiting DNS query...
              </p>
            )}

            {logs.map((log) => (
              <div
                key={log.id}
                className="
                  dns-simulator-log
                  flex items-start gap-3
                "
              >
                <span className="text-text-muted">
                  {String(log.id + 1).padStart(2, '0')}
                </span>

                <span
                  className={
                    log.type === 'success'
                      ? 'text-success'
                      : 'text-primary-light'
                  }
                >
                  {'>'}
                </span>

                <span
                  className={
                    log.type === 'success'
                      ? 'break-all text-success'
                      : 'break-all text-text-secondary'
                  }
                >
                  {log.message}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}

        <div
          className="
            flex flex-wrap items-center
            justify-between gap-4
          "
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={!isRunning && !isPaused}
              onClick={
                isPaused
                  ? resumeSimulation
                  : pauseSimulation
              }
              className="btn-secondary"
            >
              {isPaused ? (
                <Play size={15} />
              ) : (
                <Pause size={15} />
              )}

              {isPaused ? 'Resume' : 'Pause'}
            </button>

            <button
              type="button"
              onClick={resetSimulation}
              className="btn-secondary"
            >
              <RotateCcw size={15} />

              Reset
            </button>
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="dns-simulator-speed"
              className="text-xs text-text-muted"
            >
              Speed
            </label>

            <select
              id="dns-simulator-speed"
              value={speed}
              onChange={(event) =>
                setSpeed(Number(event.target.value))
              }
              className="
                rounded-lg border border-border
                bg-surface px-3 py-2
                text-xs text-foreground
              "
            >
              <option value={1800}>0.5x</option>
              <option value={900}>1x</option>
              <option value={450}>2x</option>
              <option value={225}>4x</option>
            </select>
          </div>
        </div>

        <p className="text-xs leading-6 text-text-muted">
          Educational simulation of the outbound DNS
          resolution path. DNS responses are illustrative
          and do not represent live network queries.
        </p>
      </div>
    </article>
  );
}
