"use client";

/** System-architecture schematic for the Mimi robot: a Raspberry Pi compute
 *  core wired to six subsystem nodes. Signal pulses travel the buses. The
 *  diagram encodes the real integration described in the CV. */
const NODES = [
  { id: "NAV", label: "Nav2 · SLAM", x: 90, y: 60 },
  { id: "VIS", label: "YOLO Vision", x: 90, y: 165 },
  { id: "VOX", label: "Voice · LLM", x: 90, y: 270 },
  { id: "SAFE", label: "IoT Safety", x: 510, y: 60 },
  { id: "MOV", label: "Drive · L298N", x: 510, y: 165 },
  { id: "MEM", label: "Memory Log", x: 510, y: 270 },
];

const CORE = { x: 300, y: 165 };

export default function Schematic() {
  return (
    <svg
      viewBox="0 0 600 330"
      className="w-full h-auto"
      role="img"
      aria-label="System architecture of the Mimi robot: a Raspberry Pi 4 core connected to navigation, vision, voice, IoT safety, drive and memory subsystems."
    >
      <defs>
        <linearGradient id="core-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#131b24" />
          <stop offset="1" stopColor="#0b1118" />
        </linearGradient>
        <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      {/* buses */}
      {NODES.map((n) => {
        const midX = (n.x + CORE.x) / 2;
        const d = `M ${n.x < CORE.x ? n.x + 70 : n.x} ${n.y + 19} H ${midX} V ${CORE.y} H ${n.x < CORE.x ? CORE.x - 56 : CORE.x + 56}`;
        return (
          <g key={`b-${n.id}`}>
            <path d={d} fill="none" stroke="#243240" strokeWidth="1.5" />
            <path
              d={d}
              fill="none"
              stroke="#ffb23e"
              strokeWidth="1.5"
              strokeDasharray="4 60"
              opacity="0.9"
              className="bus-flow"
            />
          </g>
        );
      })}

      {/* core */}
      <g>
        <rect x={CORE.x - 56} y={CORE.y - 34} width="112" height="68" rx="3" fill="url(#core-g)" stroke="#ffb23e" strokeWidth="1.5" />
        <rect x={CORE.x - 56} y={CORE.y - 34} width="112" height="68" rx="3" fill="none" stroke="#ffb23e" strokeWidth="1.5" filter="url(#soft)" opacity="0.35" />
        {/* pins */}
        {Array.from({ length: 9 }).map((_, i) => (
          <rect key={i} x={CORE.x - 44 + i * 11} y={CORE.y - 41} width="2" height="6" fill="#586572" />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <rect key={`b${i}`} x={CORE.x - 44 + i * 11} y={CORE.y + 35} width="2" height="6" fill="#586572" />
        ))}
        <text x={CORE.x} y={CORE.y - 6} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fill="#ffb23e" letterSpacing="1">
          RPi&nbsp;4
        </text>
        <text x={CORE.x} y={CORE.y + 11} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8.5" fill="#8493a6" letterSpacing="1">
          ROS2 CORE
        </text>
        <text x={CORE.x} y={CORE.y + 24} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="7" fill="#586572" letterSpacing="1">
          ARM64 · LINUX
        </text>
      </g>

      {/* nodes */}
      {NODES.map((n) => (
        <g key={n.id}>
          <rect x={n.x} y={n.y} width="70" height="38" rx="2.5" fill="#0e141b" stroke="#243240" strokeWidth="1.2" />
          <rect x={n.x} y={n.y} width="4" height="38" rx="1" fill="#4dd6e8" opacity="0.8" />
          <text x={n.x + 12} y={n.y + 16} fontFamily="var(--font-mono)" fontSize="9" fill="#ffb23e" letterSpacing="0.5">
            {n.id}
          </text>
          <text x={n.x + 12} y={n.y + 28} fontFamily="var(--font-mono)" fontSize="7.5" fill="#8493a6">
            {n.label}
          </text>
        </g>
      ))}

      <style>{`
        .bus-flow { animation: busmove 2.6s linear infinite; }
        @keyframes busmove { to { stroke-dashoffset: -64; } }
        @media (prefers-reduced-motion: reduce) {
          .bus-flow { animation: none; opacity: 0.5; }
        }
      `}</style>
    </svg>
  );
}
