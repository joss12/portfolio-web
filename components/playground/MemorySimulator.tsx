'use client';

import {
  useEffect,
  useState,
} from 'react';

import {
  Activity,
  Binary,
  CheckCircle2,
  Cpu,
  Database,
  Layers3,
  MemoryStick,
  Minimize2,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Terminal,
  Trash2,
  Zap,
} from 'lucide-react';

type AllocationStrategy =
  | 'first-fit'
  | 'best-fit'
  | 'worst-fit';

interface MemoryBlock {
  id: number;
  start: number;
  size: number;
  requested: number;
  allocated: boolean;
  label: string;
  color: string;
}

interface MemoryLog {
  id: number;
  message: string;
  type: 'info' | 'success' | 'error' | 'warning';
}

interface Simulation {
  blocks: MemoryBlock[];
  logs: MemoryLog[];
  nextId: number;
  operations: number;
  failures: number;
  compactions: number;
  seed: number;
}

const TOTAL_MEMORY = 128;

const ALIGNMENT = 4;

const BASE_ADDRESS = 0x1000;

const blockColors = [
  '#38bdf8',
  '#a78bfa',
  '#34d399',
  '#fbbf24',
  '#f472b6',
  '#fb923c',
  '#22d3ee',
  '#818cf8',
  '#4ade80',
  '#e879f9',
  '#60a5fa',
  '#facc15',
];

const strategies = [
  {
    id: 'first-fit',
    name: 'First Fit',
    description:
      'Select the first free block large enough for the allocation.',
  },
  {
    id: 'best-fit',
    name: 'Best Fit',
    description:
      'Select the smallest free block that can satisfy the request.',
  },
  {
    id: 'worst-fit',
    name: 'Worst Fit',
    description:
      'Select the largest available free block.',
  },
] as const;

function createFreeBlock(
  start: number,
  size: number,
): MemoryBlock {
  return {
    id: 0,
    start,
    size,
    requested: 0,
    allocated: false,
    label: 'FREE',
    color: 'var(--border)',
  };
}

function createSimulation(): Simulation {
  return {
    blocks: [
      createFreeBlock(0, TOTAL_MEMORY),
    ],
    logs: [],
    nextId: 1,
    operations: 0,
    failures: 0,
    compactions: 0,
    seed: 123456789,
  };
}

function toHex(address: number): string {
  return `0x${(BASE_ADDRESS + address)
    .toString(16)
    .toUpperCase()
    .padStart(4, '0')}`;
}

function alignSize(size: number): number {
  return Math.ceil(size / ALIGNMENT) * ALIGNMENT;
}

function nextRandom(seed: number): number {
  return (
    Math.imul(seed, 1664525) +
    1013904223
  ) >>> 0;
}

function addLog(
  logs: MemoryLog[],
  message: string,
  type: MemoryLog['type'],
): MemoryLog[] {
  return [
    ...logs,
    {
      id: (logs[logs.length - 1]?.id ?? 0) + 1,
      message,
      type,
    },
  ].slice(-100);
}

function coalesceBlocks(
  blocks: MemoryBlock[],
): MemoryBlock[] {
  const result: MemoryBlock[] = [];

  const sorted = [...blocks].sort(
    (a, b) => a.start - b.start,
  );

  for (const block of sorted) {
    const previous = result[result.length - 1];

    if (
      previous &&
      !previous.allocated &&
      !block.allocated &&
      previous.start + previous.size === block.start
    ) {
      previous.size += block.size;
    } else {
      result.push({ ...block });
    }
  }

  return result;
}

function findSuitableBlock(
  blocks: MemoryBlock[],
  size: number,
  strategy: AllocationStrategy,
): MemoryBlock | undefined {
  const candidates = blocks.filter(
    (block) =>
      !block.allocated &&
      block.size >= size,
  );

  if (candidates.length === 0) {
    return undefined;
  }

  switch (strategy) {
    case 'first-fit':
      return candidates[0];

    case 'best-fit':
      return candidates.reduce(
        (smallest, block) =>
          block.size < smallest.size
            ? block
            : smallest,
      );

    case 'worst-fit':
      return candidates.reduce(
        (largest, block) =>
          block.size > largest.size
            ? block
            : largest,
      );
  }
}

function allocateMemory(
  previous: Simulation,
  requested: number,
  strategy: AllocationStrategy,
): Simulation {
  if (
    !Number.isInteger(requested) ||
    requested <= 0
  ) {
    return previous;
  }

  const size = alignSize(requested);

  const target = findSuitableBlock(
    previous.blocks,
    size,
    strategy,
  );

  if (!target) {
    const freeMemory = previous.blocks
      .filter((block) => !block.allocated)
      .reduce(
        (total, block) => total + block.size,
        0,
      );

    const reason =
      freeMemory >= size
        ? 'External fragmentation'
        : 'Insufficient free memory';

    return {
      ...previous,
      failures: previous.failures + 1,
      operations: previous.operations + 1,
      logs: addLog(
        previous.logs,
        `malloc(${requested}) failed: ${reason}.`,
        'error',
      ),
    };
  }

  const id = previous.nextId;

  const allocatedBlock: MemoryBlock = {
    id,
    start: target.start,
    size,
    requested,
    allocated: true,
    label: `P${String(id).padStart(2, '0')}`,
    color: blockColors[
      (id - 1) % blockColors.length
    ],
  };

  const blocks = previous.blocks.flatMap(
    (block) => {
      if (block !== target) {
        return [block];
      }

      const remaining = block.size - size;

      if (remaining === 0) {
        return [allocatedBlock];
      }

      return [
        allocatedBlock,
        createFreeBlock(
          block.start + size,
          remaining,
        ),
      ];
    },
  );

  return {
    ...previous,
    blocks,
    nextId: id + 1,
    operations: previous.operations + 1,
    logs: addLog(
      previous.logs,
      `malloc(${requested}) → ${toHex(target.start)} | ${size} reserved units.`,
      'success',
    ),
  };
}

function releaseMemory(
  previous: Simulation,
  id: number,
): Simulation {
  const target = previous.blocks.find(
    (block) =>
      block.allocated &&
      block.id === id,
  );

  if (!target) {
    return previous;
  }

  const blocks = previous.blocks.map(
    (block) =>
      block.allocated &&
      block.id === id
        ? createFreeBlock(
            block.start,
            block.size,
          )
        : block,
  );

  return {
    ...previous,
    blocks: coalesceBlocks(blocks),
    operations: previous.operations + 1,
    logs: addLog(
      previous.logs,
      `free(${toHex(target.start)}) → ${target.size} units released.`,
      'info',
    ),
  };
}

function compactMemory(
  previous: Simulation,
): Simulation {
  let cursor = 0;

  let relocated = 0;

  const allocated = previous.blocks
    .filter((block) => block.allocated)
    .map((block) => {
      if (block.start !== cursor) {
        relocated += 1;
      }

      const nextBlock = {
        ...block,
        start: cursor,
      };

      cursor += block.size;

      return nextBlock;
    });

  const remaining =
    TOTAL_MEMORY - cursor;

  const blocks =
    remaining > 0
      ? [
          ...allocated,
          createFreeBlock(
            cursor,
            remaining,
          ),
        ]
      : allocated;

  return {
    ...previous,
    blocks,
    compactions:
      previous.compactions + 1,
    operations:
      previous.operations + 1,

    logs: addLog(
      previous.logs,
      `Compaction completed. ${relocated} blocks relocated; ${remaining} contiguous free units.`,
      'warning',
    ),
  };
}

function advanceWorkload(
  previous: Simulation,
  strategy: AllocationStrategy,
): Simulation {
  const seed = nextRandom(previous.seed);

  const allocated = previous.blocks.filter(
    (block) => block.allocated,
  );

  const usedMemory = allocated.reduce(
    (total, block) => total + block.size,
    0,
  );

  const shouldRelease =
    allocated.length > 0 &&
    (
      usedMemory > TOTAL_MEMORY * 0.8 ||
      seed % 100 < 35
    );

  const nextState = {
    ...previous,
    seed,
  };

  if (shouldRelease) {
    const block =
      allocated[seed % allocated.length];

    return releaseMemory(
      nextState,
      block.id,
    );
  }

  const requested = 3 + (seed % 22);

  return allocateMemory(
    nextState,
    requested,
    strategy,
  );
}

export default function MemorySimulator() {
  const [simulation, setSimulation] =
    useState<Simulation>(createSimulation);

  const [strategy, setStrategy] =
    useState<AllocationStrategy>('first-fit');

  const [requestedSize, setRequestedSize] =
    useState(12);

  const [selectedId, setSelectedId] =
    useState<number | null>(null);

  const [automatic, setAutomatic] =
    useState(false);

  const [speed, setSpeed] =
    useState(1200);

  const {
    blocks,
    logs,
    operations,
    failures,
    compactions,
  } = simulation;

  const allocatedBlocks = blocks.filter(
    (block) => block.allocated,
  );

  const freeBlocks = blocks.filter(
    (block) => !block.allocated,
  );

  const usedMemory = allocatedBlocks.reduce(
    (total, block) => total + block.size,
    0,
  );

  const requestedMemory =
    allocatedBlocks.reduce(
      (total, block) =>
        total + block.requested,
      0,
    );

  const freeMemory =
    TOTAL_MEMORY - usedMemory;

  const largestFreeBlock = Math.max(
    0,
    ...freeBlocks.map(
      (block) => block.size,
    ),
  );

  const internalFragmentation =
    usedMemory - requestedMemory;

  const externalFragmentation =
    freeMemory > 0
      ? Math.round(
          (
            1 -
            largestFreeBlock / freeMemory
          ) * 100,
        )
      : 0;

  const utilization = Math.round(
    (usedMemory / TOTAL_MEMORY) * 100,
  );

  const selectedBlock = allocatedBlocks.find(
    (block) => block.id === selectedId,
  );

  const activeStrategy = strategies.find(
    (item) => item.id === strategy,
  );

  const memoryCells = Array.from(
    { length: TOTAL_MEMORY },
    (_, index) => {
      const block = blocks.find(
        (item) =>
          index >= item.start &&
          index < item.start + item.size,
      );

      return {
        address: index,
        block,
      };
    },
  );

  useEffect(() => {
    if (!automatic) {
      return;
    }

    const timer = window.setInterval(() => {
      setSimulation((previous) =>
        advanceWorkload(
          previous,
          strategy,
        ),
      );
    }, speed);

    return () => {
      window.clearInterval(timer);
    };
  }, [
    automatic,
    strategy,
    speed,
  ]);

  function handleAllocate() {
    setSimulation((previous) =>
      allocateMemory(
        previous,
        requestedSize,
        strategy,
      ),
    );
  }

  function handleRelease() {
    if (selectedId === null) {
      return;
    }

    setSimulation((previous) =>
      releaseMemory(previous, selectedId),
    );

    setSelectedId(null);
  }

  function handleCompaction() {
    setSimulation(compactMemory);
  }

  function handleReset() {
    setAutomatic(false);
    setSelectedId(null);
    setSimulation(createSimulation());
  }

  function createFragmentationDemo() {
    setAutomatic(false);
    setSelectedId(null);

    let next = createSimulation();

    for (let index = 0; index < 8; index++) {
      next = allocateMemory(
        next,
        16,
        'first-fit',
      );
    }

    for (const id of [2, 4, 6, 8]) {
      next = releaseMemory(next, id);
    }

    next.logs = addLog(
      next.logs,
      'Fragmentation demo loaded. Try allocating 24 units.',
      'warning',
    );

    setSimulation(next);
    setRequestedSize(24);
  }

  const statistics = [
    {
      label: 'Used Memory',
      value: `${usedMemory}`,
      suffix: '/ 128',
      icon: MemoryStick,
      color: 'var(--primary-light)',
    },
    {
      label: 'Free Memory',
      value: `${freeMemory}`,
      suffix: 'units',
      icon: Database,
      color: 'var(--success)',
    },
    {
      label: 'Active Blocks',
      value: `${allocatedBlocks.length}`,
      suffix: 'allocations',
      icon: Layers3,
      color: 'var(--accent)',
    },
    {
      label: 'External Fragmentation',
      value: `${externalFragmentation}%`,
      suffix: '',
      icon: Activity,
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
        .memory-lab-grid {
          display: grid;
          grid-template-columns: repeat(16, minmax(0, 1fr));
          gap: 5px;
        }

        .memory-lab-cell {
          position: relative;
          aspect-ratio: 1;
          min-width: 0;
          border-radius: 5px;
          border: 1px solid var(--border);
          background: var(--background-secondary);

          transition:
            background-color 250ms ease,
            border-color 250ms ease,
            box-shadow 250ms ease,
            transform 250ms ease;
        }

        .memory-lab-cell-allocated {
          background: color-mix(
            in srgb,
            var(--memory-color) 25%,
            var(--surface)
          );

          border-color: color-mix(
            in srgb,
            var(--memory-color) 60%,
            transparent
          );

          box-shadow:
            inset 0 0 8px color-mix(
              in srgb,
              var(--memory-color) 10%,
              transparent
            );

          animation:
            memory-lab-cell-enter
            350ms ease-out;
        }

        .memory-lab-cell-padding {
          background-image: repeating-linear-gradient(
            135deg,
            transparent 0px,
            transparent 3px,
            color-mix(
              in srgb,
              var(--memory-color) 35%,
              transparent
            ) 3px,
            color-mix(
              in srgb,
              var(--memory-color) 35%,
              transparent
            ) 5px
          );
        }

        .memory-lab-cell-selected {
          border-color: var(--memory-color);

          box-shadow:
            0 0 12px color-mix(
              in srgb,
              var(--memory-color) 45%,
              transparent
            );

          animation:
            memory-lab-selection
            1.8s ease-in-out infinite;
        }

        .memory-lab-cell:hover {
          transform: scale(1.07);
          z-index: 1;
        }

        .memory-lab-segment {
          transition:
            width 400ms ease,
            background-color 300ms ease;
        }

        .memory-lab-log {
          animation:
            memory-lab-log-enter
            250ms ease-out both;
        }

        @keyframes memory-lab-cell-enter {
          from {
            opacity: 0.5;
            transform: scale(0.8);
          }

          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes memory-lab-selection {
          0%, 100% {
            filter: brightness(1);
          }

          50% {
            filter: brightness(1.35);
          }
        }

        @keyframes memory-lab-log-enter {
          from {
            opacity: 0;
            transform: translateY(4px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 640px) {
          .memory-lab-grid {
            grid-template-columns:
              repeat(8, minmax(0, 1fr));
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .memory-lab-cell,
          .memory-lab-cell-allocated,
          .memory-lab-cell-selected,
          .memory-lab-segment,
          .memory-lab-log {
            animation: none;
            transition: none;
          }

          .memory-lab-cell:hover {
            transform: none;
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
              bg-warning/10 text-warning
            "
          >
            <MemoryStick size={23} />
          </div>

          <div>
            <h3 className="font-semibold text-foreground">
              Memory Allocation Simulator
            </h3>

            <p className="mt-1 text-xs text-text-muted">
              Interactive heap memory management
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
              automatic
                ? 'animate-pulse text-success'
                : 'text-text-muted'
            }
          />

          {automatic ? 'AUTO WORKLOAD' : 'MANUAL'}
        </div>
      </header>

      <div className="space-y-8 p-6">

        {/* Allocation algorithms */}

        <section>
          <div className="mb-4 flex items-center gap-2">
            <Binary
              size={17}
              className="text-warning"
            />

            <h4 className="font-mono text-xs text-text-secondary">
              ALLOCATION STRATEGY
            </h4>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {strategies.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setStrategy(item.id)}
                aria-pressed={strategy === item.id}
                className={`
                  rounded-xl border p-4
                  text-left transition-colors
                  ${
                    strategy === item.id
                      ? 'border-warning/50 bg-warning/5'
                      : 'border-border bg-background-secondary/40 hover:border-border-hover'
                  }
                `}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`
                      text-sm font-semibold
                      ${
                        strategy === item.id
                          ? 'text-warning'
                          : 'text-foreground'
                      }
                    `}
                  >
                    {item.name}
                  </span>

                  {strategy === item.id && (
                    <CheckCircle2
                      size={16}
                      className="text-warning"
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

        {/* Memory statistics */}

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
                  style={{ color: statistic.color }}
                />

                <p className="mt-3 text-xs text-text-muted">
                  {statistic.label}
                </p>

                <div className="mt-2 flex flex-wrap items-baseline gap-1.5">
                  <span
                    style={{ color: statistic.color }}
                    className="font-mono text-2xl font-semibold"
                  >
                    {statistic.value}
                  </span>

                  <span className="text-[10px] text-text-muted">
                    {statistic.suffix}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Heap visualization */}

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
              <MemoryStick
                size={18}
                className="text-warning"
              />

              <h4
                className="
                  font-mono text-xs
                  tracking-wider text-text-secondary
                "
              >
                HEAP MEMORY MAP
              </h4>
            </div>

            <span className="font-mono text-[11px] text-text-muted">
              {toHex(0)} — {toHex(TOTAL_MEMORY - 1)}
            </span>
          </div>

          <div className="space-y-6 p-5">

            {/* Contiguous memory segments */}

            <div
              className="
                flex h-12 overflow-hidden
                rounded-lg border border-border
                bg-background
              "
              aria-label="Contiguous heap memory segments"
            >
              {blocks.map((block) => (
                <button
                  key={
                    block.allocated
                      ? `allocated-${block.id}`
                      : `free-${block.start}`
                  }
                  type="button"
                  disabled={!block.allocated}
                  onClick={() =>
                    setSelectedId(block.id)
                  }
                  title={
                    `${block.label}: ${block.size} units`
                  }
                  style={{
                    width:
                      `${block.size / TOTAL_MEMORY * 100}%`,
                    backgroundColor: block.allocated
                      ? block.color
                      : 'var(--background-secondary)',
                    color: block.allocated
                      ? '#080b12'
                      : 'var(--text-muted)',
                  }}
                  className="
                    memory-lab-segment
                    flex min-w-0 items-center
                    justify-center overflow-hidden
                    border-r border-black/10
                    font-mono text-[10px]
                    font-semibold
                    disabled:opacity-100
                  "
                >
                  {block.size >= 12
                    ? block.label
                    : ''}
                </button>
              ))}
            </div>

            {/* Addressable memory cells */}

            <div className="memory-lab-grid">
              {memoryCells.map(({ address, block }) => {
                const isAllocated =
                  block?.allocated === true;

                const isSelected =
                  isAllocated &&
                  block.id === selectedId;

                const isPadding =
                  isAllocated &&
                  address >=
                    block.start + block.requested;

                return (
                  <button
                    key={address}
                    type="button"
                    disabled={!isAllocated}
                    onClick={() => {
                      if (block?.allocated) {
                        setSelectedId(block.id);
                      }
                    }}
                    aria-label={
                      `${toHex(address)} — ${
                        isAllocated
                          ? `${block.label}${isPadding ? ', alignment padding' : ''}`
                          : 'Free'
                      }`
                    }
                    title={
                      `${toHex(address)} — ${
                        isAllocated
                          ? block.label
                          : 'Free'
                      }`
                    }
                    style={
                      {
                        '--memory-color':
                          block?.color ??
                          'var(--border)',
                      } as React.CSSProperties
                    }
                    className={`
                      memory-lab-cell
                      disabled:opacity-100
                      ${
                        isAllocated
                          ? 'memory-lab-cell-allocated'
                          : ''
                      }
                      ${
                        isPadding
                          ? 'memory-lab-cell-padding'
                          : ''
                      }
                      ${
                        isSelected
                          ? 'memory-lab-cell-selected'
                          : ''
                      }
                    `}
                  >
                    {isAllocated &&
                      address === block.start && (
                        <span
                          style={{
                            color: block.color,
                          }}
                          className="
                            font-mono text-[9px]
                            font-semibold
                          "
                        >
                          {block.label}
                        </span>
                      )}
                  </button>
                );
              })}
            </div>

            {/* Legend */}

            <div
              className="
                flex flex-wrap gap-x-5 gap-y-3
                text-xs text-text-muted
              "
            >
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded border border-border bg-background-secondary" />
                Free
              </span>

              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded border border-primary bg-primary/30" />
                Allocated
              </span>

              <span className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded border border-warning"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(135deg, transparent 0px, transparent 2px, var(--warning) 2px, var(--warning) 3px)',
                  }}
                />
                Alignment padding
              </span>

              <span className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded border border-accent"
                  style={{
                    boxShadow: '0 0 8px var(--accent)',
                  }}
                />
                Selected
              </span>
            </div>
          </div>
        </section>

        {/* Allocation controls */}

        <section
          className="
            rounded-xl border border-border
            bg-background-secondary/40 p-5
          "
        >
          <div className="mb-5 flex items-center gap-2">
            <Cpu
              size={18}
              className="text-warning"
            />

            <h4 className="font-mono text-xs text-text-secondary">
              MEMORY OPERATIONS
            </h4>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            <div>
              <label
                htmlFor="memory-allocation-size"
                className="mb-3 block text-xs text-text-secondary"
              >
                REQUEST SIZE: {requestedSize} units
              </label>

              <input
                id="memory-allocation-size"
                type="range"
                min={1}
                max={64}
                value={requestedSize}
                onChange={(event) =>
                  setRequestedSize(
                    Number(event.target.value),
                  )
                }
                className="w-full accent-amber-500"
              />

              <div className="mt-3 flex justify-between text-xs text-text-muted">
                <span>1 unit</span>
                <span>64 units</span>
              </div>

              <div className="mt-5 rounded-lg border border-border bg-background p-3 font-mono text-xs">
                <p className="text-primary-light">
                  malloc({requestedSize})
                </p>

                <p className="mt-2 text-text-muted">
                  Reserved: {alignSize(requestedSize)} units
                </p>

                <p className="mt-1 text-text-muted">
                  Padding: {alignSize(requestedSize) - requestedSize} units
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center gap-3">
              <button
                type="button"
                onClick={handleAllocate}
                className="btn-primary w-full"
              >
                <Plus size={16} />
                Allocate Memory
              </button>

              <button
                type="button"
                disabled={!selectedBlock}
                onClick={handleRelease}
                className="btn-secondary w-full"
              >
                <Trash2 size={16} />
                Release Selected Block
              </button>

              <button
                type="button"
                onClick={handleCompaction}
                disabled={
                  freeBlocks.length <= 1 &&
                  (
                    freeBlocks.length === 0 ||
                    freeBlocks[0].start + freeBlocks[0].size === TOTAL_MEMORY
                  )
                }
                className="btn-secondary w-full"
              >
                <Minimize2 size={16} />
                Compact Memory
              </button>
            </div>
          </div>
        </section>

        {/* Block inspector */}

        <section
          className="
            rounded-xl border border-border
            bg-background-secondary/40 p-5
          "
        >
          <div className="mb-5 flex items-center gap-2">
            <Layers3
              size={18}
              className="text-primary-light"
            />

            <h4 className="font-mono text-xs text-text-secondary">
              ALLOCATION INSPECTOR
            </h4>
          </div>

          {selectedBlock ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                {
                  label: 'Process',
                  value: selectedBlock.label,
                },
                {
                  label: 'Pointer',
                  value: toHex(selectedBlock.start),
                },
                {
                  label: 'End Address',
                  value: toHex(
                    selectedBlock.start +
                    selectedBlock.size - 1,
                  ),
                },
                {
                  label: 'Requested Size',
                  value: `${selectedBlock.requested} units`,
                },
                {
                  label: 'Reserved Size',
                  value: `${selectedBlock.size} units`,
                },
                {
                  label: 'Alignment Padding',
                  value: `${
                    selectedBlock.size -
                    selectedBlock.requested
                  } units`,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="
                    rounded-lg border border-border
                    bg-background p-3
                  "
                >
                  <p className="text-[10px] text-text-muted">
                    {item.label}
                  </p>

                  <p
                    style={{
                      color: selectedBlock.color,
                    }}
                    className="mt-2 break-all font-mono text-xs"
                  >
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs leading-6 text-text-muted">
              Select an allocated memory cell or
              block to inspect its address, size
              and alignment information.
            </p>
          )}
        </section>

        {/* Allocation table */}

        <section
          className="
            overflow-hidden rounded-xl
            border border-border
          "
        >
          <div
            className="
              flex items-center gap-2
              border-b border-border px-5 py-4
            "
          >
            <Database
              size={17}
              className="text-primary-light"
            />

            <h4 className="font-mono text-xs text-text-secondary">
              MEMORY BLOCK TABLE
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left font-mono text-xs">
              <thead className="bg-background-secondary">
                <tr className="text-text-muted">
                  <th className="px-4 py-3">Block</th>
                  <th className="px-4 py-3">Address</th>
                  <th className="px-4 py-3">Size</th>
                  <th className="px-4 py-3">Requested</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {blocks.map((block) => (
                  <tr
                    key={
                      block.allocated
                        ? `row-${block.id}`
                        : `free-${block.start}`
                    }
                    className="
                      border-t border-border
                      text-text-secondary
                    "
                  >
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        disabled={!block.allocated}
                        onClick={() =>
                          setSelectedId(block.id)
                        }
                        style={{
                          color: block.allocated
                            ? block.color
                            : 'var(--text-muted)',
                        }}
                        className="
                          font-medium
                          disabled:opacity-100
                        "
                      >
                        {block.label}
                      </button>
                    </td>

                    <td className="px-4 py-3">
                      {toHex(block.start)}
                    </td>

                    <td className="px-4 py-3">
                      {block.size}
                    </td>

                    <td className="px-4 py-3">
                      {block.allocated
                        ? block.requested
                        : '—'}
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={
                          block.allocated
                            ? 'text-primary-light'
                            : 'text-success'
                        }
                      >
                        {block.allocated
                          ? 'ALLOCATED'
                          : 'FREE'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Fragmentation analysis */}

        <section
          className="
            rounded-xl border border-border
            bg-background-secondary/40 p-5
          "
        >
          <div className="mb-6 flex items-center gap-2">
            <Activity
              size={18}
              className="text-warning"
            />

            <h4 className="font-mono text-xs text-text-secondary">
              MEMORY ANALYSIS
            </h4>
          </div>

          <div className="space-y-6">

            <div>
              <div className="mb-3 flex justify-between text-xs">
                <span className="text-text-secondary">
                  Memory Utilization
                </span>

                <span className="font-mono text-primary-light">
                  {utilization}%
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-border">
                <div
                  style={{
                    width: `${utilization}%`,
                  }}
                  className="
                    h-full rounded-full
                    bg-linear-to-r
                    from-primary to-accent
                    transition-all duration-500
                  "
                />
              </div>
            </div>

            <div>
              <div className="mb-3 flex justify-between text-xs">
                <span className="text-text-secondary">
                  External Fragmentation
                </span>

                <span className="font-mono text-warning">
                  {externalFragmentation}%
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-border">
                <div
                  style={{
                    width: `${externalFragmentation}%`,
                  }}
                  className="
                    h-full rounded-full
                    bg-linear-to-r
                    from-amber-400 to-orange-500
                    transition-all duration-500
                  "
                />
              </div>
            </div>

            <div>
              <div className="mb-3 flex justify-between text-xs">
                <span className="text-text-secondary">
                  Internal Fragmentation
                </span>

                <span className="font-mono text-violet-400">
                  {internalFragmentation} units
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-border">
                <div
                  style={{
                    width:
                      `${internalFragmentation / TOTAL_MEMORY * 100}%`,
                  }}
                  className="
                    h-full rounded-full
                    bg-violet-500
                    transition-all duration-500
                  "
                />
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              {
                label: 'Largest Free Block',
                value: largestFreeBlock,
              },
              {
                label: 'Operations',
                value: operations,
              },
              {
                label: 'Failed Allocations',
                value: failures,
              },
              {
                label: 'Compactions',
                value: compactions,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="
                  rounded-lg border border-border
                  bg-background p-3
                "
              >
                <p className="text-[10px] text-text-muted">
                  {item.label}
                </p>

                <p className="mt-2 font-mono text-lg text-foreground">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Terminal */}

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
              className="text-warning"
            />

            <span className="font-mono text-xs text-text-secondary">
              Heap execution trace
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
                {'>'} Heap initialized. 128 units available.
              </p>
            )}

            {logs.slice(-16).map((log) => (
              <div
                key={log.id}
                className="
                  memory-lab-log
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

        {/* Automatic workload */}

        <div
          className="
            flex flex-wrap items-center
            justify-between gap-4
          "
        >
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                setAutomatic((previous) => !previous)
              }
              className="btn-primary"
            >
              {automatic
                ? <Pause size={16} />
                : <Play size={16} />}

              {automatic
                ? 'Pause Workload'
                : 'Auto Workload'}
            </button>

            <button
              type="button"
              onClick={createFragmentationDemo}
              className="btn-secondary"
            >
              <Zap size={16} />
              Fragmentation Demo
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="btn-secondary"
            >
              <RotateCcw size={16} />
              Reset
            </button>
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="memory-workload-speed"
              className="text-xs text-text-muted"
            >
              Speed
            </label>

            <select
              id="memory-workload-speed"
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
              <option value={2400}>0.5x</option>
              <option value={1200}>1x</option>
              <option value={600}>2x</option>
              <option value={300}>4x</option>
            </select>
          </div>
        </div>

        {/* Current configuration */}

        <div
          className="
            rounded-lg border border-border
            bg-background-secondary/40
            p-4 text-xs leading-6
            text-text-muted
          "
        >
          <p>
            <span className="text-text-secondary">
              Active algorithm:
            </span>
            {' '}
            {activeStrategy?.name}
          </p>

          <p>
            <span className="text-text-secondary">
              Heap capacity:
            </span>
            {' '}
            {TOTAL_MEMORY} units
          </p>

          <p>
            <span className="text-text-secondary">
              Alignment:
            </span>
            {' '}
            {ALIGNMENT} units
          </p>
        </div>

        <p className="text-xs leading-6 text-text-muted">
          Educational simulation of contiguous heap memory
          allocation. Allocation addresses and pointers are
          illustrative. Memory compaction relocates simulated
          blocks; real systems require appropriate reference
          updates or relocation support. No physical memory
          is directly accessed.
        </p>
      </div>
    </article>
  );
}
