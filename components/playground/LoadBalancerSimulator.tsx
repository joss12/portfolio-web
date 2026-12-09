'use client';

import {
  useEffect,
  useState,
} from 'react';

import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  Gauge,
  Globe,
  Layers3,
  Network,
  Pause,
  Play,
  RotateCcw,
  Server,
  ShieldAlert,
  SkipForward,
  Terminal,
  Wifi,
  WifiOff,
  Zap,
} from 'lucide-react';

type Algorithm =
  | 'round-robin'
  | 'least-connections'
  | 'weighted-round-robin'
  | 'ip-hash';

type Status =
  | 'idle'
  | 'running'
  | 'paused';

interface Request {
  id: number;
  ip: string;
  createdAt: number;
  duration: number;
  remaining: number;
}

interface BackendServer {
  id: number;
  online: boolean;
  capacity: number;
  weight: number;
  requests: Request[];
  received: number;
  completed: number;
  failed: number;
}

interface RouteEvent {
  id: number;
  serverId: number;
  ip: string;
}

interface LogEntry {
  id: number;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

interface Simulation {
  status: Status;
  servers: BackendServer[];
  queue: Request[];
  routes: RouteEvent[];
  logs: LogEntry[];
  latencies: number[];
  elapsed: number;
  generated: number;
  completed: number;
  failed: number;
  dropped: number;
  cursor: number;
  nextId: number;
  seed: number;
}

const TICK = 500;

const MAX_QUEUE = 100;

const COLORS = [
  '#38bdf8',
  '#a78bfa',
  '#34d399',
  '#fbbf24',
  '#f472b6',
  '#fb923c',
];

const ALGORITHMS = [
  {
    id: 'round-robin',
    title: 'Round Robin',
    description:
      'Distribute requests sequentially across healthy servers.',
  },
  {
    id: 'least-connections',
    title: 'Least Connections',
    description:
      'Prefer the server with the fewest active connections.',
  },
  {
    id: 'weighted-round-robin',
    title: 'Weighted Round Robin',
    description:
      'Give higher-weight servers a larger share of requests.',
  },
  {
    id: 'ip-hash',
    title: 'IP Hash',
    description:
      'Map client IP addresses to healthy backend servers.',
  },
] as const;

function createServers(count: number): BackendServer[] {
  return Array.from(
    { length: count },
    (_, index) => ({
      id: index + 1,
      online: true,
      capacity: 5,
      weight: index % 3 + 1,
      requests: [],
      received: 0,
      completed: 0,
      failed: 0,
    }),
  );
}

function createSimulation(count: number): Simulation {
  return {
    status: 'idle',
    servers: createServers(count),
    queue: [],
    routes: [],
    logs: [],
    latencies: [],
    elapsed: 0,
    generated: 0,
    completed: 0,
    failed: 0,
    dropped: 0,
    cursor: 0,
    nextId: 1,
    seed: 123456789,
  };
}

function nextRandom(seed: number): number {
  return (
    Math.imul(seed, 1664525) +
    1013904223
  ) >>> 0;
}

function hashIP(ip: string): number {
  let hash = 2166136261;

  for (let index = 0; index < ip.length; index++) {
    hash ^= ip.charCodeAt(index);

    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}

function addLog(
  logs: LogEntry[],
  message: string,
  type: LogEntry['type'],
): LogEntry[] {
  return [
    ...logs,
    {
      id: (logs[logs.length - 1]?.id ?? 0) + 1,
      message,
      type,
    },
  ].slice(-100);
}

function percentile(
  values: number[],
  percentage: number,
): number {
  if (values.length === 0) {
    return 0;
  }

  const sorted = [...values].sort(
    (a, b) => a - b,
  );

  const index = Math.max(
    0,
    Math.ceil(sorted.length * percentage) - 1,
  );

  return sorted[index];
}

function selectServer(
  servers: BackendServer[],
  request: Request,
  algorithm: Algorithm,
  cursor: number,
): {
  server: BackendServer | null;
  cursor: number;
} {
  const online = servers.filter(
    (server) => server.online,
  );

  const available = online.filter(
    (server) =>
      server.requests.length < server.capacity,
  );

  if (available.length === 0) {
    return {
      server: null,
      cursor,
    };
  }

  switch (algorithm) {
    case 'round-robin': {
      for (
        let offset = 0;
        offset < servers.length;
        offset++
      ) {
        const index =
          (cursor + offset) % servers.length;

        const server = servers[index];

        if (
          server.online &&
          server.requests.length < server.capacity
        ) {
          return {
            server,
            cursor: index + 1,
          };
        }
      }

      break;
    }

    case 'least-connections': {
      const server = [...available].sort(
        (a, b) =>
          a.requests.length - b.requests.length ||
          a.id - b.id,
      )[0];

      return {
        server,
        cursor,
      };
    }

    case 'weighted-round-robin': {
      const schedule = online.flatMap(
        (server) =>
          Array.from(
            { length: server.weight },
            () => server,
          ),
      );

      for (
        let offset = 0;
        offset < schedule.length;
        offset++
      ) {
        const index =
          (cursor + offset) % schedule.length;

        const server = schedule[index];

        if (
          server.requests.length < server.capacity
        ) {
          return {
            server,
            cursor: index + 1,
          };
        }
      }

      break;
    }

    case 'ip-hash': {
      const index =
        hashIP(request.ip) % online.length;

      const server = online[index];

      if (
        server.requests.length < server.capacity
      ) {
        return {
          server,
          cursor,
        };
      }

      // Preserve affinity rather than route elsewhere.

      return {
        server: null,
        cursor,
      };
    }
  }

  return {
    server: null,
    cursor,
  };
}

function advanceSimulation(
  previous: Simulation,
  algorithm: Algorithm,
  traffic: number,
): Simulation {
  const elapsed = previous.elapsed + TICK;

  let logs = previous.logs;
  let seed = previous.seed;
  let cursor = previous.cursor;
  let nextId = previous.nextId;

  let completed = previous.completed;
  let generated = previous.generated;
  let dropped = previous.dropped;

  const latencies = [...previous.latencies];

  const queue = [...previous.queue];

  const routes: RouteEvent[] = [];

  // Process existing backend connections.

  const servers = previous.servers.map(
    (previousServer) => {
      const server: BackendServer = {
        ...previousServer,
        requests: [],
      };

      for (const request of previousServer.requests) {
        const remaining = Math.max(
          0,
          request.remaining - TICK,
        );

        if (remaining === 0) {
          completed += 1;
          server.completed += 1;

          const latency =
            elapsed - request.createdAt;

          latencies.push(latency);

          logs = addLog(
            logs,
            `Request #${request.id} completed by Server ${server.id} in ${latency}ms.`,
            'success',
          );
        } else {
          server.requests.push({
            ...request,
            remaining,
          });
        }
      }

      return server;
    },
  );

  // Generate incoming client requests.

  for (let index = 0; index < traffic; index++) {
    seed = nextRandom(seed);

    const client = 1 + seed % 24;

    seed = nextRandom(seed);

    const duration =
      500 + seed % 2500;

    const request: Request = {
      id: nextId++,
      ip: `192.0.2.${client}`,
      createdAt: elapsed,
      duration,
      remaining: duration,
    };

    generated += 1;

    if (queue.length >= MAX_QUEUE) {
      dropped += 1;

      logs = addLog(
        logs,
        `Request #${request.id} rejected: queue capacity exceeded.`,
        'error',
      );

      continue;
    }

    queue.push(request);
  }

  // Route queued requests.

  const pending: Request[] = [];

  for (const request of queue) {
    const result = selectServer(
      servers,
      request,
      algorithm,
      cursor,
    );

    cursor = result.cursor;

    if (!result.server) {
      pending.push(request);
      continue;
    }

    result.server.requests.push(request);

    result.server.received += 1;

    routes.push({
      id: request.id,
      serverId: result.server.id,
      ip: request.ip,
    });

    logs = addLog(
      logs,
      `Request #${request.id} (${request.ip}) → Server ${result.server.id}.`,
      'info',
    );
  }

  return {
    ...previous,
    servers,
    queue: pending,
    routes,
    logs,
    latencies: latencies.slice(-500),
    elapsed,
    generated,
    completed,
    dropped,
    cursor,
    nextId,
    seed,
  };
}

export default function LoadBalancerSimulator() {
  const [serverCount, setServerCount] =
    useState(4);

  const [algorithm, setAlgorithm] =
    useState<Algorithm>('round-robin');

  const [traffic, setTraffic] =
    useState(3);

  const [speed, setSpeed] =
    useState(1);

  const [simulation, setSimulation] =
    useState<Simulation>(() =>
      createSimulation(4),
    );

  const {
    status,
    servers,
    queue,
    routes,
    logs,
    latencies,
    elapsed,
    generated,
    completed,
    failed,
    dropped,
  } = simulation;

  const isRunning = status === 'running';

  const isPaused = status === 'paused';

  const onlineServers = servers.filter(
    (server) => server.online,
  );

  const activeConnections = servers.reduce(
    (total, server) =>
      total + server.requests.length,
    0,
  );

  const totalCapacity = onlineServers.reduce(
    (total, server) =>
      total + server.capacity,
    0,
  );

  const utilization =
    totalCapacity > 0
      ? Math.round(
          activeConnections /
          totalCapacity * 100,
        )
      : 0;

  const averageLatency =
    latencies.length > 0
      ? Math.round(
          latencies.reduce(
            (total, latency) =>
              total + latency,
            0,
          ) / latencies.length,
        )
      : 0;

  const p95Latency =
    percentile(latencies, 0.95);

  const throughput =
    elapsed > 0
      ? (completed / (elapsed / 1000)).toFixed(2)
      : '0.00';

  const resolvedRequests =
    completed + failed + dropped;

  const successRate =
    resolvedRequests > 0
      ? (
          completed /
          resolvedRequests * 100
        ).toFixed(1)
      : '—';

  const totalReceived = servers.reduce(
    (total, server) =>
      total + server.received,
    0,
  );

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const timer = window.setInterval(() => {
      setSimulation((previous) =>
        previous.status === 'running'
          ? advanceSimulation(
              previous,
              algorithm,
              traffic,
            )
          : previous,
      );
    }, TICK / speed);

    return () => {
      window.clearInterval(timer);
    };
  }, [
    isRunning,
    algorithm,
    traffic,
    speed,
  ]);

  function startSimulation() {
    setSimulation((previous) => ({
      ...previous,
      status: 'running',
      logs: addLog(
        previous.logs,
        'Traffic generator started.',
        'success',
      ),
    }));
  }

  function togglePause() {
    setSimulation((previous) => ({
      ...previous,
      status:
        previous.status === 'running'
          ? 'paused'
          : 'running',
      routes: [],
    }));
  }

  function stepSimulation() {
    setSimulation((previous) => ({
      ...advanceSimulation(
        previous,
        algorithm,
        traffic,
      ),
      status: 'paused',
    }));
  }

  function resetSimulation() {
    setSimulation(
      createSimulation(serverCount),
    );
  }

  function toggleServer(id: number) {
    setSimulation((previous) => {
      const target = previous.servers.find(
        (server) => server.id === id,
      );

      if (!target) {
        return previous;
      }

      const interrupted =
        target.online
          ? target.requests.length
          : 0;

      return {
        ...previous,

        failed:
          previous.failed + interrupted,

        servers: previous.servers.map(
          (server) =>
            server.id === id
              ? {
                  ...server,
                  online: !server.online,
                  requests: [],
                  failed:
                    server.failed + interrupted,
                }
              : server,
        ),

        routes: previous.routes.filter(
          (route) => route.serverId !== id,
        ),

        logs: addLog(
          previous.logs,
          target.online
            ? `Server ${id} failed. ${interrupted} active requests interrupted.`
            : `Server ${id} recovered and passed its simulated health check.`,
          target.online
            ? 'error'
            : 'success',
        ),
      };
    });
  }

  function updateCapacity(
    id: number,
    capacity: number,
  ) {
    setSimulation((previous) => ({
      ...previous,
      servers: previous.servers.map(
        (server) =>
          server.id === id
            ? {
                ...server,
                capacity: Math.max(
                  1,
                  Math.min(12, capacity),
                ),
              }
            : server,
      ),
    }));
  }

  function updateWeight(
    id: number,
    weight: number,
  ) {
    setSimulation((previous) => ({
      ...previous,
      cursor: 0,
      servers: previous.servers.map(
        (server) =>
          server.id === id
            ? {
                ...server,
                weight: Math.max(
                  1,
                  Math.min(5, weight),
                ),
              }
            : server,
      ),
    }));
  }

  function serverY(index: number): number {
    return (
      65 +
      index *
      (370 / Math.max(1, servers.length - 1))
    );
  }

  const statistics = [
    {
      label: 'Requests Generated',
      value: generated,
      icon: Globe,
      color: 'var(--primary-light)',
    },
    {
      label: 'Active Connections',
      value: activeConnections,
      icon: Activity,
      color: '#a78bfa',
    },
    {
      label: 'Completed',
      value: completed,
      icon: CheckCircle2,
      color: 'var(--success)',
    },
    {
      label: 'Queued Requests',
      value: queue.length,
      icon: Layers3,
      color: 'var(--warning)',
    },
    {
      label: 'Average Latency',
      value: `${averageLatency}ms`,
      icon: Clock,
      color: '#38bdf8',
    },
    {
      label: 'P95 Latency',
      value: `${p95Latency}ms`,
      icon: Gauge,
      color: '#a78bfa',
    },
    {
      label: 'Requests / Second',
      value: throughput,
      icon: Zap,
      color: 'var(--success)',
    },
    {
      label: 'Failed / Dropped',
      value: `${failed} / ${dropped}`,
      icon: ShieldAlert,
      color: 'var(--danger)',
    },
  ];

  return (
    <article
      className="
        overflow-hidden rounded-2xl
        border border-border bg-surface
        dark:bg-surface/60
      "
    >
      <style>{`
        @keyframes lb-server-pulse {
          0%, 100% {
            box-shadow: 0 0 0 transparent;
          }

          50% {
            box-shadow:
              0 0 20px color-mix(
                in srgb,
                var(--lb-color) 22%,
                transparent
              );
          }
        }

        @keyframes lb-connection-flow {
          from {
            stroke-dashoffset: 32;
          }

          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes lb-gateway-pulse {
          0%, 100% {
            opacity: 0.2;
          }

          50% {
            opacity: 0.65;
          }
        }

        @keyframes lb-log-enter {
          from {
            opacity: 0;
            transform: translateY(4px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .lb-active-server {
          animation:
            lb-server-pulse
            2s ease-in-out infinite;
        }

        .lb-active-connection {
          animation:
            lb-connection-flow
            1s linear infinite;
        }

        .lb-gateway-pulse {
          animation:
            lb-gateway-pulse
            2s ease-in-out infinite;
        }

        .lb-log-entry {
          animation:
            lb-log-enter
            250ms ease-out both;
        }

        .lb-network-server {
          cursor: pointer;
        }

        .lb-network-server:focus-visible {
          outline: 2px solid var(--primary);
          outline-offset: 4px;
        }

        .lb-network-server:hover rect {
          stroke-width: 2.5;
        }

        @media (prefers-reduced-motion: reduce) {
          .lb-active-server,
          .lb-active-connection,
          .lb-gateway-pulse,
          .lb-log-entry {
            animation: none;
          }

          .lb-moving-request {
            display: none;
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
              bg-blue-500/10 text-blue-400
            "
          >
            <Network size={23} />
          </div>

          <div>
            <h3 className="font-semibold text-foreground">
              Load Balancing Simulator
            </h3>

            <p className="mt-1 text-xs text-text-muted">
              Interactive infrastructure and traffic engineering
            </p>
          </div>
        </div>

        <div
          className="
            flex items-center gap-2
            rounded-full border border-border
            px-3 py-1.5 font-mono
            text-[11px] text-text-secondary
          "
        >
          <Activity
            size={14}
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

        {/* Routing algorithms */}

        <section>
          <div className="mb-4 flex items-center gap-2">
            <Network
              size={18}
              className="text-primary-light"
            />

            <h4 className="font-mono text-xs text-text-secondary">
              ROUTING ALGORITHM
            </h4>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ALGORITHMS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={algorithm === item.id}
                onClick={() => {
                  setAlgorithm(item.id);

                  setSimulation((previous) => ({
                    ...previous,
                    cursor: 0,
                    logs: addLog(
                      previous.logs,
                      `Routing algorithm changed to ${item.title}.`,
                      'warning',
                    ),
                  }));
                }}
                className={`
                  rounded-xl border p-4
                  text-left transition-colors
                  ${
                    algorithm === item.id
                      ? 'border-primary/50 bg-primary/5'
                      : 'border-border bg-background-secondary/40 hover:border-border-hover'
                  }
                `}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`
                      text-sm font-semibold
                      ${
                        algorithm === item.id
                          ? 'text-primary-light'
                          : 'text-foreground'
                      }
                    `}
                  >
                    {item.title}
                  </span>

                  {algorithm === item.id && (
                    <CheckCircle2
                      size={15}
                      className="shrink-0 text-primary-light"
                    />
                  )}
                </div>

                <p className="mt-3 text-xs leading-6 text-text-muted">
                  {item.description}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* Traffic configuration */}

        <section
          className="
            grid gap-6 rounded-xl
            border border-border
            bg-background-secondary/40
            p-5 sm:grid-cols-3
          "
        >
          <div>
            <label
              htmlFor="lb-servers"
              className="mb-3 block text-xs text-text-secondary"
            >
              BACKEND SERVERS: {serverCount}
            </label>

            <input
              id="lb-servers"
              type="range"
              min={2}
              max={6}
              value={serverCount}
              disabled={status !== 'idle'}
              onChange={(event) => {
                const count =
                  Number(event.target.value);

                setServerCount(count);

                setSimulation(
                  createSimulation(count),
                );
              }}
              className="w-full accent-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="lb-traffic"
              className="mb-3 block text-xs text-text-secondary"
            >
              TRAFFIC: {traffic * 2} requests/s
            </label>

            <input
              id="lb-traffic"
              type="range"
              min={0}
              max={12}
              value={traffic}
              onChange={(event) =>
                setTraffic(
                  Number(event.target.value),
                )
              }
              className="w-full accent-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="lb-speed"
              className="mb-3 block text-xs text-text-secondary"
            >
              SIMULATION SPEED
            </label>

            <select
              id="lb-speed"
              value={speed}
              onChange={(event) =>
                setSpeed(
                  Number(event.target.value),
                )
              }
              className="
                w-full rounded-lg border
                border-border bg-background
                px-3 py-2 text-xs
                text-foreground
              "
            >
              <option value={0.5}>0.5x Speed</option>
              <option value={1}>1x Speed</option>
              <option value={2}>2x Speed</option>
              <option value={4}>4x Speed</option>
            </select>
          </div>
        </section>

        {/* Monitoring dashboard */}

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {statistics.map((statistic) => {
            const Icon = statistic.icon;

            return (
              <div
                key={statistic.label}
                className="
                  rounded-xl border border-border
                  bg-background-secondary/50 p-4
                "
              >
                <Icon
                  size={18}
                  style={{
                    color: statistic.color,
                  }}
                />

                <p className="mt-3 text-xs text-text-muted">
                  {statistic.label}
                </p>

                <p
                  style={{
                    color: statistic.color,
                  }}
                  className="mt-2 font-mono text-2xl font-semibold"
                >
                  {statistic.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Infrastructure topology */}

        <section
          className="
            overflow-hidden rounded-xl
            border border-border
            bg-background-secondary/30
          "
        >
          <div
            className="
              flex flex-wrap items-center
              justify-between gap-3
              border-b border-border
              px-5 py-4
            "
          >
            <div className="flex items-center gap-2">
              <Network
                size={17}
                className="text-primary-light"
              />

              <h4 className="font-mono text-xs text-text-secondary">
                INFRASTRUCTURE TOPOLOGY
              </h4>
            </div>

            <span className="font-mono text-xs text-success">
              {onlineServers.length}/{servers.length} HEALTHY
            </span>
          </div>

          <div className="overflow-x-auto p-3">
            <svg
              viewBox="0 0 900 500"
              className="h-auto w-full min-w-[600px]"
              aria-label="Interactive load balancing infrastructure"
            >
              <defs>
                <pattern
                  id="lb-grid"
                  width="25"
                  height="25"
                  patternUnits="userSpaceOnUse"
                >
                  <circle
                    cx="1"
                    cy="1"
                    r="1"
                    fill="var(--border)"
                    opacity="0.7"
                  />
                </pattern>

                <filter
                  id="lb-packet-glow"
                  x="-100%"
                  y="-100%"
                  width="300%"
                  height="300%"
                >
                  <feGaussianBlur
                    stdDeviation="3"
                    result="blur"
                  />

                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <rect
                width="900"
                height="500"
                rx="15"
                fill="url(#lb-grid)"
              />

              {/* Infrastructure labels */}

              {[
                { x: 110, label: 'CLIENTS' },
                { x: 420, label: 'LOAD BALANCER' },
                { x: 755, label: 'BACKEND SERVERS' },
              ].map((item) => (
                <text
                  key={item.label}
                  x={item.x}
                  y="22"
                  textAnchor="middle"
                  fontSize="11"
                  letterSpacing="1.5"
                  fill="var(--text-muted)"
                >
                  {item.label}
                </text>
              ))}

              {/* Client connections */}

              {[125, 250, 375].map((y, index) => (
                <g key={y}>
                  <path
                    d={`
                      M 160 ${y}
                      C 245 ${y},
                        270 250,
                        340 250
                    `}
                    fill="none"
                    stroke={
                      isRunning
                        ? '#38bdf8'
                        : 'var(--border)'
                    }
                    strokeWidth="1.5"
                    strokeDasharray="5 7"
                    opacity="0.65"
                    className={
                      isRunning && traffic > 0
                        ? 'lb-active-connection'
                        : ''
                    }
                  />

                  <rect
                    x="60"
                    y={y - 35}
                    width="100"
                    height="70"
                    rx="12"
                    fill="var(--surface)"
                    stroke="var(--border)"
                  />

                  <g
                    transform={`translate(110 ${y - 8})`}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.6"
                  >
                    <rect
                      x="-15"
                      y="-12"
                      width="30"
                      height="20"
                      rx="3"
                    />

                    <path d="M0 8v6M-9 14H9" />
                  </g>

                  <text
                    x="110"
                    y={y + 25}
                    textAnchor="middle"
                    fontSize="10"
                    fill="var(--text-secondary)"
                  >
                    CLIENT {index + 1}
                  </text>
                </g>
              ))}

              {/* Backend connections */}

              {servers.map((server, index) => {
                const y = serverY(index);

                const active = routes.some(
                  (route) =>
                    route.serverId === server.id,
                );

                return (
                  <path
                    key={server.id}
                    d={`
                      M 500 250
                      C 590 250,
                        610 ${y},
                        685 ${y}
                    `}
                    fill="none"
                    stroke={
                      !server.online
                        ? 'var(--danger)'
                        : active
                          ? COLORS[index]
                          : 'var(--border)'
                    }
                    strokeWidth={active ? 2 : 1.2}
                    strokeDasharray="6 7"
                    opacity={server.online ? 0.8 : 0.2}
                    className={
                      active && isRunning
                        ? 'lb-active-connection'
                        : ''
                    }
                  />
                );
              })}

              {/* Moving request packets */}

              {(isRunning || isPaused) &&
                routes.slice(-36).map((route) => {
                  const index = servers.findIndex(
                    (server) =>
                      server.id === route.serverId,
                  );

                  if (index < 0) {
                    return null;
                  }

                  const y = serverY(index);

                  return (
                    <circle
                      key={route.id}
                      r="4"
                      fill={COLORS[index]}
                      filter="url(#lb-packet-glow)"
                      className="lb-moving-request"
                    >
                      <animateMotion
                        dur={`${TICK / speed / 1000 * 0.9}s`}
                        path={`
                          M 500 250
                          C 590 250,
                            610 ${y},
                            685 ${y}
                        `}
                        repeatCount="1"
                        fill="freeze"
                      />
                    </circle>
                  );
                })}

              {/* Load balancer */}

              <rect
                x="328"
                y="178"
                width="184"
                height="144"
                rx="22"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.5"
                opacity="0.25"
                className={
                  isRunning
                    ? 'lb-gateway-pulse'
                    : ''
                }
              />

              <rect
                x="340"
                y="190"
                width="160"
                height="120"
                rx="16"
                fill="var(--surface)"
                stroke="#38bdf8"
                strokeWidth="1.5"
              />

              <g
                transform="translate(420 222)"
                stroke="#38bdf8"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              >
                <circle
                  cx="0"
                  cy="-10"
                  r="6"
                />

                <path d="M0 -4V8M-20 8H20M-20 8V16M0 8V16M20 8V16" />

                <circle cx="-20" cy="20" r="4" />
                <circle cx="0" cy="20" r="4" />
                <circle cx="20" cy="20" r="4" />
              </g>

              <text
                x="420"
                y="267"
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill="var(--foreground)"
              >
                LOAD BALANCER
              </text>

              <text
                x="420"
                y="286"
                textAnchor="middle"
                fontSize="10"
                fill="#38bdf8"
              >
                QUEUE: {queue.length}
              </text>

              {/* Interactive backend servers */}

              {servers.map((server, index) => {
                const y = serverY(index);

                const color = server.online
                  ? COLORS[index]
                  : 'var(--danger)';

                return (
                  <g
                    key={server.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Server ${server.id}, ${server.online ? 'online' : 'offline'}. Toggle health.`}
                    onClick={() =>
                      toggleServer(server.id)
                    }
                    onKeyDown={(event) => {
                      if (
                        event.key === 'Enter' ||
                        event.key === ' '
                      ) {
                        event.preventDefault();
                        toggleServer(server.id);
                      }
                    }}
                    className="lb-network-server"
                  >
                    <rect
                      x="685"
                      y={y - 28}
                      width="150"
                      height="56"
                      rx="10"
                      fill="var(--surface)"
                      stroke={color}
                      strokeWidth="1.3"
                    />

                    <g
                      transform={`translate(706 ${y})`}
                      stroke={color}
                      strokeWidth="1.5"
                      fill="none"
                    >
                      <rect
                        x="-9"
                        y="-12"
                        width="18"
                        height="9"
                        rx="2"
                      />

                      <rect
                        x="-9"
                        y="3"
                        width="18"
                        height="9"
                        rx="2"
                      />

                      <path d="M-5 -7h1M-5 7h1M2 -7h3M2 7h3" />
                    </g>

                    <text
                      x="728"
                      y={y - 4}
                      fontSize="11"
                      fontWeight="600"
                      fill="var(--foreground)"
                    >
                      SERVER {server.id}
                    </text>

                    <text
                      x="728"
                      y={y + 12}
                      fontSize="10"
                      fill={color}
                    >
                      {server.online
                        ? `${server.requests.length}/${server.capacity} connections`
                        : 'UNAVAILABLE'}
                    </text>

                    <circle
                      cx="820"
                      cy={y - 15}
                      r="3.5"
                      fill={
                        server.online
                          ? 'var(--success)'
                          : 'var(--danger)'
                      }
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          <div
            className="
              flex flex-wrap justify-center
              gap-x-6 gap-y-3
              border-t border-border
              px-5 py-4 text-xs
              text-text-muted
            "
          >
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-success" />
              Healthy
            </span>

            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-danger" />
              Unavailable
            </span>

            <span className="flex items-center gap-2">
              <span className="h-2 w-5 rounded-full bg-primary" />
              Request transmission
            </span>
          </div>
        </section>

        {/* Request queue */}

        <section
          className="
            rounded-xl border border-border
            bg-background-secondary/40 p-5
          "
        >
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers3
                size={17}
                className="text-warning"
              />

              <h4 className="font-mono text-xs text-text-secondary">
                REQUEST QUEUE
              </h4>
            </div>

            <span className="font-mono text-xs text-warning">
              {queue.length}/{MAX_QUEUE}
            </span>
          </div>

          <div className="flex min-h-10 flex-wrap gap-2">
            {queue.length === 0 ? (
              <p className="text-xs leading-8 text-text-muted">
                No requests waiting for backend capacity.
              </p>
            ) : (
              queue.slice(0, 30).map((request) => (
                <span
                  key={request.id}
                  title={request.ip}
                  className="
                    rounded-lg border border-warning/20
                    bg-warning/5 px-3 py-2
                    font-mono text-[11px]
                    text-warning
                  "
                >
                  R{request.id}
                </span>
              ))
            )}

            {queue.length > 30 && (
              <span className="px-2 py-2 font-mono text-xs text-text-muted">
                +{queue.length - 30} more
              </span>
            )}
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-border">
            <div
              style={{
                width: `${queue.length / MAX_QUEUE * 100}%`,
              }}
              className="
                h-full rounded-full
                bg-linear-to-r
                from-amber-400 to-red-500
                transition-all duration-300
              "
            />
          </div>
        </section>

        {/* Backend monitoring */}

        <section>
          <div className="mb-5 flex items-center gap-2">
            <Server
              size={18}
              className="text-primary-light"
            />

            <h4 className="font-mono text-xs text-text-secondary">
              BACKEND SERVER MONITORING
            </h4>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {servers.map((server, index) => {
              const color = COLORS[index];

              const load =
                server.requests.length /
                server.capacity * 100;

              return (
                <div
                  key={server.id}
                  style={
                    {
                      '--lb-color': color,
                    } as React.CSSProperties
                  }
                  className={`
                    rounded-xl border
                    bg-background-secondary/50 p-4
                    ${
                      server.online
                        ? 'border-border'
                        : 'border-danger/30'
                    }

                    ${
                      server.online &&
                      server.requests.length > 0 &&
                      isRunning
                        ? 'lb-active-server'
                        : ''
                    }
                  `}
                >
                  <div className="flex items-center justify-between">
                    <Server
                      size={22}
                      style={{
                        color: server.online
                          ? color
                          : 'var(--danger)',
                      }}
                    />

                    <span
                      className={`
                        flex items-center gap-1.5
                        text-[10px]
                        ${
                          server.online
                            ? 'text-success'
                            : 'text-danger'
                        }
                      `}
                    >
                      {server.online
                        ? <Wifi size={13} />
                        : <WifiOff size={13} />}

                      {server.online
                        ? 'HEALTHY'
                        : 'OFFLINE'}
                    </span>
                  </div>

                  <h5 className="mt-4 font-mono text-sm text-foreground">
                    SERVER {String(server.id).padStart(2, '0')}
                  </h5>

                  <div className="mt-4 flex justify-between text-xs text-text-muted">
                    <span>Connections</span>

                    <span>
                      {server.requests.length}/{server.capacity}
                    </span>
                  </div>

                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-border">
                    <div
                      style={{
                        width: `${Math.min(load, 100)}%`,
                        backgroundColor:
                          load >= 100
                            ? 'var(--danger)'
                            : color,
                      }}
                      className="
                        h-full rounded-full
                        transition-all duration-300
                      "
                    />
                  </div>

                  {/* Active requests */}

                  <div className="mt-4 flex min-h-8 flex-wrap gap-1.5">
                    {server.requests.map((request) => (
                      <span
                        key={request.id}
                        title={`Request ${request.id}: ${request.remaining}ms remaining`}
                        style={{
                          color,
                          backgroundColor: `${color}15`,
                          borderColor: `${color}35`,
                        }}
                        className="
                          rounded border
                          px-2 py-1
                          font-mono text-[10px]
                        "
                      >
                        R{request.id}
                      </span>
                    ))}

                    {server.requests.length === 0 && (
                      <span className="text-[11px] text-text-muted">
                        No active connections
                      </span>
                    )}
                  </div>

                  {/* Server configuration */}

                  <div className="mt-4 space-y-4 border-t border-border pt-4">
                    <div>
                      <label
                        htmlFor={`lb-capacity-${server.id}`}
                        className="mb-2 block text-[11px] text-text-muted"
                      >
                        Capacity: {server.capacity}
                      </label>

                      <input
                        id={`lb-capacity-${server.id}`}
                        type="range"
                        min={1}
                        max={12}
                        value={server.capacity}
                        onChange={(event) =>
                          updateCapacity(
                            server.id,
                            Number(event.target.value),
                          )
                        }
                        className="w-full accent-blue-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`lb-weight-${server.id}`}
                        className="mb-2 block text-[11px] text-text-muted"
                      >
                        Routing weight: {server.weight}
                      </label>

                      <input
                        id={`lb-weight-${server.id}`}
                        type="range"
                        min={1}
                        max={5}
                        value={server.weight}
                        onChange={(event) =>
                          updateWeight(
                            server.id,
                            Number(event.target.value),
                          )
                        }
                        className="w-full accent-violet-500"
                      />
                    </div>
                  </div>

                  <div className="mt-4 space-y-2 border-t border-border pt-4 font-mono text-[11px]">
                    <div className="flex justify-between text-text-muted">
                      <span>Received</span>
                      <span>{server.received}</span>
                    </div>

                    <div className="flex justify-between text-success">
                      <span>Completed</span>
                      <span>{server.completed}</span>
                    </div>

                    <div className="flex justify-between text-danger">
                      <span>Failed</span>
                      <span>{server.failed}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      toggleServer(server.id)
                    }
                    className={`
                      mt-5 flex w-full
                      items-center justify-center
                      gap-2 rounded-lg border
                      px-3 py-2 text-xs
                      transition-colors

                      ${
                        server.online
                          ? 'border-danger/20 text-danger hover:bg-danger/10'
                          : 'border-success/20 text-success hover:bg-success/10'
                      }
                    `}
                  >
                    {server.online
                      ? <WifiOff size={14} />
                      : <Wifi size={14} />}

                    {server.online
                      ? 'Simulate Failure'
                      : 'Recover Server'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Traffic distribution chart */}

        <section
          className="
            rounded-xl border border-border
            bg-background-secondary/40 p-5
          "
        >
          <div className="mb-6 flex items-center gap-2">
            <Gauge
              size={18}
              className="text-primary-light"
            />

            <h4 className="font-mono text-xs text-text-secondary">
              REQUEST DISTRIBUTION
            </h4>
          </div>

          <div className="space-y-5">
            {servers.map((server, index) => {
              const percentage =
                totalReceived > 0
                  ? server.received /
                    totalReceived * 100
                  : 0;

              return (
                <div key={server.id}>
                  <div className="mb-2 flex justify-between gap-3 text-xs">
                    <span className="text-text-secondary">
                      Server {server.id}
                    </span>

                    <span
                      style={{
                        color: COLORS[index],
                      }}
                      className="font-mono"
                    >
                      {server.received} requests
                      {' · '}
                      {percentage.toFixed(1)}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-border">
                    <div
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: COLORS[index],
                        boxShadow:
                          `0 0 12px ${COLORS[index]}55`,
                      }}
                      className="
                        h-full rounded-full
                        transition-all duration-500
                      "
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Infrastructure health */}

        <section
          className="
            rounded-xl border border-border
            bg-background-secondary/40 p-5
          "
        >
          <div className="mb-5 flex items-center gap-2">
            <Activity
              size={18}
              className="text-success"
            />

            <h4 className="font-mono text-xs text-text-secondary">
              INFRASTRUCTURE HEALTH
            </h4>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              {
                label: 'Healthy Servers',
                value: `${onlineServers.length}/${servers.length}`,
                color: 'var(--success)',
              },
              {
                label: 'Connection Load',
                value: `${utilization}%`,
                color:
                  utilization >= 90
                    ? 'var(--danger)'
                    : 'var(--primary-light)',
              },
              {
                label: 'Success Rate',
                value:
                  successRate === '—'
                    ? '—'
                    : `${successRate}%`,
                color: 'var(--success)',
              },
              {
                label: 'Simulated Uptime',
                value: `${(elapsed / 1000).toFixed(1)}s`,
                color: 'var(--warning)',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="
                  rounded-lg border border-border
                  bg-background p-4
                "
              >
                <p className="text-xs text-text-muted">
                  {item.label}
                </p>

                <p
                  style={{ color: item.color }}
                  className="mt-3 font-mono text-xl font-semibold"
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {onlineServers.length === 0 && (
            <div
              className="
                mt-5 flex items-center gap-3
                rounded-lg border border-danger/20
                bg-danger/5 p-4 text-xs text-danger
              "
            >
              <ShieldAlert
                size={20}
                className="shrink-0"
              />

              All backend servers are unavailable.
              Requests will queue until capacity is
              restored or the queue becomes full.
            </div>
          )}

          {queue.length >= MAX_QUEUE * 0.8 && (
            <div
              className="
                mt-5 flex items-center gap-3
                rounded-lg border border-warning/20
                bg-warning/5 p-4 text-xs text-warning
              "
            >
              <ShieldAlert
                size={20}
                className="shrink-0"
              />

              Request queue is approaching capacity.
              Reduce traffic or increase available
              backend capacity.
            </div>
          )}
        </section>

        {/* Execution terminal */}

        <section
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

            <span className="font-mono text-xs text-text-secondary">
              Infrastructure execution trace
            </span>

            <div className="ml-auto flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-danger/70" />
              <span className="h-2 w-2 rounded-full bg-warning/70" />
              <span className="h-2 w-2 rounded-full bg-success/70" />
            </div>
          </div>

          <div
            className="
              min-h-48 max-h-80
              space-y-2 overflow-y-auto
              p-4 font-mono text-xs leading-6
            "
          >
            {logs.length === 0 && (
              <p className="text-text-muted">
                {'>'} Infrastructure initialized. Awaiting traffic...
              </p>
            )}

            {logs.slice(-18).map((log) => (
              <div
                key={log.id}
                className="lb-log-entry flex items-start gap-3"
              >
                <span className="text-text-muted">
                  {String(log.id).padStart(4, '0')}
                </span>

                <span
                  className={
                    log.type === 'success'
                      ? 'text-success'
                      : log.type === 'error'
                        ? 'text-danger'
                        : log.type === 'warning'
                          ? 'text-warning'
                          : 'text-text-secondary'
                  }
                >
                  {'>'} {log.message}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Simulation controls */}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={startSimulation}
            disabled={isRunning || isPaused}
            className="btn-primary"
          >
            <Play size={16} />
            Start Traffic
          </button>

          <button
            type="button"
            onClick={togglePause}
            disabled={status === 'idle'}
            className="btn-secondary"
          >
            {isPaused
              ? <Play size={15} />
              : <Pause size={15} />}

            {isPaused ? 'Resume' : 'Pause'}
          </button>

          <button
            type="button"
            onClick={stepSimulation}
            disabled={isRunning}
            className="btn-secondary"
          >
            <SkipForward size={15} />
            Step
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

        <div
          className="
            flex items-start gap-3
            rounded-lg border border-primary/10
            bg-primary/5 p-4
          "
        >
          <ArrowRight
            size={16}
            className="mt-1 shrink-0 text-primary-light"
          />

          <p className="text-xs leading-6 text-text-secondary">
            Try increasing traffic, disconnecting backend
            servers and switching routing algorithms.
            Set incoming traffic to zero to observe the
            infrastructure draining its pending requests.
          </p>
        </div>

        <p className="text-xs leading-6 text-text-muted">
          Educational simulation of load balancing and
          backend infrastructure. Requests, health checks,
          connection capacities and response times are
          simulated locally in the browser. Latency
          statistics use the most recent 500 completed
          requests. No real network traffic is generated.
        </p>
      </div>
    </article>
  );
}
