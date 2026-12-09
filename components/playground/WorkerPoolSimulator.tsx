'use client';

import {
  useEffect,
  useState,
} from 'react';

import {
  Activity,
  CheckCircle2,
  Clock,
  Cpu,
  Layers3,
  ListOrdered,
  Pause,
  Play,
  RotateCcw,
  Terminal,
  Zap,
} from 'lucide-react';

type SimulationStatus =
  | 'idle'
  | 'running'
  | 'paused'
  | 'completed';

interface Task {
  id: number;
  duration: number;
  remaining: number;
}

interface Worker {
  id: number;
  task: Task | null;
  completed: number;
}

interface LogEntry {
  id: number;
  message: string;
  type: 'info' | 'success' | 'system';
}

interface Simulation {
  status: SimulationStatus;
  queue: Task[];
  workers: Worker[];
  completed: Task[];
  logs: LogEntry[];
  elapsed: number;
  totalTasks: number;
}

const workerColors = [
  '#38bdf8',
  '#a78bfa',
  '#34d399',
  '#fbbf24',
  '#f472b6',
  '#fb923c',
  '#22d3ee',
  '#818cf8',
];

function createWorkers(count: number): Worker[] {
  return Array.from(
    { length: count },
    (_, index) => ({
      id: index + 1,
      task: null,
      completed: 0,
    }),
  );
}

function createTasks(count: number): Task[] {
  return Array.from(
    { length: count },
    (_, index) => {
      const duration =
        1500 + Math.floor(Math.random() * 3500);

      return {
        id: index + 1,
        duration,
        remaining: duration,
      };
    },
  );
}

function createSimulation(
  workerCount: number,
): Simulation {
  return {
    status: 'idle',
    queue: [],
    workers: createWorkers(workerCount),
    completed: [],
    logs: [],
    elapsed: 0,
    totalTasks: 0,
  };
}

function advanceSimulation(
  previous: Simulation,
  interval: number,
): Simulation {
  if (previous.status !== 'running') {
    return previous;
  }

  const queue = [...previous.queue];
  const completed = [...previous.completed];
  const logs = [...previous.logs];

  function addLog(
    message: string,
    type: LogEntry['type'],
  ) {
    logs.push({
      id: logs.length + 1,
      message,
      type,
    });
  }

  const workers = previous.workers.map(
    (previousWorker) => {
      const worker = {
        ...previousWorker,
      };

      if (worker.task) {
        const remaining = Math.max(
          0,
          worker.task.remaining - interval,
        );

        worker.task = {
          ...worker.task,
          remaining,
        };

        if (remaining === 0) {
          completed.push(worker.task);

          addLog(
            `Worker ${worker.id} completed Task ${worker.task.id}`,
            'success',
          );

          worker.completed += 1;
          worker.task = null;
        }
      }

      if (!worker.task && queue.length > 0) {
        const task = queue.shift();

        if (task) {
          worker.task = task;

          addLog(
            `Worker ${worker.id} acquired Task ${task.id}`,
            'info',
          );
        }
      }

      return worker;
    },
  );

  const isCompleted =
    queue.length === 0 &&
    workers.every((worker) => !worker.task);

  if (isCompleted) {
    addLog(
      'All tasks completed successfully.',
      'system',
    );
  }

  return {
    ...previous,
    status: isCompleted
      ? 'completed'
      : 'running',
    queue,
    workers,
    completed,
    logs,
    elapsed: previous.elapsed + interval,
  };
}

export default function WorkerPoolSimulator() {
  const [workerCount, setWorkerCount] =
    useState(4);

  const [taskCount, setTaskCount] =
    useState(16);

  const [speed, setSpeed] = useState(1);

  const [simulation, setSimulation] =
    useState<Simulation>(() =>
      createSimulation(4),
    );

  const {
    status,
    queue,
    workers,
    completed,
    logs,
    elapsed,
    totalTasks,
  } = simulation;

  const isRunning = status === 'running';
  const isPaused = status === 'paused';
  const isCompleted = status === 'completed';

  const activeWorkers = workers.filter(
    (worker) => worker.task !== null,
  ).length;

  const progress =
    totalTasks > 0
      ? Math.round(
          (completed.length / totalTasks) * 100,
        )
      : 0;

  const elapsedSeconds = elapsed / 1000;

  const throughput =
    elapsedSeconds > 0
      ? (
          completed.length / elapsedSeconds
        ).toFixed(2)
      : '0.00';

  const utilization =
    workers.length > 0
      ? Math.round(
          (activeWorkers / workers.length) * 100,
        )
      : 0;

  useEffect(() => {
    if (status !== 'running') {
      return;
    }

    const interval = window.setInterval(() => {
      setSimulation((previous) =>
        advanceSimulation(previous, 100 * speed),
      );
    }, 100);

    return () => {
      window.clearInterval(interval);
    };
  }, [status, speed]);

  function startSimulation() {
    if (isRunning || isPaused) {
      return;
    }

    setSimulation({
      status: 'running',
      queue: createTasks(taskCount),
      workers: createWorkers(workerCount),
      completed: [],
      elapsed: 0,
      totalTasks: taskCount,
      logs: [
        {
          id: 1,
          message: `Initialized worker pool with ${workerCount} workers.`,
          type: 'system',
        },
        {
          id: 2,
          message: `${taskCount} tasks added to the shared queue.`,
          type: 'info',
        },
      ],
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
    }));
  }

  function resetSimulation() {
    setSimulation(
      createSimulation(workerCount),
    );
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
        @keyframes worker-pool-pulse {
          0%, 100% {
            box-shadow: 0 0 0 transparent;
          }

          50% {
            box-shadow:
              0 0 16px color-mix(
                in srgb,
                var(--worker-color) 25%,
                transparent
              );
          }
        }

        @keyframes worker-pool-flow {
          from {
            background-position: 200% 0;
          }

          to {
            background-position: 0% 0;
          }
        }

        @keyframes worker-pool-task-enter {
          from {
            opacity: 0;
            transform: scale(0.85);
          }

          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .worker-pool-active {
          animation:
            worker-pool-pulse
            1.8s ease-in-out infinite;
        }

        .worker-pool-progress {
          background-image: linear-gradient(
            90deg,
            var(--worker-color),
            color-mix(
              in srgb,
              var(--worker-color) 45%,
              white
            ),
            var(--worker-color)
          );

          background-size: 200% 100%;

          animation:
            worker-pool-flow
            1.5s linear infinite;
        }

        .worker-pool-task {
          animation:
            worker-pool-task-enter
            250ms ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .worker-pool-active,
          .worker-pool-progress,
          .worker-pool-task {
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
              bg-violet-500/10 text-violet-400
            "
          >
            <Cpu size={23} />
          </div>

          <div>
            <h3 className="font-semibold text-foreground">
              Concurrent Worker Pool
            </h3>

            <p className="mt-1 text-xs text-text-muted">
              Interactive concurrency simulation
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

        {/* Configuration */}

        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label
              htmlFor="worker-pool-workers"
              className="
                mb-2 block text-xs
                font-medium text-text-secondary
              "
            >
              WORKERS: {workerCount}
            </label>

            <input
              id="worker-pool-workers"
              type="range"
              min={1}
              max={8}
              value={workerCount}
              disabled={isRunning || isPaused}
              onChange={(event) => {
                const count = Number(
                  event.target.value,
                );

                setWorkerCount(count);

                setSimulation(
                  createSimulation(count),
                );
              }}
              className="w-full accent-violet-500"
            />
          </div>

          <div>
            <label
              htmlFor="worker-pool-tasks"
              className="
                mb-2 block text-xs
                font-medium text-text-secondary
              "
            >
              TASKS: {taskCount}
            </label>

            <input
              id="worker-pool-tasks"
              type="range"
              min={5}
              max={30}
              value={taskCount}
              disabled={isRunning || isPaused}
              onChange={(event) => {
                setTaskCount(
                  Number(event.target.value),
                );
              }}
              className="w-full accent-violet-500"
            />
          </div>

          <div>
            <label
              htmlFor="worker-pool-speed"
              className="
                mb-2 block text-xs
                font-medium text-text-secondary
              "
            >
              SIMULATION SPEED
            </label>

            <select
              id="worker-pool-speed"
              value={speed}
              onChange={(event) =>
                setSpeed(
                  Number(event.target.value),
                )
              }
              className="
                w-full rounded-lg border
                border-border bg-background-secondary
                px-3 py-2 text-xs text-foreground
              "
            >
              <option value={0.5}>0.5x Speed</option>
              <option value={1}>1x Speed</option>
              <option value={2}>2x Speed</option>
              <option value={4}>4x Speed</option>
            </select>
          </div>
        </div>

        {/* Statistics */}

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div
            className="
              rounded-xl border border-border
              bg-background-secondary/50 p-4
            "
          >
            <ListOrdered
              size={17}
              className="mb-3 text-primary-light"
            />

            <p className="text-xs text-text-muted">
              Pending
            </p>

            <p
              className="
                mt-2 font-mono text-2xl
                font-semibold text-foreground
              "
            >
              {queue.length}
            </p>
          </div>

          <div
            className="
              rounded-xl border border-border
              bg-background-secondary/50 p-4
            "
          >
            <Cpu
              size={17}
              className="mb-3 text-violet-400"
            />

            <p className="text-xs text-text-muted">
              Processing
            </p>

            <p
              className="
                mt-2 font-mono text-2xl
                font-semibold text-violet-400
              "
            >
              {activeWorkers}
            </p>
          </div>

          <div
            className="
              rounded-xl border border-border
              bg-background-secondary/50 p-4
            "
          >
            <CheckCircle2
              size={17}
              className="mb-3 text-success"
            />

            <p className="text-xs text-text-muted">
              Completed
            </p>

            <p
              className="
                mt-2 font-mono text-2xl
                font-semibold text-success
              "
            >
              {completed.length}
            </p>
          </div>

          <div
            className="
              rounded-xl border border-border
              bg-background-secondary/50 p-4
            "
          >
            <Zap
              size={17}
              className="mb-3 text-warning"
            />

            <p className="text-xs text-text-muted">
              Tasks / second
            </p>

            <p
              className="
                mt-2 font-mono text-2xl
                font-semibold text-warning
              "
            >
              {throughput}
            </p>
          </div>
        </div>

        {/* Shared queue */}

        <section
          className="
            rounded-xl border border-border
            bg-background-secondary/30 p-5
          "
        >
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers3
                size={17}
                className="text-primary-light"
              />

              <h4
                className="
                  font-mono text-xs
                  tracking-wider text-text-secondary
                "
              >
                SHARED TASK QUEUE
              </h4>
            </div>

            <span className="font-mono text-xs text-text-muted">
              {queue.length} pending
            </span>
          </div>

          <div className="flex min-h-12 flex-wrap gap-2">
            {queue.length === 0 ? (
              <p className="text-xs leading-8 text-text-muted">
                {isCompleted
                  ? 'Queue successfully drained.'
                  : 'No pending tasks.'}
              </p>
            ) : (
              queue.map((task) => (
                <div
                  key={task.id}
                  className="
                    worker-pool-task
                    flex h-10 min-w-10 items-center
                    justify-center rounded-lg
                    border border-primary/20
                    bg-primary/5 px-2
                    font-mono text-xs
                    text-primary-light
                  "
                >
                  T{String(task.id).padStart(2, '0')}
                </div>
              ))
            )}
          </div>
        </section>

        {/* Worker pool */}

        <section>
          <div
            className="
              mb-5 flex flex-wrap items-center
              justify-between gap-3
            "
          >
            <div className="flex items-center gap-2">
              <Cpu
                size={18}
                className="text-violet-400"
              />

              <h4
                className="
                  font-mono text-xs
                  tracking-wider text-text-secondary
                "
              >
                CONCURRENT WORKERS
              </h4>
            </div>

            <span className="font-mono text-xs text-text-muted">
              Utilization: {utilization}%
            </span>
          </div>

          <div
            className="
              grid gap-3 sm:grid-cols-2
              lg:grid-cols-4
            "
          >
            {workers.map((worker, index) => {
              const color =
                workerColors[index % workerColors.length];

              const workerProgress = worker.task
                ? Math.round(
                    (
                      (
                        worker.task.duration -
                        worker.task.remaining
                      ) /
                      worker.task.duration
                    ) * 100,
                  )
                : 0;

              return (
                <div
                  key={worker.id}
                  style={
                    {
                      '--worker-color': color,
                    } as React.CSSProperties
                  }
                  className={`
                    rounded-xl border border-border
                    bg-background-secondary/50 p-4

                    ${
                      worker.task && isRunning
                        ? 'worker-pool-active'
                        : ''
                    }
                  `}
                >
                  <div
                    className="
                      mb-4 flex items-center
                      justify-between gap-2
                    "
                  >
                    <Cpu
                      size={22}
                      style={{
                        color,
                      }}
                    />

                    <span
                      className={`
                        h-2 w-2 rounded-full

                        ${
                          worker.task
                            ? isPaused
                              ? 'bg-warning'
                              : 'animate-pulse bg-success'
                            : 'bg-text-muted'
                        }
                      `}
                    />
                  </div>

                  <h5
                    className="
                      font-mono text-xs
                      font-medium text-foreground
                    "
                  >
                    WORKER {String(worker.id).padStart(2, '0')}
                  </h5>

                  <p
                    className="
                      mt-2 text-[11px]
                      text-text-muted
                    "
                  >
                    {worker.task
                      ? `Task ${worker.task.id}`
                      : 'Waiting for task'}
                  </p>

                  <div
                    className="
                      mt-4 h-1.5 overflow-hidden
                      rounded-full bg-border
                    "
                  >
                    <div
                      style={{
                        width: `${workerProgress}%`,
                        backgroundColor: color,
                      }}
                      className={`
                        h-full rounded-full
                        transition-all duration-100

                        ${
                          worker.task && isRunning
                            ? 'worker-pool-progress'
                            : ''
                        }
                      `}
                    />
                  </div>

                  <div
                    className="
                      mt-3 flex items-center
                      justify-between
                      font-mono text-[10px]
                      text-text-muted
                    "
                  >
                    <span>{workerProgress}%</span>

                    <span>
                      Done: {worker.completed}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Completed tasks */}

        <section
          className="
            rounded-xl border border-success/20
            bg-success/5 p-5
          "
        >
          <div className="mb-4 flex items-center gap-2">
            <CheckCircle2
              size={17}
              className="text-success"
            />

            <h4
              className="
                font-mono text-xs
                tracking-wider text-success
              "
            >
              COMPLETED TASKS
            </h4>
          </div>

          <div className="flex min-h-10 flex-wrap gap-2">
            {completed.length === 0 ? (
              <p className="text-xs leading-8 text-text-muted">
                Waiting for completed tasks...
              </p>
            ) : (
              completed.map((task) => (
                <div
                  key={task.id}
                  className="
                    worker-pool-task
                    inline-flex items-center gap-1.5
                    rounded-lg border border-success/20
                    bg-success/10 px-2.5 py-2
                    font-mono text-[11px] text-success
                  "
                >
                  <CheckCircle2 size={12} />

                  T{String(task.id).padStart(2, '0')}
                </div>
              ))
            )}
          </div>
        </section>

        {/* Overall progress */}

        <div
          className="
            rounded-xl border border-border
            bg-background-secondary/50 p-5
          "
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-xs text-text-secondary">
              OVERALL EXECUTION
            </span>

            <span className="font-mono text-sm text-success">
              {progress}%
            </span>
          </div>

          <div
            className="
              h-2 overflow-hidden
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
                from-violet-500
                via-primary to-success
                transition-all duration-300
              "
            />
          </div>

          <div
            className="
              mt-4 flex items-center
              gap-2 text-xs text-text-muted
            "
          >
            <Clock size={13} />

            Elapsed simulation time:
            {' '}
            {elapsedSeconds.toFixed(1)}s
          </div>
        </div>

        {/* Terminal */}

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

            <span className="font-mono text-xs text-text-secondary">
              Worker execution trace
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
              min-h-48 max-h-72
              space-y-2 overflow-y-auto
              p-4 font-mono text-xs leading-6
            "
          >
            {logs.length === 0 && (
              <p className="text-text-muted">
                {'>'} Awaiting worker pool initialization...
              </p>
            )}

            {logs.slice(-15).map((log) => (
              <div
                key={log.id}
                className="flex items-start gap-3"
              >
                <span className="text-text-muted">
                  {String(log.id).padStart(2, '0')}
                </span>

                <span
                  className={
                    log.type === 'success'
                      ? 'text-success'
                      : log.type === 'system'
                        ? 'text-warning'
                        : 'text-primary-light'
                  }
                >
                  {'>'}
                </span>

                <span
                  className={
                    log.type === 'success'
                      ? 'text-success'
                      : log.type === 'system'
                        ? 'text-warning'
                        : 'text-text-secondary'
                  }
                >
                  {log.message}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={isRunning || isPaused}
            onClick={startSimulation}
            className="btn-primary"
          >
            <Play size={16} />

            Start Workers
          </button>

          <button
            type="button"
            disabled={!isRunning && !isPaused}
            onClick={togglePause}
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

        <p className="text-xs leading-6 text-text-muted">
          Educational simulation of a concurrent worker
          pool. Tasks are scheduled and progressed using
          browser timers. This demonstrates worker pool
          behavior rather than actual parallel CPU
          execution.
        </p>
      </div>
    </article>
  );
}
