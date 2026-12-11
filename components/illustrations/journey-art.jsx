// Hand-drawn, theme-aware SVG scenes for each chapter of the career journey.
// Generic industrial imagery only - no company logos or real workplaces.

const L = "var(--line-strong)"; // structure lines
const C = "var(--cyan)"; // data / signal
const A = "var(--amber)"; // highlight
const S = "var(--ink-800)"; // solid surfaces
const S2 = "var(--ink-700)";

function Frame({ children, label }) {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label={label} className="h-full w-full" preserveAspectRatio="xMidYMid meet">
      <defs>
        <pattern id="j-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="var(--grid-line)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="320" height="200" fill="url(#j-grid)" />
      {children}
    </svg>
  );
}

// 1. Instrumentation: analogue gauge + oscilloscope trace
export function InstrumentationArt() {
  return (
    <Frame label="Illustration of an analogue pressure gauge beside an oscilloscope showing a waveform">
      <circle cx="96" cy="104" r="52" fill={S} stroke={L} strokeWidth="2" />
      <circle cx="96" cy="104" r="42" fill="none" stroke={L} strokeDasharray="2 6" />
      <path d="M62 128 A42 42 0 1 1 130 128" fill="none" stroke={C} strokeWidth="3" strokeLinecap="round" strokeDasharray="150 300" />
      <path d="M118 120 A42 42 0 0 0 130 128" fill="none" stroke={A} strokeWidth="3" strokeLinecap="round" />
      <line x1="96" y1="104" x2="122" y2="80" stroke="var(--heading)" strokeWidth="2.5" strokeLinecap="round" className="j-needle" />
      <circle cx="96" cy="104" r="5" fill="var(--heading)" />
      <rect x="166" y="58" width="122" height="92" rx="10" fill={S} stroke={L} strokeWidth="2" />
      <rect x="176" y="68" width="102" height="60" rx="4" fill={S2} />
      <path d="M176 98 H190 L196 80 L204 116 L212 84 L220 108 L228 92 L236 102 L244 96 L278 98" fill="none" stroke={C} strokeWidth="2" className="j-trace" />
      <circle cx="186" cy="139" r="4" fill={L} />
      <circle cx="200" cy="139" r="4" fill={L} />
      <rect x="232" y="135" width="46" height="8" rx="4" fill={L} />
    </Frame>
  );
}

// 2. MSc Automation & Control: closed-loop block diagram
export function ControlLoopArt() {
  const box = (x, label, accent) => (
    <g>
      <rect x={x} y="74" width="66" height="40" rx="8" fill={S} stroke={accent || L} strokeWidth="2" />
      <text x={x + 33} y="99" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-soft)">
        {label}
      </text>
    </g>
  );
  return (
    <Frame label="Illustration of a closed-loop control diagram with controller, plant and feedback">
      <circle cx="40" cy="94" r="12" fill={S} stroke={L} strokeWidth="2" />
      <text x="40" y="98" textAnchor="middle" fontSize="12" fill="var(--text-soft)">Σ</text>
      <line x1="8" y1="94" x2="28" y2="94" stroke={C} strokeWidth="2" />
      <line x1="52" y1="94" x2="78" y2="94" stroke={C} strokeWidth="2" className="j-flow" />
      {box(78, "PID", C)}
      <line x1="144" y1="94" x2="172" y2="94" stroke={C} strokeWidth="2" className="j-flow" />
      {box(172, "PLANT")}
      <line x1="238" y1="94" x2="306" y2="94" stroke={C} strokeWidth="2" className="j-flow" />
      <path d="M272 94 V150 H40 V106" fill="none" stroke={A} strokeWidth="2" strokeDasharray="5 5" className="j-flow" />
      <rect x="238" y="140" width="46" height="20" rx="5" fill={S} stroke={A} strokeWidth="1.5" />
      <text x="261" y="154" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill={A}>SENSOR</text>
      <path d="M190 50 q12 -18 24 0 t24 0 t24 0" fill="none" stroke={L} strokeWidth="2" />
      <text x="40" y="54" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-dim)">r(t)</text>
      <text x="282" y="86" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-dim)">y(t)</text>
    </Frame>
  );
}

// 3. Controls & MES: control cabinet with PLC rack
export function CabinetArt() {
  const modules = [0, 1, 2, 3, 4, 5];
  return (
    <Frame label="Illustration of an open industrial control cabinet with a PLC rack, terminals and wiring">
      <rect x="70" y="18" width="180" height="168" rx="8" fill={S} stroke={L} strokeWidth="2" />
      <rect x="82" y="30" width="156" height="144" rx="4" fill={S2} />
      <rect x="92" y="44" width="136" height="6" rx="2" fill={L} />
      {modules.map((m) => (
        <g key={m}>
          <rect x={94 + m * 22} y="52" width="18" height="44" rx="3" fill={S} stroke={m === 0 ? C : L} strokeWidth="1.5" />
          <circle cx={103 + m * 22} cy="62" r="2.2" fill={m % 2 ? A : C} className={m % 2 ? "j-blink-b" : "j-blink"} />
          <rect x={98 + m * 22} y="70" width="10" height="2" fill={L} />
          <rect x={98 + m * 22} y="76" width="10" height="2" fill={L} />
        </g>
      ))}
      <rect x="92" y="110" width="136" height="6" rx="2" fill={L} />
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={94 + i * 11} y="118" width="8" height="14" rx="1.5" fill={S} stroke={L} />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${103 + i * 22} 96 C${103 + i * 22} 104 ${98 + i * 24} 108 ${98 + i * 24} 118`} fill="none" stroke={i === 2 ? A : C} strokeWidth="1.5" opacity="0.8" />
      ))}
      <rect x="92" y="144" width="60" height="22" rx="3" fill={S} stroke={L} />
      <rect x="160" y="144" width="68" height="22" rx="3" fill={S} stroke={C} />
      <path d="M168 158 l8 -6 l8 4 l8 -8 l8 5 l12 -3" fill="none" stroke={C} strokeWidth="1.5" />
    </Frame>
  );
}

// 4. Robotics & automation: robot arm over a conveyor
export function RoboticsArt() {
  return (
    <Frame label="Illustration of a robotic arm picking parcels from a moving conveyor">
      <rect x="20" y="146" width="280" height="12" rx="6" fill={S} stroke={L} strokeWidth="2" />
      {[40, 80, 120, 160, 200, 240, 280].map((x) => (
        <circle key={x} cx={x} cy="152" r="3" fill={L} />
      ))}
      <g className="j-conveyor">
        {[0, 80, 160, 240].map((x) => (
          <g key={x}>
            <rect x={x + 20} y="122" width="34" height="24" rx="3" fill={S2} stroke={L} />
            <line x1={x + 37} y1="122" x2={x + 37} y2="146" stroke={L} />
          </g>
        ))}
      </g>
      <rect x="214" y="168" width="60" height="12" rx="4" fill={S} stroke={L} />
      <rect x="234" y="120" width="20" height="48" rx="4" fill={S} stroke={L} strokeWidth="2" />
      <g className="j-arm">
        <circle cx="244" cy="118" r="9" fill={S} stroke={C} strokeWidth="2" />
        <path d="M244 118 L196 66" stroke="var(--text-soft)" strokeWidth="10" strokeLinecap="round" />
        <circle cx="196" cy="66" r="7" fill={S} stroke={C} strokeWidth="2" />
        <path d="M196 66 L150 92" stroke="var(--text-soft)" strokeWidth="8" strokeLinecap="round" />
        <path d="M144 92 h12 M146 92 v12 M154 92 v12" stroke={A} strokeWidth="3" strokeLinecap="round" />
      </g>
      <circle cx="40" cy="40" r="4" fill={C} className="j-blink" />
      <text x="50" y="44" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-dim)">AUTO</text>
    </Frame>
  );
}

// 5. Scaling across Europe: plants connected to a Unified Namespace hub
export function NetworkArt() {
  const plants = [
    [44, 52], [96, 34], [150, 46], [210, 30], [268, 54],
    [36, 120], [88, 156], [238, 150], [284, 118], [180, 168],
  ];
  return (
    <Frame label="Illustration of many factory sites linked to one central data hub">
      {plants.map(([x, y], i) => (
        <line key={`l${i}`} x1="160" y1="100" x2={x} y2={y} stroke={C} strokeWidth="1.5" strokeDasharray="3 5" className="j-flow" opacity="0.8" />
      ))}
      {plants.map(([x, y], i) => (
        <g key={i} transform={`translate(${x - 12} ${y - 10})`}>
          <path d="M0 20 V8 L6 4 V8 L12 4 V8 L18 4 V0 H24 V20 Z" fill={S} stroke={i % 3 === 0 ? A : L} strokeWidth="1.5" />
        </g>
      ))}
      <circle cx="160" cy="100" r="26" fill={S} stroke={C} strokeWidth="2" />
      <circle cx="160" cy="100" r="34" fill="none" stroke={C} strokeOpacity="0.35" className="j-pulse" />
      <text x="160" y="104" textAnchor="middle" fontSize="11" fontWeight="600" fontFamily="var(--font-mono)" fill={C}>UNS</text>
    </Frame>
  );
}

// 6. Smart factory today: OEE dashboard, vibration trace and energy leaf
export function SmartFactoryArt() {
  return (
    <Frame label="Illustration of a smart factory dashboard with an OEE gauge, availability performance quality bars, a vibration trace and an energy leaf icon">
      <rect x="16" y="18" width="288" height="164" rx="10" fill={S} stroke={L} strokeWidth="2" />
      <circle cx="74" cy="82" r="34" fill="none" stroke={S2} strokeWidth="9" />
      <circle cx="74" cy="82" r="34" fill="none" stroke={C} strokeWidth="9" strokeLinecap="round" strokeDasharray="160 214" transform="rotate(-90 74 82)" />
      <text x="74" y="80" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--heading)">OEE</text>
      <text x="74" y="94" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-dim)">live</text>
      {[["A", 88], ["P", 70], ["Q", 96]].map(([k, w], i) => (
        <g key={k}>
          <text x="128" y={58 + i * 20} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-dim)">{k}</text>
          <rect x="142" y={50 + i * 20} width="80" height="8" rx="4" fill={S2} />
          <rect x="142" y={50 + i * 20} width={(80 * w) / 100} height="8" rx="4" fill={i === 1 ? A : C} />
        </g>
      ))}
      <g transform="translate(244 44)">
        <path d="M26 4 C6 8 2 30 14 42 C30 40 40 22 26 4 Z" fill="none" stroke={A} strokeWidth="2" />
        <path d="M14 42 L26 14" stroke={A} strokeWidth="1.5" />
      </g>
      <text x="246" y="104" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-dim)">kWh·CO₂</text>
      <rect x="32" y="128" width="256" height="40" rx="6" fill={S2} />
      <path
        d="M36 148 l6 -6 l4 10 l5 -14 l5 16 l4 -8 l6 4 l5 -12 l4 14 l6 -6 l5 3 l4 -9 l6 12 l5 -7 l4 4 l6 -10 l5 13 l4 -6 l6 3 l5 -8 l4 9 l6 -4 l5 2 l4 -12 l6 16 l5 -9 l4 5 l6 -3 l5 2 l4 -6 l6 8 l5 -4 l4 2 l6 -1 l5 2 l4 -3 l6 2"
        fill="none"
        stroke={C}
        strokeWidth="1.5"
        className="j-trace"
      />
      <rect x="212" y="132" width="70" height="14" rx="7" fill="var(--amber-soft)" stroke={A} strokeWidth="1" />
      <text x="247" y="142" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill={A}>VIBRATION</text>
    </Frame>
  );
}
