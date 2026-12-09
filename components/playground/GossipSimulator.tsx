'use client';

import {
  useEffect,
  useState,
} from 'react';

import {
  Activity,
  CheckCircle2,
  Network,
  Pause,
  Play,
  RotateCcw,
  Server,
  Terminal,
  Wifi,
  WifiOff,
  Zap,
} from 'lucide-react';

type SimulationStatus =
  | 'idle'
  | 'running'
  | 'paused'
  | 'converged'
  | 'stalled';

interface GossipNode {
  id: number;
  online: boolean;
  version: number;
  sent: number;
  received: number;
}

interface Transmission {
  id: string;
  from: number;
  to: number;
  version: number;
}

interface LogEntry {
  id: number;
  message: string;
  type: 'info' | 'success' | 'warning' | 'system';
}

interface Simulation {
  status: SimulationStatus;
  nodes: GossipNode[];
  transmissions: Transmission[];
  logs: LogEntry[];
  round: number;
  messages: number;
  seed: number;
  version: number;
}

interface Point {
  x: number;
  y: number;
}

const nodeColors = [
  '#38bdf8',
  '#a78bfa',
  '#34d399',
  '#fbbf24',
  '#f472b6',
  '#fb923c',
  '#22d3ee',
  '#818cf8',
  '#4ade80',
  '#60a5fa',
  '#e879f9',
  '#facc15',
];

const SVG_WIDTH = 800;
const SVG_HEIGHT = 440;

const CENTER_X = SVG_WIDTH / 2;
const CENTER_Y = SVG_HEIGHT / 2;

const RADIUS_X = 310;
const RADIUS_Y = 155;

function createNodes(count: number): GossipNode[] {
  return Array.from(
    { length: count },
    (_, index) => ({
      id: index + 1,
      online: true,
      version: 0,
      sent: 0,
      received: 0,
    }),
  );
}

function createSimulation(
  count: number,
): Simulation {
  return {
    status: 'idle',
    nodes: createNodes(count),
    transmissions: [],
    logs: [],
    round: 0,
    messages: 0,
    seed: 123456789,
    version: 0,
  };
}

function getNodePosition(
  index: number,
  count: number,
): Point {
  const angle =
    (index / count) * Math.PI * 2 -
    Math.PI / 2;

  return {
    x:
      CENTER_X +
      Math.cos(angle) * RADIUS_X,

    y:
      CENTER_Y +
      Math.sin(angle) * RADIUS_Y,
  };
}

function nextRandom(seed: number): number {
  return (
    Math.imul(seed, 1664525) +
    1013904223
  ) >>> 0;
}

function addLog(
  logs: LogEntry[],
  message: string,
  type: LogEntry['type'],
): LogEntry[] {
  return [
    ...logs,
    {
      id:
        (logs[logs.length - 1]?.id ?? 0) + 1,
      message,
      type,
    },
  ].slice(-100);
}

function getNetworkStatus(
  nodes: GossipNode[],
  version: number,
): SimulationStatus {
  const online = nodes.filter(
    (node) => node.online,
  );

  if (
    online.length === 0 ||
    !online.some(
      (node) => node.version === version,
    )
  ) {
    return 'stalled';
  }

  if (
    online.every(
      (node) => node.version === version,
    )
  ) {
    return 'converged';
  }

  return 'running';
}

function advanceGossip(
  previous: Simulation,
  fanout: number,
): Simulation {
  if (previous.status !== 'running') {
    return previous;
  }

  const round = previous.round + 1;

  const nodes = previous.nodes.map(
    (node) => ({ ...node }),
  );

  const online = previous.nodes.filter(
    (node) => node.online,
  );

  const informed = online.filter(
    (node) =>
      node.version === previous.version,
  );

  const transmissions: Transmission[] = [];

  let logs = previous.logs;
  let seed = previous.seed;

  logs = addLog(
    logs,
    `Gossip round ${round} started.`,
    'system',
  );

  for (const sender of informed) {
    const peers = online.filter(
      (node) => node.id !== sender.id,
    );

    const selected: GossipNode[] = [];

    while (
      selected.length < fanout &&
      peers.length > 0
    ) {
      seed = nextRandom(seed);

      const index = seed % peers.length;

      const peer = peers.splice(index, 1)[0];

      selected.push(peer);
    }

    for (const receiver of selected) {
      const senderNode = nodes.find(
        (node) => node.id === sender.id,
      );

      const receiverNode = nodes.find(
        (node) => node.id === receiver.id,
      );

      if (!senderNode || !receiverNode) {
        continue;
      }

      senderNode.sent += 1;
      receiverNode.received += 1;

      transmissions.push({
        id: `${round}-${sender.id}-${receiver.id}`,
        from: sender.id,
        to: receiver.id,
        version: previous.version,
      });

      if (
        receiverNode.version <
        previous.version
      ) {
        receiverNode.version =
          previous.version;

        logs = addLog(
          logs,
          `Node ${sender.id} propagated v${previous.version} to Node ${receiver.id}.`,
          'success',
        );
      } else {
        logs = addLog(
          logs,
          `Node ${receiver.id} already holds v${previous.version}.`,
          'info',
        );
      }
    }
  }

  const status = getNetworkStatus(
    nodes,
    previous.version,
  );

  if (status === 'converged') {
    logs = addLog(
      logs,
      `Convergence achieved after ${round} rounds.`,
      'success',
    );
  }

  if (status === 'stalled') {
    logs = addLog(
      logs,
      'Propagation stalled. No informed online node is available.',
      'warning',
    );
  }

  return {
    ...previous,
    status,
    nodes,
    transmissions,
    logs,
    round,
    messages:
      previous.messages +
      transmissions.length,
    seed,
  };
}

export default function GossipSimulator() {
  const [nodeCount, setNodeCount] =
    useState(8);

  const [fanout, setFanout] =
    useState(2);

  const [speed, setSpeed] =
    useState(1400);

  const [simulation, setSimulation] =
    useState<Simulation>(() =>
      createSimulation(8),
    );

  const {
    status,
    nodes,
    transmissions,
    logs,
    round,
    messages,
    version,
  } = simulation;

  const isRunning = status === 'running';
  const isPaused = status === 'paused';

  const onlineNodes = nodes.filter(
    (node) => node.online,
  );

  const offlineCount =
    nodes.length - onlineNodes.length;

  const informedCount =
    version === 0
      ? 0
      : onlineNodes.filter(
          (node) => node.version === version,
        ).length;

  const convergence =
    onlineNodes.length > 0
      ? Math.round(
          (
            informedCount /
            onlineNodes.length
          ) * 100,
        )
      : 0;

  useEffect(() => {
    if (status !== 'running') {
      return;
    }

    const timer = window.setInterval(() => {
      setSimulation((previous) =>
        advanceGossip(previous, fanout),
      );
    }, speed);

    return () => {
      window.clearInterval(timer);
    };
  }, [status, fanout, speed]);

  function startSimulation() {
    setSimulation((previous) => {
      const source = previous.nodes.find(
        (node) => node.online,
      );

      if (!source) {
        return {
          ...previous,
          status: 'stalled',
          logs: addLog(
            previous.logs,
            'Bring at least one node online before publishing.',
            'warning',
          ),
        };
      }

      const nextVersion =
        previous.version + 1;

      const nextNodes =
        previous.nodes.map((node) => ({
          ...node,
          version:
            node.id === source.id
              ? nextVersion
              : node.version,
          sent: 0,
          received: 0,
        }));

      return {
        ...previous,
        status: getNetworkStatus(
          nextNodes,
          nextVersion,
        ),
        nodes: nextNodes,
        transmissions: [],
        round: 0,
        messages: 0,
        version: nextVersion,
        logs: [
          {
            id: 1,
            message:
              `Published version ${nextVersion} to Node ${source.id}.`,
            type: 'system',
          },
        ],
      };
    });
  }

  function togglePause() {
    setSimulation((previous) => ({
      ...previous,

      status:
        previous.status === 'running'
          ? 'paused'
          : previous.status === 'paused'
            ? 'running'
            : previous.status,

      transmissions: [],
    }));
  }

  function toggleNode(id: number) {
    setSimulation((previous) => {
      const target = previous.nodes.find(
        (node) => node.id === id,
      );

      if (!target) {
        return previous;
      }

      const nextNodes = previous.nodes.map(
        (node) =>
          node.id === id
            ? {
                ...node,
                online: !node.online,
              }
            : node,
      );

      let nextStatus = previous.status;

      if (previous.version > 0) {
        nextStatus = getNetworkStatus(
          nextNodes,
          previous.version,
        );

        if (
          previous.status === 'paused' &&
          nextStatus === 'running'
        ) {
          nextStatus = 'paused';
        }
      }

      return {
        ...previous,
        nodes: nextNodes,
        status: nextStatus,

        transmissions:
          previous.transmissions.filter(
            (packet) =>
              packet.from !== id &&
              packet.to !== id,
          ),

        logs: addLog(
          previous.logs,

          target.online
            ? `Node ${id} disconnected from the network.`
            : `Node ${id} recovered and rejoined the network.`,

          target.online
            ? 'warning'
            : 'success',
        ),
      };
    });
  }

  function resetSimulation() {
    setSimulation(
      createSimulation(nodeCount),
    );
  }

  function getPosition(id: number): Point {
    return getNodePosition(
      id - 1,
      nodes.length,
    );
  }

  const statistics = [
    {
      label: 'Online Nodes',
      value: onlineNodes.length,
      icon: Wifi,
      color: 'var(--success)',
    },
    {
      label: 'Offline Nodes',
      value: offlineCount,
      icon: WifiOff,
      color: 'var(--danger)',
    },
    {
      label: 'Gossip Rounds',
      value: round,
      icon: Network,
      color: 'var(--primary-light)',
    },
    {
      label: 'Transmissions',
      value: messages,
      icon: Zap,
      color: 'var(--warning)',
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
        @keyframes gossip-node-pulse {
          0%, 100% {
            opacity: 0.25;
            r: 27px;
          }

          50% {
            opacity: 0.7;
            r: 34px;
          }
        }

        @keyframes gossip-line-flow {
          from {
            stroke-dashoffset: 30;
          }

          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes gossip-log-enter {
          from {
            opacity: 0;
            transform: translateY(4px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .gossip-node-pulse {
          animation:
            gossip-node-pulse
            2s ease-in-out infinite;
        }

        .gossip-active-line {
          animation:
            gossip-line-flow
            1s linear infinite;
        }

        .gossip-log-entry {
          animation:
            gossip-log-enter
            250ms ease-out both;
        }

        .gossip-network-node {
          cursor: pointer;
        }

        .gossip-network-node:focus-visible {
          outline: 2px solid var(--primary);
          outline-offset: 5px;
        }

        .gossip-network-node:hover
        .gossip-node-body {
          stroke-width: 3;
        }

        @media (prefers-reduced-motion: reduce) {
          .gossip-node-pulse,
          .gossip-active-line,
          .gossip-log-entry {
            animation: none;
          }

          .gossip-moving-packet {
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
              bg-success/10 text-success
            "
          >
            <Network size={23} />
          </div>

          <div>
            <h3 className="font-semibold text-foreground">
              Distributed Gossip Protocol
            </h3>

            <p className="mt-1 text-xs text-text-muted">
              Interactive distributed systems simulation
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
                : status === 'converged'
                  ? 'text-success'
                  : status === 'stalled'
                    ? 'text-danger'
                    : 'text-text-muted'
            }
          />

          {status.toUpperCase()}
        </div>
      </header>

      <div className="space-y-8 p-6">

        {/* Configuration */}

        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label
              htmlFor="gossip-node-count"
              className="
                mb-3 block text-xs
                font-medium text-text-secondary
              "
            >
              NETWORK NODES: {nodeCount}
            </label>

            <input
              id="gossip-node-count"
              type="range"
              min={4}
              max={12}
              value={nodeCount}
              disabled={isRunning || isPaused}
              onChange={(event) => {
                const count =
                  Number(event.target.value);

                setNodeCount(count);

                setSimulation(
                  createSimulation(count),
                );
              }}
              className="w-full accent-emerald-500"
            />
          </div>

          <div>
            <label
              htmlFor="gossip-fanout"
              className="
                mb-3 block text-xs
                font-medium text-text-secondary
              "
            >
              GOSSIP FANOUT: {fanout}
            </label>

            <input
              id="gossip-fanout"
              type="range"
              min={1}
              max={4}
              value={fanout}
              onChange={(event) =>
                setFanout(
                  Number(event.target.value),
                )
              }
              className="w-full accent-emerald-500"
            />
          </div>

          <div>
            <label
              htmlFor="gossip-speed"
              className="
                mb-3 block text-xs
                font-medium text-text-secondary
              "
            >
              SIMULATION SPEED
            </label>

            <select
              id="gossip-speed"
              value={speed}
              onChange={(event) =>
                setSpeed(
                  Number(event.target.value),
                )
              }
              className="
                w-full rounded-lg
                border border-border
                bg-background-secondary
                px-3 py-2 text-xs
                text-foreground
              "
            >
              <option value={2800}>0.5x Speed</option>
              <option value={1400}>1x Speed</option>
              <option value={700}>2x Speed</option>
              <option value={350}>4x Speed</option>
            </select>
          </div>
        </div>

        {/* Statistics */}

        <div
          className="
            grid grid-cols-2 gap-3
            lg:grid-cols-4
          "
        >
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
                  className="
                    mt-2 font-mono text-2xl
                    font-semibold
                  "
                >
                  {statistic.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Interactive network topology */}

        <section
          className="
            overflow-hidden rounded-xl
            border border-border
            bg-background-secondary/40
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
                className="text-success"
              />

              <span
                className="
                  font-mono text-xs
                  tracking-wider text-text-secondary
                "
              >
                NETWORK TOPOLOGY
              </span>
            </div>

            <span className="font-mono text-xs text-text-muted">
              DATA VERSION: {version}
            </span>
          </div>

          <div className="overflow-x-auto p-3">
            <svg
              viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
              className="h-auto w-full min-w-[560px]"
              aria-label="Interactive gossip network topology"
            >
              <defs>
                <pattern
                  id="gossip-grid"
                  width="28"
                  height="28"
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
                  id="gossip-packet-glow"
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
                width={SVG_WIDTH}
                height={SVG_HEIGHT}
                fill="url(#gossip-grid)"
                rx="15"
              />

              {/* Peer connections */}

              {nodes.map((source, index) =>
                nodes.slice(index + 1).map(
                  (target) => {
                    const from =
                      getPosition(source.id);

                    const to =
                      getPosition(target.id);

                    return (
                      <line
                        key={`${source.id}-${target.id}`}
                        x1={from.x}
                        y1={from.y}
                        x2={to.x}
                        y2={to.y}
                        stroke="var(--border)"
                        strokeWidth="1"
                        opacity={
                          source.online &&
                          target.online
                            ? 0.7
                            : 0.12
                        }
                        strokeDasharray="4 6"
                      />
                    );
                  },
                ),
              )}

              {/* Active gossip connections */}

              {transmissions.map((packet) => {
                const from =
                  getPosition(packet.from);

                const to =
                  getPosition(packet.to);

                const color =
                  nodeColors[
                    (packet.from - 1) %
                    nodeColors.length
                  ];

                return (
                  <g key={packet.id}>
                    <line
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={color}
                      strokeWidth="2"
                      opacity="0.75"
                      strokeDasharray="7 8"
                      className={
                        isRunning
                          ? 'gossip-active-line'
                          : ''
                      }
                    />

                    {(isRunning ||
                      status === 'converged') && (
                      <circle
                        r="4"
                        fill={color}
                        filter="url(#gossip-packet-glow)"
                        className="gossip-moving-packet"
                      >
                        <animateMotion
                          dur={`${speed / 1000 * 0.85}s`}
                          path={`
                            M ${from.x} ${from.y}
                            L ${to.x} ${to.y}
                          `}
                          repeatCount="1"
                          fill="freeze"
                        />
                      </circle>
                    )}
                  </g>
                );
              })}

              {/* Distributed nodes */}

              {nodes.map((node, index) => {
                const position =
                  getNodePosition(
                    index,
                    nodes.length,
                  );

                const color =
                  nodeColors[
                    index % nodeColors.length
                  ];

                const isInformed =
                  version > 0 &&
                  node.version === version;

                const nodeColor =
                  !node.online
                    ? 'var(--danger)'
                    : isInformed
                      ? color
                      : 'var(--text-muted)';

                return (
                  <g
                    key={node.id}
                    transform={`
                      translate(
                        ${position.x}
                        ${position.y}
                      )
                    `}
                    role="button"
                    tabIndex={0}
                    aria-label={`Node ${node.id}, ${node.online ? 'online' : 'offline'}, version ${node.version}. Toggle connection.`}
                    onClick={() =>
                      toggleNode(node.id)
                    }
                    onKeyDown={(event) => {
                      if (
                        event.key === 'Enter' ||
                        event.key === ' '
                      ) {
                        event.preventDefault();
                        toggleNode(node.id);
                      }
                    }}
                    className="gossip-network-node"
                  >
                    {node.online &&
                      isInformed && (
                        <circle
                          r="29"
                          fill="none"
                          stroke={color}
                          strokeWidth="1.5"
                          opacity="0.4"
                          className={
                            isRunning
                              ? 'gossip-node-pulse'
                              : ''
                          }
                        />
                      )}

                    <circle
                      r="25"
                      fill="var(--surface)"
                      stroke={nodeColor}
                      strokeWidth="1.5"
                      className="gossip-node-body"
                    />

                    <circle
                      r="20"
                      fill={nodeColor}
                      opacity={
                        isInformed && node.online
                          ? 0.12
                          : 0.05
                      }
                    />

                    {/* Server icon */}

                    <g
                      stroke={nodeColor}
                      strokeWidth="1.6"
                      fill="none"
                      strokeLinecap="round"
                    >
                      <rect
                        x="-10"
                        y="-10"
                        width="20"
                        height="8"
                        rx="2"
                      />

                      <rect
                        x="-10"
                        y="3"
                        width="20"
                        height="8"
                        rx="2"
                      />

                      <path d="M-6 -6h1" />
                      <path d="M-6 7h1" />

                      <path d="M2 -6h4" />
                      <path d="M2 7h4" />
                    </g>

                    <circle
                      cx="19"
                      cy="-19"
                      r="4.5"
                      fill={
                        node.online
                          ? 'var(--success)'
                          : 'var(--danger)'
                      }
                      stroke="var(--surface)"
                      strokeWidth="2"
                    />

                    <text
                      y="44"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="600"
                      fill="var(--foreground)"
                    >
                      NODE {node.id}
                    </text>

                    <text
                      y="58"
                      textAnchor="middle"
                      fontSize="10"
                      fill={nodeColor}
                    >
                      {!node.online
                        ? 'OFFLINE'
                        : `VERSION ${node.version}`}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Network legend */}

          <div
            className="
              flex flex-wrap justify-center
              gap-x-6 gap-y-3
              border-t border-border
              px-5 py-4 text-xs
              text-text-secondary
            "
          >
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-success" />
              Online
            </span>

            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Informed
            </span>

            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-danger" />
              Offline
            </span>

            <span className="flex items-center gap-2">
              <span className="h-2 w-5 rounded-full bg-accent" />
              Data transmission
            </span>
          </div>
        </section>

        {/* Individual node monitoring */}

        <section>
          <div className="mb-4 flex items-center gap-2">
            <Server
              size={17}
              className="text-success"
            />

            <h4
              className="
                font-mono text-xs
                tracking-wider text-text-secondary
              "
            >
              NODE MONITORING
            </h4>
          </div>

          <div
            className="
              grid grid-cols-2 gap-3
              sm:grid-cols-3 lg:grid-cols-4
            "
          >
            {nodes.map((node, index) => {
              const color =
                nodeColors[
                  index % nodeColors.length
                ];

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() =>
                    toggleNode(node.id)
                  }
                  aria-pressed={node.online}
                  className="
                    rounded-xl border border-border
                    bg-background-secondary/50
                    p-4 text-left
                    transition-colors
                    hover:border-border-hover
                  "
                >
                  <div
                    className="
                      mb-4 flex items-center
                      justify-between
                    "
                  >
                    <Server
                      size={19}
                      style={{
                        color: node.online
                          ? color
                          : 'var(--danger)',
                      }}
                    />

                    <span
                      className={`
                        h-2 w-2 rounded-full
                        ${
                          node.online
                            ? 'bg-success'
                            : 'bg-danger'
                        }
                      `}
                    />
                  </div>

                  <p className="font-mono text-xs text-foreground">
                    NODE {String(node.id).padStart(2, '0')}
                  </p>

                  <p
                    className={`
                      mt-2 text-[11px]
                      ${
                        node.online
                          ? 'text-success'
                          : 'text-danger'
                      }
                    `}
                  >
                    {node.online
                      ? 'Connected'
                      : 'Disconnected'}
                  </p>

                  <div
                    className="
                      mt-4 space-y-2
                      border-t border-border
                      pt-3 font-mono text-[10px]
                      text-text-secondary
                    "
                  >
                    <div className="flex justify-between">
                      <span>Version</span>
                      <span>{node.version}</span>
                    </div>

                    <div className="flex justify-between">
                      <span>Sent</span>
                      <span>{node.sent}</span>
                    </div>

                    <div className="flex justify-between">
                      <span>Received</span>
                      <span>{node.received}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <p className="mt-3 text-xs text-text-muted">
            Click any node to simulate a failure or recovery.
          </p>
        </section>

        {/* Network convergence */}

        <section
          className="
            rounded-xl border border-border
            bg-background-secondary/50 p-5
          "
        >
          <div
            className="
              mb-5 flex items-center
              justify-between gap-3
            "
          >
            <div className="flex items-center gap-2">
              <CheckCircle2
                size={18}
                className="text-success"
              />

              <span
                className="
                  font-mono text-xs
                  text-text-secondary
                "
              >
                NETWORK CONVERGENCE
              </span>
            </div>

            <span
              className="
                font-mono text-xl
                font-semibold text-success
              "
            >
              {convergence}%
            </span>
          </div>

          <div
            className="
              h-2 overflow-hidden
              rounded-full bg-border
            "
            role="progressbar"
            aria-label="Online network convergence"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={convergence}
          >
            <div
              style={{
                width: `${convergence}%`,
              }}
              className="
                h-full rounded-full
                bg-linear-to-r
                from-cyan-500 to-emerald-400
                transition-all duration-500
              "
            />
          </div>

          <div
            className="
              mt-4 flex flex-wrap
              justify-between gap-2
              text-xs text-text-muted
            "
          >
            <span>
              {informedCount} / {onlineNodes.length}
              {' '}online nodes synchronized
            </span>

            <span>
              {offlineCount} nodes unavailable
            </span>
          </div>

          {status === 'converged' && (
            <div
              className="
                mt-5 flex items-center gap-3
                rounded-lg border border-success/20
                bg-success/5 p-4
                text-xs text-success
              "
            >
              <CheckCircle2
                size={19}
                className="shrink-0"
              />

              All online nodes hold the latest
              information version.
            </div>
          )}

          {status === 'stalled' && (
            <div
              className="
                mt-5 rounded-lg
                border border-danger/20
                bg-danger/5 p-4
                text-xs text-danger
              "
            >
              Propagation is stalled. Recover an
              informed node or publish a new version.
            </div>
          )}
        </section>

        {/* Event terminal */}

        <section
          className="
            overflow-hidden rounded-xl
            border border-border
            bg-background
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
              className="text-success"
            />

            <span className="font-mono text-xs text-text-secondary">
              Gossip protocol trace
            </span>

            <div className="ml-auto flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-danger/70" />
              <span className="h-2 w-2 rounded-full bg-warning/70" />
              <span className="h-2 w-2 rounded-full bg-success/70" />
            </div>
          </div>

          <div
            className="
              min-h-48 max-h-72
              space-y-2 overflow-y-auto
              p-4 font-mono text-xs leading-6
            "
          >
            {logs.length === 0 && (
              <p className="text-text-muted">
                {'>'} Awaiting network initialization...
              </p>
            )}

            {logs.slice(-16).map((log) => (
              <div
                key={log.id}
                className="
                  gossip-log-entry
                  flex items-start gap-3
                "
              >
                <span className="text-text-muted">
                  {String(log.id).padStart(3, '0')}
                </span>

                <span
                  className={
                    log.type === 'success'
                      ? 'text-success'
                      : log.type === 'warning'
                        ? 'text-danger'
                        : log.type === 'system'
                          ? 'text-primary-light'
                          : 'text-text-secondary'
                  }
                >
                  {'>'} {log.message}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Controls */}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={startSimulation}
            disabled={
              isRunning ||
              isPaused ||
              onlineNodes.length === 0
            }
            className="btn-primary"
          >
            <Play size={16} />

            {version > 0
              ? 'Publish New Version'
              : 'Start Gossip'}
          </button>

          <button
            type="button"
            onClick={togglePause}
            disabled={!isRunning && !isPaused}
            className="btn-secondary"
          >
            {isPaused
              ? <Play size={15} />
              : <Pause size={15} />}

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

        <p className="text-xs leading-6 text-text-muted">
          Educational simulation of push-based gossip
          dissemination. Informed nodes contact randomly
          selected online peers during each round.
          Disconnected nodes retain their last known version
          and can synchronize after recovery. This simulation
          runs entirely in the browser and does not establish
          real network connections.
        </p>
      </div>
    </article>
  );
}
