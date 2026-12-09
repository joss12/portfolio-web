'use client';

import {
  useEffect,
  useState,
} from 'react';

import {
  Activity,
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Clock,
  Database,
  Gauge,
  Monitor,
  Network,
  Pause,
  Play,
  RotateCcw,
  Server,
  ShieldAlert,
  SkipForward,
  Terminal,
  Unplug,
  Wifi,
  Zap,
} from 'lucide-react';

type TcpState =
  | 'CLOSED'
  | 'LISTEN'
  | 'SYN-SENT'
  | 'SYN-RECEIVED'
  | 'ESTABLISHED'
  | 'FIN-WAIT-1'
  | 'FIN-WAIT-2'
  | 'CLOSE-WAIT'
  | 'LAST-ACK'
  | 'TIME-WAIT';

type SimulationStatus =
  | 'idle'
  | 'running'
  | 'paused'
  | 'completed';

type ConnectionPhase =
  | 'handshake'
  | 'transfer'
  | 'ready-to-close'
  | 'termination'
  | 'closed';

type PacketDirection =
  | 'client-to-server'
  | 'server-to-client';

type PacketStatus =
  | 'delivered'
  | 'lost'
  | 'in-flight';

interface TcpPacket {
  id: number;
  direction: PacketDirection;
  flags: string[];
  sequence: number;
  acknowledgement: number;
  length: number;
  window: number;
  status: PacketStatus;
  retransmission: boolean;
  tick: number;
  description: string;
}

interface OutstandingSegment {
  sequence: number;
  length: number;
  packetId: number;
  sentAt: number;
  lost: boolean;
  attempts: number;
}

interface ReceivedSegment {
  sequence: number;
  length: number;
}

interface LogEntry {
  id: number;
  message: string;
  type:
    | 'info'
    | 'success'
    | 'warning'
    | 'error';
}

interface Simulation {
  status: SimulationStatus;
  phase: ConnectionPhase;

  clientState: TcpState;
  serverState: TcpState;

  clientInitialSequence: number;
  serverInitialSequence: number;

  sendNext: number;
  sendUnacknowledged: number;
  receiveNext: number;

  congestionWindow: number;
  slowStartThreshold: number;

  outstanding: OutstandingSegment[];
  received: ReceivedSegment[];

  packets: TcpPacket[];
  logs: LogEntry[];

  totalBytes: number;
  deliveredBytes: number;

  transmittedPackets: number;
  lostPackets: number;
  retransmissions: number;
  acknowledgedSegments: number;

  handshakeStep: number;
  terminationStep: number;

  tick: number;
  nextPacketId: number;
  seed: number;
}

interface Configuration {
  segmentCount: number;
  receiverWindow: number;
  packetLoss: number;
  congestionControl: boolean;
}

const MSS = 256;

const TICK_MS = 900;

const RETRANSMISSION_TIMEOUT = 4;

const CLIENT_ISN = 1000;

const SERVER_ISN = 5000;

const MAX_PACKET_HISTORY = 160;

const MAX_LOG_HISTORY = 100;

const COLORS = {
  client: '#38bdf8',
  server: '#34d399',
  handshake: '#a78bfa',
  data: '#38bdf8',
  acknowledgement: '#34d399',
  retransmission: '#fbbf24',
  lost: '#f87171',
  termination: '#f472b6',
};

function createSimulation(
  segmentCount: number,
): Simulation {
  return {
    status: 'idle',
    phase: 'handshake',

    clientState: 'CLOSED',
    serverState: 'LISTEN',

    clientInitialSequence: CLIENT_ISN,
    serverInitialSequence: SERVER_ISN,

    sendNext: CLIENT_ISN + 1,
    sendUnacknowledged: CLIENT_ISN + 1,
    receiveNext: CLIENT_ISN + 1,

    congestionWindow: 1,
    slowStartThreshold: 8,

    outstanding: [],
    received: [],

    packets: [],
    logs: [],

    totalBytes: segmentCount * MSS,
    deliveredBytes: 0,

    transmittedPackets: 0,
    lostPackets: 0,
    retransmissions: 0,
    acknowledgedSegments: 0,

    handshakeStep: 0,
    terminationStep: 0,

    tick: 0,
    nextPacketId: 1,
    seed: 123456789,
  };
}

function nextRandom(seed: number): number {
  return (
    Math.imul(seed, 1664525) +
    1013904223
  ) >>> 0;
}

function addLog(
  simulation: Simulation,
  message: string,
  type: LogEntry['type'],
): void {
  simulation.logs = [
    ...simulation.logs,
    {
      id:
        (simulation.logs[
          simulation.logs.length - 1
        ]?.id ?? 0) + 1,

      message,
      type,
    },
  ].slice(-MAX_LOG_HISTORY);
}

function recordPacket(
  simulation: Simulation,
  packet: Omit<TcpPacket, 'id' | 'tick'>,
): number {
  const id = simulation.nextPacketId++;

  simulation.packets = [
    ...simulation.packets,
    {
      ...packet,
      id,
      tick: simulation.tick,
    },
  ].slice(-MAX_PACKET_HISTORY);

  simulation.transmittedPackets += 1;

  if (packet.status === 'lost') {
    simulation.lostPackets += 1;
  }

  if (packet.retransmission) {
    simulation.retransmissions += 1;
  }

  return id;
}

function cloneSimulation(
  previous: Simulation,
): Simulation {
  return {
    ...previous,

    outstanding: previous.outstanding.map(
      (segment) => ({ ...segment }),
    ),

    received: previous.received.map(
      (segment) => ({ ...segment }),
    ),

    packets: [...previous.packets],

    logs: [...previous.logs],
  };
}

function advanceHandshake(
  simulation: Simulation,
  configuration: Configuration,
): void {
  const window =
    configuration.receiverWindow * MSS;

  switch (simulation.handshakeStep) {
    case 0: {
      simulation.clientState = 'SYN-SENT';

      simulation.serverState =
        'SYN-RECEIVED';

      recordPacket(simulation, {
        direction: 'client-to-server',
        flags: ['SYN'],

        sequence: CLIENT_ISN,
        acknowledgement: 0,

        length: 0,
        window,

        status: 'delivered',
        retransmission: false,

        description:
          'Client initiates a TCP connection.',
      });

      addLog(
        simulation,
        `Client → Server: SYN, SEQ=${CLIENT_ISN}`,
        'info',
      );

      break;
    }

    case 1: {
      recordPacket(simulation, {
        direction: 'server-to-client',
        flags: ['SYN', 'ACK'],

        sequence: SERVER_ISN,
        acknowledgement: CLIENT_ISN + 1,

        length: 0,
        window,

        status: 'delivered',
        retransmission: false,

        description:
          'Server acknowledges the SYN and advertises its initial sequence number.',
      });

      simulation.clientState =
        'ESTABLISHED';

      addLog(
        simulation,
        `Server → Client: SYN-ACK, SEQ=${SERVER_ISN}, ACK=${CLIENT_ISN + 1}`,
        'info',
      );

      break;
    }

    case 2: {
      recordPacket(simulation, {
        direction: 'client-to-server',
        flags: ['ACK'],

        sequence: CLIENT_ISN + 1,
        acknowledgement: SERVER_ISN + 1,

        length: 0,
        window,

        status: 'delivered',
        retransmission: false,

        description:
          'Client completes the three-way handshake.',
      });

      simulation.serverState =
        'ESTABLISHED';

      simulation.phase = 'transfer';

      addLog(
        simulation,
        'TCP connection established.',
        'success',
      );

      break;
    }
  }

  simulation.handshakeStep += 1;
}

function transmitSegment(
  simulation: Simulation,
  configuration: Configuration,
  sequence: number,
  length: number,
  retransmission: boolean,
  attempts: number,
): OutstandingSegment {
  simulation.seed = nextRandom(
    simulation.seed,
  );

  const random =
    simulation.seed / 4294967296;

  const lost =
    random < configuration.packetLoss / 100;

  const packetId = recordPacket(
    simulation,
    {
      direction: 'client-to-server',

      flags: ['PSH', 'ACK'],

      sequence,
      acknowledgement: SERVER_ISN + 1,

      length,
      window:
        configuration.receiverWindow * MSS,

      status: lost
        ? 'lost'
        : 'in-flight',

      retransmission,

      description: retransmission
        ? 'Retransmitted TCP data segment.'
        : 'TCP data segment carrying application payload.',
    },
  );

  if (lost) {
    addLog(
      simulation,
      `Packet lost: SEQ=${sequence}, LEN=${length}`,
      'error',
    );
  } else {
    addLog(
      simulation,
      `${retransmission ? 'Retransmitted' : 'Sent'} segment: SEQ=${sequence}, LEN=${length}`,
      retransmission
        ? 'warning'
        : 'info',
    );
  }

  return {
    sequence,
    length,
    packetId,
    sentAt: simulation.tick,
    lost,
    attempts,
  };
}

function updatePacketStatus(
  simulation: Simulation,
  id: number,
  status: PacketStatus,
): void {
  simulation.packets =
    simulation.packets.map((packet) =>
      packet.id === id
        ? { ...packet, status }
        : packet,
    );
}

function receiveSegment(
  simulation: Simulation,
  segment: OutstandingSegment,
): void {
  const alreadyReceived =
    simulation.received.some(
      (item) =>
        item.sequence === segment.sequence,
    );

  if (
    segment.sequence >= simulation.receiveNext &&
    !alreadyReceived
  ) {
    simulation.received.push({
      sequence: segment.sequence,
      length: segment.length,
    });
  }

  while (true) {
    const index =
      simulation.received.findIndex(
        (item) =>
          item.sequence ===
          simulation.receiveNext,
      );

    if (index === -1) {
      break;
    }

    const segment =
      simulation.received.splice(index, 1)[0];

    simulation.receiveNext += segment.length;
  }

  simulation.deliveredBytes = Math.min(
    simulation.totalBytes,

    simulation.receiveNext -
      (CLIENT_ISN + 1),
  );
}

function acknowledgeData(
  simulation: Simulation,
  configuration: Configuration,
): void {
  const acknowledgement =
    simulation.receiveNext;

  const oldAcknowledgement =
    simulation.sendUnacknowledged;

  const bufferedBytes =
    simulation.received.reduce(
      (total, segment) =>
        total + segment.length,
      0,
    );

  recordPacket(simulation, {
    direction: 'server-to-client',

    flags: ['ACK'],

    sequence: SERVER_ISN + 1,
    acknowledgement,

    length: 0,

    window: Math.max(
      0,
      configuration.receiverWindow * MSS -
        bufferedBytes,
    ),

    status: 'delivered',
    retransmission: false,

    description:
      'Cumulative acknowledgement of contiguous received bytes.',
  });

  if (
    acknowledgement <= oldAcknowledgement
  ) {
    addLog(
      simulation,
      `Duplicate ACK=${acknowledgement}. Waiting for missing data.`,
      'warning',
    );

    return;
  }

  const acknowledged =
    simulation.outstanding.filter(
      (segment) =>
        segment.sequence + segment.length <=
        acknowledgement,
    );

  simulation.outstanding =
    simulation.outstanding.filter(
      (segment) =>
        segment.sequence + segment.length >
        acknowledgement,
    );

  simulation.sendUnacknowledged =
    acknowledgement;

  simulation.acknowledgedSegments +=
    acknowledged.length;

  if (configuration.congestionControl) {
    for (
      let index = 0;
      index < acknowledged.length;
      index++
    ) {
      if (
        simulation.congestionWindow <
        simulation.slowStartThreshold
      ) {
        simulation.congestionWindow += 1;
      } else {
        simulation.congestionWindow +=
          1 / simulation.congestionWindow;
      }
    }

    simulation.congestionWindow =
      Math.min(
        32,
        simulation.congestionWindow,
      );
  }

  addLog(
    simulation,
    `Server → Client: ACK=${acknowledgement}, ${acknowledged.length} segments acknowledged.`,
    'success',
  );
}

function advanceTransfer(
  simulation: Simulation,
  configuration: Configuration,
): void {
  // Deliver successful segments after one tick.

  let receivedData = false;

  for (const segment of simulation.outstanding) {
    if (
      !segment.lost &&
      simulation.tick - segment.sentAt === 1
    ) {
      receiveSegment(
        simulation,
        segment,
      );

      updatePacketStatus(
        simulation,
        segment.packetId,
        'delivered',
      );

      receivedData = true;
    }
  }

  // Generate a cumulative acknowledgement.

  if (receivedData) {
    acknowledgeData(
      simulation,
      configuration,
    );
  }

  // Retransmit the oldest timed-out lost segment.

  const timedOut =
    simulation.outstanding.find(
      (segment) =>
        segment.lost &&
        simulation.tick - segment.sentAt >=
          RETRANSMISSION_TIMEOUT,
    );

  if (timedOut) {
    if (configuration.congestionControl) {
      simulation.slowStartThreshold =
        Math.max(
          2,
          Math.floor(
            simulation.congestionWindow / 2,
          ),
        );

      simulation.congestionWindow = 1;
    }

    addLog(
      simulation,
      `Retransmission timeout for SEQ=${timedOut.sequence}.`,
      'warning',
    );

    const replacement = transmitSegment(
      simulation,
      configuration,

      timedOut.sequence,
      timedOut.length,

      true,
      timedOut.attempts + 1,
    );

    simulation.outstanding =
      simulation.outstanding.map(
        (segment) =>
          segment.sequence ===
          timedOut.sequence
            ? replacement
            : segment,
      );
  }

  // Determine the permitted sending window.

  const receiverWindow =
    configuration.receiverWindow * MSS;

  const congestionWindow =
    configuration.congestionControl
      ? Math.floor(
          simulation.congestionWindow,
        ) * MSS
      : receiverWindow;

  const effectiveWindow = Math.min(
    receiverWindow,
    congestionWindow,
  );

  const finalSequence =
    CLIENT_ISN + 1 +
    simulation.totalBytes;

  // Send new data while the window permits.

  while (
    simulation.sendNext < finalSequence &&
    simulation.sendNext -
      simulation.sendUnacknowledged +
      MSS <=
      effectiveWindow
  ) {
    const length = Math.min(
      MSS,

      finalSequence -
        simulation.sendNext,
    );

    const segment = transmitSegment(
      simulation,
      configuration,

      simulation.sendNext,
      length,

      false,
      1,
    );

    simulation.outstanding.push(segment);

    simulation.sendNext += length;
  }

  if (
    simulation.deliveredBytes >=
      simulation.totalBytes &&
    simulation.outstanding.length === 0
  ) {
    simulation.phase = 'ready-to-close';

    simulation.status = 'paused';

    addLog(
      simulation,
      `Transfer completed: ${simulation.deliveredBytes} bytes acknowledged.`,
      'success',
    );
  }
}

function advanceTermination(
  simulation: Simulation,
  configuration: Configuration,
): void {
  const clientSequence =
    CLIENT_ISN + 1 +
    simulation.totalBytes;

  const serverSequence =
    SERVER_ISN + 1;

  const window =
    configuration.receiverWindow * MSS;

  switch (simulation.terminationStep) {
    case 0: {
      simulation.clientState = 'FIN-WAIT-1';

      simulation.serverState = 'CLOSE-WAIT';

      recordPacket(simulation, {
        direction: 'client-to-server',
        flags: ['FIN', 'ACK'],

        sequence: clientSequence,
        acknowledgement: serverSequence,

        length: 0,
        window,

        status: 'delivered',
        retransmission: false,

        description:
          'Client requests an orderly connection termination.',
      });

      addLog(
        simulation,
        'Client → Server: FIN-ACK',
        'info',
      );

      break;
    }

    case 1: {
      simulation.clientState = 'FIN-WAIT-2';

      recordPacket(simulation, {
        direction: 'server-to-client',
        flags: ['ACK'],

        sequence: serverSequence,
        acknowledgement: clientSequence + 1,

        length: 0,
        window,

        status: 'delivered',
        retransmission: false,

        description:
          'Server acknowledges the client FIN.',
      });

      addLog(
        simulation,
        'Server → Client: ACK',
        'info',
      );

      break;
    }

    case 2: {
      simulation.serverState = 'LAST-ACK';

      recordPacket(simulation, {
        direction: 'server-to-client',
        flags: ['FIN', 'ACK'],

        sequence: serverSequence,
        acknowledgement: clientSequence + 1,

        length: 0,
        window,

        status: 'delivered',
        retransmission: false,

        description:
          'Server closes its sending side.',
      });

      addLog(
        simulation,
        'Server → Client: FIN-ACK',
        'info',
      );

      break;
    }

    case 3: {
      simulation.clientState = 'TIME-WAIT';

      simulation.serverState = 'CLOSED';

      recordPacket(simulation, {
        direction: 'client-to-server',
        flags: ['ACK'],

        sequence: clientSequence + 1,
        acknowledgement: serverSequence + 1,

        length: 0,
        window,

        status: 'delivered',
        retransmission: false,

        description:
          'Client acknowledges the server FIN and enters TIME-WAIT.',
      });

      addLog(
        simulation,
        'Client entered TIME-WAIT.',
        'success',
      );

      break;
    }

    case 4: {
      simulation.clientState = 'CLOSED';

      simulation.serverState = 'CLOSED';

      simulation.phase = 'closed';

      simulation.status = 'completed';

      addLog(
        simulation,
        'Simulated TIME-WAIT completed. Connection closed.',
        'success',
      );

      break;
    }
  }

  simulation.terminationStep += 1;
}

function advanceSimulation(
  previous: Simulation,
  configuration: Configuration,
): Simulation {
  if (
    previous.phase === 'closed' ||
    previous.phase === 'ready-to-close'
  ) {
    return previous;
  }

  const simulation =
    cloneSimulation(previous);

  simulation.tick += 1;

  switch (simulation.phase) {
    case 'handshake':
      advanceHandshake(
        simulation,
        configuration,
      );

      break;

    case 'transfer':
      advanceTransfer(
        simulation,
        configuration,
      );

      break;

    case 'termination':
      advanceTermination(
        simulation,
        configuration,
      );

      break;
  }

  return simulation;
}

function getPacketColor(
  packet: TcpPacket,
): string {
  if (packet.status === 'lost') {
    return COLORS.lost;
  }

  if (packet.retransmission) {
    return COLORS.retransmission;
  }

  if (packet.flags.includes('SYN')) {
    return COLORS.handshake;
  }

  if (packet.flags.includes('FIN')) {
    return COLORS.termination;
  }

  if (packet.length > 0) {
    return COLORS.data;
  }

  return COLORS.acknowledgement;
}

function formatBytes(bytes: number): string {
  if (bytes >= 1024) {
    return `${(bytes / 1024).toFixed(2)} KB`;
  }

  return `${bytes} B`;
}

export default function TcpSimulator() {
  const [segmentCount, setSegmentCount] =
    useState(16);

  const [receiverWindow, setReceiverWindow] =
    useState(8);

  const [packetLoss, setPacketLoss] =
    useState(15);

  const [
    congestionControl,
    setCongestionControl,
  ] = useState(true);

  const [speed, setSpeed] =
    useState(1);

  const [
    selectedPacketId,
    setSelectedPacketId,
  ] = useState<number | null>(null);

  const [simulation, setSimulation] =
    useState<Simulation>(() =>
      createSimulation(16),
    );

  const {
    status,
    phase,

    clientState,
    serverState,

    packets,
    logs,

    outstanding,
    received,

    totalBytes,
    deliveredBytes,

    transmittedPackets,
    lostPackets,
    retransmissions,

    congestionWindow,
    slowStartThreshold,

    sendNext,
    sendUnacknowledged,
    receiveNext,

    tick,
  } = simulation;

  const isRunning =
    status === 'running';

  const isPaused =
    status === 'paused';

  const isIdle =
    status === 'idle';

  const isCompleted =
    status === 'completed';

  const progress = Math.min(
    100,

    Math.round(
      deliveredBytes / totalBytes * 100,
    ),
  );

  const actualLossRate =
    transmittedPackets > 0
      ? (
          lostPackets /
          transmittedPackets * 100
        ).toFixed(1)
      : '0.0';

  const bytesInFlight =
    sendNext - sendUnacknowledged;

  const effectiveWindow = Math.min(
    receiverWindow,

    congestionControl
      ? Math.floor(congestionWindow)
      : receiverWindow,
  );

  const selectedPacket =
    packets.find(
      (packet) =>
        packet.id === selectedPacketId,
    ) ?? packets[packets.length - 1];

  const recentPackets =
    packets.slice(-10);

  const latestPackets =
    packets.filter(
      (packet) =>
        packet.tick === tick &&
        packet.status !== 'lost',
    );

  useEffect(() => {
    if (status !== 'running') {
      return;
    }

    const timer = window.setInterval(() => {
      setSimulation((previous) =>
        previous.status === 'running'
          ? advanceSimulation(
              previous,
              {
                segmentCount,
                receiverWindow,
                packetLoss,
                congestionControl,
              },
            )
          : previous,
      );
    }, TICK_MS / speed);

    return () => {
      window.clearInterval(timer);
    };
  }, [
    status,
    speed,
    segmentCount,
    receiverWindow,
    packetLoss,
    congestionControl,
  ]);

  function startConnection() {
    setSelectedPacketId(null);

    setSimulation({
      ...createSimulation(segmentCount),
      status: 'running',
    });
  }

  function togglePause() {
    setSimulation((previous) => {
      if (
        previous.phase === 'ready-to-close' ||
        previous.phase === 'closed'
      ) {
        return previous;
      }

      return {
        ...previous,

        status:
          previous.status === 'running'
            ? 'paused'
            : 'running',
      };
    });
  }

  function stepSimulation() {
    setSimulation((previous) => {
      const next = advanceSimulation(
        previous,
        {
          segmentCount,
          receiverWindow,
          packetLoss,
          congestionControl,
        },
      );

      return {
        ...next,

        status:
          next.status === 'completed'
            ? 'completed'
            : 'paused',
      };
    });
  }

  function closeConnection() {
    setSimulation((previous) => ({
      ...previous,
      phase: 'termination',
      terminationStep: 0,
      status: 'running',
    }));
  }

  function resetSimulation() {
    setSelectedPacketId(null);

    setSimulation(
      createSimulation(segmentCount),
    );
  }

  const statistics = [
    {
      label: 'Packets Transmitted',
      value: transmittedPackets,
      icon: Network,
      color: '#38bdf8',
    },
    {
      label: 'Bytes Delivered',
      value: formatBytes(deliveredBytes),
      icon: Database,
      color: 'var(--success)',
    },
    {
      label: 'Lost Packets',
      value: lostPackets,
      icon: ShieldAlert,
      color: 'var(--danger)',
    },
    {
      label: 'Retransmissions',
      value: retransmissions,
      icon: RotateCcw,
      color: 'var(--warning)',
    },
    {
      label: 'Bytes In Flight',
      value: formatBytes(bytesInFlight),
      icon: ArrowLeftRight,
      color: '#a78bfa',
    },
    {
      label: 'Effective Window',
      value: `${effectiveWindow} MSS`,
      icon: Layers,
      color: '#22d3ee',
    },
    {
      label: 'Observed Packet Loss',
      value: `${actualLossRate}%`,
      icon: Gauge,
      color: '#f472b6',
    },
    {
      label: 'Protocol Ticks',
      value: tick,
      icon: Clock,
      color: 'var(--primary-light)',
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
        @keyframes tcp-endpoint-pulse {
          0%, 100% {
            opacity: 0.2;
          }

          50% {
            opacity: 0.65;
          }
        }

        @keyframes tcp-link-flow {
          from {
            stroke-dashoffset: 28;
          }

          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes tcp-packet-enter {
          from {
            opacity: 0;
            transform: translateY(5px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes tcp-window-pulse {
          0%, 100% {
            filter: brightness(1);
          }

          50% {
            filter: brightness(1.3);
          }
        }

        .tcp-endpoint-active {
          animation:
            tcp-endpoint-pulse
            2s ease-in-out infinite;
        }

        .tcp-link-active {
          animation:
            tcp-link-flow
            1s linear infinite;
        }

        .tcp-packet-row {
          animation:
            tcp-packet-enter
            300ms ease-out both;
        }

        .tcp-window-active {
          animation:
            tcp-window-pulse
            1.6s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .tcp-endpoint-active,
          .tcp-link-active,
          .tcp-packet-row,
          .tcp-window-active {
            animation: none;
          }

          .tcp-moving-packet {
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
              bg-cyan-500/10 text-cyan-400
            "
          >
            <ArrowLeftRight size={23} />
          </div>

          <div>
            <h3 className="font-semibold text-foreground">
              TCP Communication Simulator
            </h3>

            <p className="mt-1 text-xs text-text-muted">
              Interactive transport-layer protocol analyzer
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

        {/* Configuration */}

        <section
          className="
            rounded-xl border border-border
            bg-background-secondary/40 p-5
          "
        >
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label
                htmlFor="tcp-segments"
                className="mb-3 block text-xs text-text-secondary"
              >
                DATA SEGMENTS: {segmentCount}
              </label>

              <input
                id="tcp-segments"
                type="range"
                min={4}
                max={32}
                value={segmentCount}
                disabled={!isIdle}
                onChange={(event) => {
                  const count =
                    Number(event.target.value);

                  setSegmentCount(count);

                  setSimulation(
                    createSimulation(count),
                  );
                }}
                className="w-full accent-cyan-500"
              />

              <p className="mt-2 text-xs text-text-muted">
                {formatBytes(segmentCount * MSS)}
                {' '}payload
              </p>
            </div>

            <div>
              <label
                htmlFor="tcp-receiver-window"
                className="mb-3 block text-xs text-text-secondary"
              >
                RECEIVE WINDOW: {receiverWindow}
              </label>

              <input
                id="tcp-receiver-window"
                type="range"
                min={1}
                max={16}
                value={receiverWindow}
                disabled={!isIdle}
                onChange={(event) =>
                  setReceiverWindow(
                    Number(event.target.value),
                  )
                }
                className="w-full accent-emerald-500"
              />

              <p className="mt-2 text-xs text-text-muted">
                {formatBytes(receiverWindow * MSS)}
                {' '}capacity
              </p>
            </div>

            <div>
              <label
                htmlFor="tcp-packet-loss"
                className="mb-3 block text-xs text-text-secondary"
              >
                DATA PACKET LOSS: {packetLoss}%
              </label>

              <input
                id="tcp-packet-loss"
                type="range"
                min={0}
                max={60}
                step={5}
                value={packetLoss}
                onChange={(event) =>
                  setPacketLoss(
                    Number(event.target.value),
                  )
                }
                className="w-full accent-red-500"
              />

              <p className="mt-2 text-xs text-text-muted">
                Applied to data transmissions
              </p>
            </div>

            <div>
              <label
                htmlFor="tcp-speed"
                className="mb-3 block text-xs text-text-secondary"
              >
                SIMULATION SPEED
              </label>

              <select
                id="tcp-speed"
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
          </div>

          <label
            className="
              mt-6 flex items-center gap-3
              border-t border-border pt-5
              text-xs text-text-secondary
            "
          >
            <input
              type="checkbox"
              checked={congestionControl}
              disabled={!isIdle}
              onChange={(event) =>
                setCongestionControl(
                  event.target.checked,
                )
              }
              className="accent-cyan-500"
            />

            Enable simplified TCP congestion control
          </label>
        </section>

        {/* Statistics */}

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

        {/* Connection state */}

        <section
          className="
            grid gap-4
            sm:grid-cols-2
          "
        >
          {[
            {
              title: 'TCP Client',
              address: '192.0.2.10:49152',
              state: clientState,
              icon: Monitor,
              color: COLORS.client,
            },
            {
              title: 'TCP Server',
              address: '192.0.2.20:8080',
              state: serverState,
              icon: Server,
              color: COLORS.server,
            },
          ].map((endpoint) => {
            const Icon = endpoint.icon;

            return (
              <div
                key={endpoint.title}
                className="
                  rounded-xl border border-border
                  bg-background-secondary/40 p-5
                "
              >
                <div className="flex items-center justify-between">
                  <Icon
                    size={25}
                    style={{
                      color: endpoint.color,
                    }}
                  />

                  <span
                    style={{
                      color: endpoint.color,
                      borderColor:
                        `${endpoint.color}40`,
                      backgroundColor:
                        `${endpoint.color}10`,
                    }}
                    className="
                      rounded-full border
                      px-3 py-1 font-mono
                      text-[10px]
                    "
                  >
                    {endpoint.state}
                  </span>
                </div>

                <h4 className="mt-4 font-semibold text-foreground">
                  {endpoint.title}
                </h4>

                <p className="mt-2 font-mono text-xs text-text-muted">
                  {endpoint.address}
                </p>
              </div>
            );
          })}
        </section>

        {/* Animated communication topology */}

        <section
          className="
            overflow-hidden rounded-xl
            border border-border
            bg-background-secondary/30
          "
        >
          <div
            className="
              flex items-center justify-between
              border-b border-border px-5 py-4
            "
          >
            <div className="flex items-center gap-2">
              <ArrowLeftRight
                size={17}
                className="text-cyan-400"
              />

              <h4 className="font-mono text-xs text-text-secondary">
                LIVE TCP COMMUNICATION
              </h4>
            </div>

            <span className="font-mono text-xs text-text-muted">
              TICK {tick}
            </span>
          </div>

          <div className="overflow-x-auto p-4">
            <svg
              viewBox="0 0 800 280"
              className="h-auto w-full min-w-[480px]"
              aria-label="Animated TCP client and server communication"
            >
              <defs>
                <pattern
                  id="tcp-network-grid"
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <circle
                    cx="1"
                    cy="1"
                    r="1"
                    fill="var(--border)"
                  />
                </pattern>

                <filter
                  id="tcp-packet-glow"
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
                width="800"
                height="280"
                rx="14"
                fill="url(#tcp-network-grid)"
              />

              {/* Endpoint rings */}

              {[
                {
                  x: 115,
                  color: COLORS.client,
                },
                {
                  x: 685,
                  color: COLORS.server,
                },
              ].map((endpoint) => (
                <circle
                  key={endpoint.x}
                  cx={endpoint.x}
                  cy="130"
                  r="52"
                  fill="none"
                  stroke={endpoint.color}
                  strokeWidth="1.5"
                  opacity="0.3"
                  className={
                    isRunning
                      ? 'tcp-endpoint-active'
                      : ''
                  }
                />
              ))}

              {/* Communication channels */}

              <path
                d="M165 115 H635"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2"
                strokeDasharray="7 7"
                opacity="0.6"
                className={
                  isRunning
                    ? 'tcp-link-active'
                    : ''
                }
              />

              <path
                d="M635 150 H165"
                fill="none"
                stroke="#34d399"
                strokeWidth="2"
                strokeDasharray="7 7"
                opacity="0.6"
                className={
                  isRunning
                    ? 'tcp-link-active'
                    : ''
                }
              />

              <text
                x="400"
                y="97"
                textAnchor="middle"
                fontSize="11"
                fill="#38bdf8"
              >
                CLIENT → SERVER
              </text>

              <text
                x="400"
                y="174"
                textAnchor="middle"
                fontSize="11"
                fill="#34d399"
              >
                SERVER → CLIENT
              </text>

              {/* Moving packets */}

              {isRunning &&
                latestPackets
                  .slice(-12)
                  .map((packet, index) => {
                    const outgoing =
                      packet.direction ===
                      'client-to-server';

                    const y = outgoing
                      ? 115
                      : 150;

                    return (
                      <circle
                        key={packet.id}
                        r="5"
                        fill={getPacketColor(packet)}
                        filter="url(#tcp-packet-glow)"
                        opacity="0"
                        className="tcp-moving-packet"
                      >
                        <animate
                          attributeName="opacity"
                          values="0;1;1;0"
                          keyTimes="0;0.1;0.9;1"
                          dur={`${0.65 / speed}s`}
                          begin={`${index * 0.015 / speed}s`}
                          fill="freeze"
                        />

                        <animateMotion
                          path={
                            outgoing
                              ? `M165 ${y} H635`
                              : `M635 ${y} H165`
                          }
                          dur={`${0.65 / speed}s`}
                          begin={`${index * 0.015 / speed}s`}
                          fill="freeze"
                        />
                      </circle>
                    );
                  })}

              {/* Client */}

              <circle
                cx="115"
                cy="130"
                r="42"
                fill="var(--surface)"
                stroke={COLORS.client}
                strokeWidth="1.5"
              />

              <g
                transform="translate(115 128)"
                stroke={COLORS.client}
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              >
                <rect
                  x="-18"
                  y="-15"
                  width="36"
                  height="25"
                  rx="4"
                />

                <path d="M0 10v9M-12 19H12" />
              </g>

              {/* Server */}

              <circle
                cx="685"
                cy="130"
                r="42"
                fill="var(--surface)"
                stroke={COLORS.server}
                strokeWidth="1.5"
              />

              <g
                transform="translate(685 130)"
                stroke={COLORS.server}
                strokeWidth="2"
                fill="none"
              >
                <rect
                  x="-17"
                  y="-19"
                  width="34"
                  height="16"
                  rx="3"
                />

                <rect
                  x="-17"
                  y="3"
                  width="34"
                  height="16"
                  rx="3"
                />

                <path d="M-10 -11h3M-10 11h3M0 -11h10M0 11h10" />
              </g>

              {/* Endpoint labels */}

              <text
                x="115"
                y="202"
                textAnchor="middle"
                fontSize="13"
                fontWeight="600"
                fill="var(--foreground)"
              >
                CLIENT
              </text>

              <text
                x="685"
                y="202"
                textAnchor="middle"
                fontSize="13"
                fontWeight="600"
                fill="var(--foreground)"
              >
                SERVER
              </text>

              <text
                x="115"
                y="223"
                textAnchor="middle"
                fontSize="10"
                fill={COLORS.client}
              >
                {clientState}
              </text>

              <text
                x="685"
                y="223"
                textAnchor="middle"
                fontSize="10"
                fill={COLORS.server}
              >
                {serverState}
              </text>

              <text
                x="400"
                y="245"
                textAnchor="middle"
                fontSize="11"
                fill="var(--text-muted)"
              >
                TCP · TRANSPORT LAYER
              </text>
            </svg>
          </div>
        </section>

        {/* Connection lifecycle */}

        <section
          className="
            rounded-xl border border-border
            bg-background-secondary/40 p-5
          "
        >
          <h4 className="mb-5 font-mono text-xs text-text-secondary">
            CONNECTION LIFECYCLE
          </h4>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              {
                label: 'Handshake',
                active: phase === 'handshake',
                done: phase !== 'handshake',
                color: COLORS.handshake,
              },
              {
                label: 'Data Transfer',
                active: phase === 'transfer',
                done: deliveredBytes === totalBytes,
                color: COLORS.data,
              },
              {
                label: 'Termination',
                active: phase === 'termination',
                done: phase === 'closed',
                color: COLORS.termination,
              },
              {
                label: 'Closed',
                active: phase === 'closed',
                done: phase === 'closed',
                color: COLORS.server,
              },
            ].map((item, index) => (
              <div
                key={item.label}
                style={{
                  borderColor:
                    item.active || item.done
                      ? `${item.color}65`
                      : 'var(--border)',

                  backgroundColor:
                    item.active
                      ? `${item.color}10`
                      : 'var(--surface)',
                }}
                className="rounded-lg border p-4"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono text-xs"
                    style={{
                      color: item.color,
                    }}
                  >
                    0{index + 1}
                  </span>

                  {item.done && (
                    <CheckCircle2
                      size={16}
                      className="text-success"
                    />
                  )}
                </div>

                <p className="mt-3 text-xs text-foreground">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Sliding window */}

        <section
          className="
            rounded-xl border border-border
            bg-background-secondary/40 p-5
          "
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Database
                size={18}
                className="text-cyan-400"
              />

              <h4 className="font-mono text-xs text-text-secondary">
                TCP SLIDING WINDOW
              </h4>
            </div>

            <span className="font-mono text-xs text-text-muted">
              MSS: {MSS} bytes
            </span>
          </div>

          <div
            className="
              grid grid-cols-4 gap-2
              sm:grid-cols-8 lg:grid-cols-16
            "
          >
            {Array.from(
              { length: segmentCount },
              (_, index) => {
                const sequence =
                  CLIENT_ISN + 1 + index * MSS;

                const acknowledged =
                  sequence + MSS <=
                  sendUnacknowledged;

                const activeSegment =
                  outstanding.find(
                    (segment) =>
                      segment.sequence === sequence,
                  );

                const buffered =
                  received.some(
                    (segment) =>
                      segment.sequence === sequence,
                  );

                const withinWindow =
                  sequence >= sendUnacknowledged &&
                  sequence <
                    sendUnacknowledged +
                    effectiveWindow * MSS;

                const color =
                  acknowledged
                    ? COLORS.acknowledgement
                    : buffered
                      ? COLORS.handshake
                      : activeSegment?.lost
                        ? COLORS.lost
                        : activeSegment
                          ? COLORS.data
                          : withinWindow
                            ? '#fbbf24'
                            : 'var(--text-muted)';

                return (
                  <div
                    key={sequence}
                    title={`Segment ${index + 1}, SEQ=${sequence}`}
                    style={{
                      color,

                      borderColor:
                        acknowledged ||
                        activeSegment ||
                        withinWindow
                          ? color
                          : 'var(--border)',

                      backgroundColor:
                        acknowledged ||
                        activeSegment ||
                        withinWindow
                          ? `color-mix(in srgb, ${color} 15%, var(--surface))`
                          : 'var(--surface)',
                    }}
                    className={`
                      flex aspect-square
                      min-w-0 flex-col
                      items-center justify-center
                      rounded-md border
                      font-mono text-[10px]
                      ${
                        activeSegment && isRunning
                          ? 'tcp-window-active'
                          : ''
                      }
                    `}
                  >
                    {String(index + 1).padStart(2, '0')}

                    <span className="mt-1 text-[8px]">
                      {acknowledged
                        ? 'ACK'
                        : buffered
                          ? 'BUF'
                          : activeSegment?.lost
                            ? 'LOSS'
                            : activeSegment
                              ? 'TX'
                              : withinWindow
                                ? 'RDY'
                                : '—'}
                    </span>
                  </div>
                );
              },
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-xs text-text-muted">
            {[
              {
                label: 'Acknowledged',
                color: COLORS.acknowledgement,
              },
              {
                label: 'In Flight',
                color: COLORS.data,
              },
              {
                label: 'Lost',
                color: COLORS.lost,
              },
              {
                label: 'Buffered',
                color: COLORS.handshake,
              },
              {
                label: 'Ready to Send',
                color: '#fbbf24',
              },
            ].map((item) => (
              <span
                key={item.label}
                className="flex items-center gap-2"
              >
                <span
                  style={{
                    backgroundColor: item.color,
                  }}
                  className="h-2 w-2 rounded-full"
                />

                {item.label}
              </span>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              {
                label: 'SND.UNA',
                value: sendUnacknowledged,
              },
              {
                label: 'SND.NXT',
                value: sendNext,
              },
              {
                label: 'RCV.NXT',
                value: receiveNext,
              },
              {
                label: 'Outstanding Segments',
                value: outstanding.length,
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

        {/* Congestion control */}

        <section
          className="
            rounded-xl border border-border
            bg-background-secondary/40 p-5
          "
        >
          <div className="mb-5 flex items-center gap-2">
            <Gauge
              size={18}
              className="text-violet-400"
            />

            <h4 className="font-mono text-xs text-text-secondary">
              CONGESTION & FLOW CONTROL
            </h4>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              {
                label: 'Congestion Window',
                value: congestionControl
                  ? `${congestionWindow.toFixed(2)} MSS`
                  : 'Disabled',
                color: '#a78bfa',
              },
              {
                label: 'Slow Start Threshold',
                value: `${slowStartThreshold} MSS`,
                color: '#fbbf24',
              },
              {
                label: 'Receiver Window',
                value: `${receiverWindow} MSS`,
                color: '#34d399',
              },
              {
                label: 'Effective Window',
                value: `${effectiveWindow} MSS`,
                color: '#38bdf8',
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
                  style={{
                    color: item.color,
                  }}
                  className="mt-3 font-mono text-lg"
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <div className="mb-2 flex justify-between text-xs">
                <span className="text-text-secondary">
                  Congestion Window
                </span>

                <span className="font-mono text-violet-400">
                  {congestionControl
                    ? congestionWindow.toFixed(2)
                    : 'OFF'}
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-border">
                <div
                  style={{
                    width: congestionControl
                      ? `${Math.min(congestionWindow / 32 * 100, 100)}%`
                      : '0%',
                  }}
                  className="
                    h-full rounded-full
                    bg-linear-to-r
                    from-violet-500 to-fuchsia-400
                    transition-all duration-500
                  "
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-xs">
                <span className="text-text-secondary">
                  Outstanding Window Usage
                </span>

                <span className="font-mono text-cyan-400">
                  {formatBytes(bytesInFlight)}
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-border">
                <div
                  style={{
                    width: `${
                      Math.min(
                        bytesInFlight /
                          (receiverWindow * MSS) * 100,
                        100,
                      )
                    }%`,
                  }}
                  className="
                    h-full rounded-full
                    bg-linear-to-r
                    from-cyan-500 to-emerald-400
                    transition-all duration-500
                  "
                />
              </div>
            </div>
          </div>

          <p className="mt-5 text-xs leading-6 text-text-muted">
            {congestionControl
              ? congestionWindow < slowStartThreshold
                ? 'Slow start: the congestion window grows as data is acknowledged.'
                : 'Congestion avoidance: the congestion window grows more gradually.'
              : 'Congestion control is disabled. Transmission is limited by the configured receive window.'}
          </p>
        </section>

        {/* Packet timeline */}

        <section
          className="
            overflow-hidden rounded-xl
            border border-border bg-background
          "
        >
          <div
            className="
              flex items-center gap-2
              border-b border-border px-5 py-4
            "
          >
            <ArrowLeftRight
              size={17}
              className="text-cyan-400"
            />

            <h4 className="font-mono text-xs text-text-secondary">
              PACKET TIMELINE
            </h4>
          </div>

          <div className="space-y-3 p-5">
            <div className="flex justify-between font-mono text-xs">
              <span className="text-cyan-400">
                CLIENT
              </span>

              <span className="text-emerald-400">
                SERVER
              </span>
            </div>

            {recentPackets.length === 0 && (
              <p className="py-8 text-center text-xs text-text-muted">
                Establish a connection to inspect TCP traffic.
              </p>
            )}

            {recentPackets.map((packet) => {
              const outgoing =
                packet.direction ===
                'client-to-server';

              const color =
                getPacketColor(packet);

              return (
                <button
                  key={packet.id}
                  type="button"
                  onClick={() =>
                    setSelectedPacketId(packet.id)
                  }
                  aria-pressed={
                    selectedPacket?.id === packet.id
                  }
                  style={{
                    borderColor:
                      selectedPacket?.id === packet.id
                        ? color
                        : 'var(--border)',
                  }}
                  className="
                    tcp-packet-row w-full
                    rounded-lg border
                    bg-surface p-3 text-left
                  "
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span
                      style={{ color }}
                      className="font-mono text-xs"
                    >
                      {packet.flags.join(' + ')}

                      {packet.length > 0
                        ? ` · ${packet.length} B`
                        : ''}
                    </span>

                    <span className="font-mono text-[10px] text-text-muted">
                      #{packet.id}
                      {' · '}
                      T{packet.tick}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {!outgoing && (
                      <ArrowLeftRight
                        size={15}
                        style={{ color }}
                      />
                    )}

                    <div
                      className="h-px flex-1"
                      style={{
                        backgroundColor: color,
                        opacity: 0.65,
                      }}
                    />

                    {outgoing
                      ? (
                        <ArrowRight
                          size={17}
                          style={{ color }}
                        />
                      )
                      : (
                        <span
                          style={{ color }}
                          className="font-mono text-xs"
                        >
                          ACK ←
                        </span>
                      )}
                  </div>

                  <div className="mt-3 flex flex-wrap justify-between gap-2 font-mono text-[10px] text-text-muted">
                    <span>SEQ: {packet.sequence}</span>

                    <span>
                      ACK: {packet.acknowledgement}
                    </span>

                    <span style={{ color }}>
                      {packet.status.toUpperCase()}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Packet inspection */}

        <section
          className="
            rounded-xl border border-border
            bg-background-secondary/40 p-5
          "
        >
          <div className="mb-5 flex items-center gap-2">
            <Network
              size={18}
              className="text-cyan-400"
            />

            <h4 className="font-mono text-xs text-text-secondary">
              TCP PACKET INSPECTOR
            </h4>
          </div>

          {selectedPacket ? (
            <>
              <div className="mb-5 flex flex-wrap items-center gap-2">
                {[
                  'SYN',
                  'ACK',
                  'FIN',
                  'PSH',
                  'RST',
                  'URG',
                ].map((flag) => {
                  const enabled =
                    selectedPacket.flags.includes(
                      flag,
                    );

                  return (
                    <span
                      key={flag}
                      className={`
                        rounded-lg border
                        px-3 py-2
                        font-mono text-xs
                        ${
                          enabled
                            ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-400'
                            : 'border-border text-text-muted'
                        }
                      `}
                    >
                      {flag}
                    </span>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[
                  {
                    label: 'Packet ID',
                    value: selectedPacket.id,
                  },
                  {
                    label: 'Sequence Number',
                    value: selectedPacket.sequence,
                  },
                  {
                    label: 'Acknowledgement',
                    value: selectedPacket.acknowledgement,
                  },
                  {
                    label: 'Payload Length',
                    value: `${selectedPacket.length} B`,
                  },
                  {
                    label: 'Advertised Window',
                    value: `${selectedPacket.window} B`,
                  },
                  {
                    label: 'Source Port',
                    value:
                      selectedPacket.direction ===
                      'client-to-server'
                        ? 49152
                        : 8080,
                  },
                  {
                    label: 'Destination Port',
                    value:
                      selectedPacket.direction ===
                      'client-to-server'
                        ? 8080
                        : 49152,
                  },
                  {
                    label: 'Retransmission',
                    value: selectedPacket.retransmission
                      ? 'YES'
                      : 'NO',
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

                    <p className="mt-2 font-mono text-sm text-foreground">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <p
                className="
                  mt-5 rounded-lg
                  border border-border
                  bg-background p-4
                  text-xs leading-6
                  text-text-secondary
                "
              >
                {selectedPacket.description}
              </p>
            </>
          ) : (
            <p className="text-xs text-text-muted">
              Select a packet from the timeline to inspect its TCP header fields.
            </p>
          )}
        </section>

        {/* Packet capture table */}

        <section
          className="
            overflow-hidden rounded-xl
            border border-border
          "
        >
          <div className="flex items-center gap-2 border-b border-border px-5 py-4">
            <Database
              size={17}
              className="text-cyan-400"
            />

            <h4 className="font-mono text-xs text-text-secondary">
              PACKET CAPTURE
            </h4>
          </div>

          <div className="max-h-96 overflow-auto">
            <table
              className="
                w-full min-w-[720px]
                text-left font-mono text-xs
              "
            >
              <thead className="sticky top-0 bg-background-secondary">
                <tr className="text-text-muted">
                  <th className="px-3 py-3">No.</th>
                  <th className="px-3 py-3">Tick</th>
                  <th className="px-3 py-3">Direction</th>
                  <th className="px-3 py-3">Flags</th>
                  <th className="px-3 py-3">SEQ</th>
                  <th className="px-3 py-3">ACK</th>
                  <th className="px-3 py-3">LEN</th>
                  <th className="px-3 py-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {[...packets]
                  .reverse()
                  .map((packet) => (
                    <tr
                      key={packet.id}
                      className="
                        border-t border-border
                        text-text-secondary
                      "
                    >
                      <td className="px-3 py-3">
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedPacketId(packet.id)
                          }
                          className="text-cyan-400 hover:underline"
                        >
                          {packet.id}
                        </button>
                      </td>

                      <td className="px-3 py-3">
                        {packet.tick}
                      </td>

                      <td className="px-3 py-3">
                        <span className="flex items-center gap-2">
                          {packet.direction ===
                          'client-to-server'
                            ? <ArrowUp size={13} />
                            : <ArrowDown size={13} />}

                          {packet.direction ===
                          'client-to-server'
                            ? 'C → S'
                            : 'S → C'}
                        </span>
                      </td>

                      <td
                        style={{
                          color: getPacketColor(packet),
                        }}
                        className="px-3 py-3"
                      >
                        {packet.flags.join(',')}
                      </td>

                      <td className="px-3 py-3">
                        {packet.sequence}
                      </td>

                      <td className="px-3 py-3">
                        {packet.acknowledgement}
                      </td>

                      <td className="px-3 py-3">
                        {packet.length}
                      </td>

                      <td
                        style={{
                          color: getPacketColor(packet),
                        }}
                        className="px-3 py-3"
                      >
                        {packet.retransmission
                          ? 'RETX / '
                          : ''}

                        {packet.status.toUpperCase()}
                      </td>
                    </tr>
                  ))}

                {packets.length === 0 && (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-4 py-8 text-center text-text-muted"
                    >
                      No packets captured.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Transfer progress */}

        <section
          className="
            rounded-xl border border-border
            bg-background-secondary/40 p-5
          "
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap
                size={18}
                className="text-cyan-400"
              />

              <h4 className="font-mono text-xs text-text-secondary">
                DATA TRANSFER PROGRESS
              </h4>
            </div>

            <span className="font-mono text-lg text-success">
              {progress}%
            </span>
          </div>

          <div
            role="progressbar"
            aria-label="TCP data transfer"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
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
                bg-linear-to-r
                from-cyan-500 to-emerald-400
                transition-all duration-500
              "
            />
          </div>

          <div className="mt-4 flex justify-between text-xs text-text-muted">
            <span>{formatBytes(deliveredBytes)} delivered</span>

            <span>{formatBytes(totalBytes)} total</span>
          </div>

          {phase === 'ready-to-close' && (
            <div
              className="
                mt-5 flex items-center gap-3
                rounded-lg border border-success/20
                bg-success/5 p-4
                text-xs text-success
              "
            >
              <CheckCircle2
                size={20}
                className="shrink-0"
              />

              All data has been acknowledged.
              You can now close the TCP connection.
            </div>
          )}

          {isCompleted && (
            <div
              className="
                mt-5 flex items-center gap-3
                rounded-lg border border-success/20
                bg-success/5 p-4
                text-xs text-success
              "
            >
              <CheckCircle2 size={20} />

              TCP connection terminated successfully.
            </div>
          )}
        </section>

        {/* Protocol terminal */}

        <section
          className="
            overflow-hidden rounded-xl
            border border-border bg-background
          "
        >
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <Terminal
              size={15}
              className="text-cyan-400"
            />

            <span className="font-mono text-xs text-text-secondary">
              TCP protocol execution trace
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
                {'>'} TCP server listening on port 8080...
              </p>
            )}

            {logs.slice(-18).map((log) => (
              <div
                key={log.id}
                className="tcp-packet-row flex items-start gap-3"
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
            disabled={!isIdle}
            onClick={startConnection}
            className="btn-primary"
          >
            <Wifi size={16} />

            Connect
          </button>

          <button
            type="button"
            disabled={
              isIdle ||
              isCompleted ||
              phase === 'ready-to-close'
            }
            onClick={togglePause}
            className="btn-secondary"
          >
            {isPaused
              ? <Play size={15} />
              : <Pause size={15} />}

            {isPaused ? 'Resume' : 'Pause'}
          </button>

          <button
            type="button"
            disabled={
              isRunning ||
              isCompleted ||
              phase === 'ready-to-close'
            }
            onClick={stepSimulation}
            className="btn-secondary"
          >
            <SkipForward size={15} />

            Step
          </button>

          <button
            type="button"
            disabled={phase !== 'ready-to-close'}
            onClick={closeConnection}
            className="btn-secondary"
          >
            <Unplug size={15} />

            Close Connection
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
            rounded-lg border border-primary/10
            bg-primary/5 p-4
            text-xs leading-6
            text-text-secondary
          "
        >
          Try increasing packet loss to 40%.
          Observe duplicate acknowledgements,
          retransmission timeouts and changes
          to the congestion window.
        </div>

        <p className="text-xs leading-6 text-text-muted">
          Educational TCP simulation running entirely
          in the browser. The implementation models
          connection establishment, cumulative
          acknowledgements, sliding-window transmission,
          timeout-based retransmission, simplified
          congestion control and connection termination.
          Packet loss applies only to data segments.
          Control packets are delivered reliably, timers
          are illustrative, and no actual TCP sockets
          or network connections are created.
        </p>
      </div>
    </article>
  );
}

function Layers({
  size = 18,
  style,
}: {
  size?: number;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
      aria-hidden="true"
    >
      <path d="m12 2 10 5-10 5L2 7l10-5Z" />
      <path d="m2 12 10 5 10-5" />
      <path d="m2 17 10 5 10-5" />
    </svg>
  );
}
