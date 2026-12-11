"use client";

import { motion, useReducedMotion } from "framer-motion";

// ISA-95 levels connected through a Unified Namespace bus - the data model
// Vignesh describes standardising on. Purely illustrative, no data shown.
const layers = [
  { level: "L4", name: "Business planning", detail: "ERP · Executive KPIs" },
  { level: "L3", name: "Manufacturing ops", detail: "MES · Quality · SPC" },
  { level: "L2", name: "Supervisory", detail: "SCADA · HMI" },
  { level: "L1", name: "Control", detail: "PLC · Robotics" },
  { level: "L0", name: "Field", detail: "Sensors · Machines" },
];

export default function FactoryStack() {
  const reduce = useReducedMotion();

  return (
    <div
      role="img"
      aria-label="ISA-95 levels from field sensors up to business planning, all connected through a Unified Namespace data bus feeding industrial AI"
      className="relative"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-[var(--text-dim)]">ISA-95 × Unified Namespace</p>
        <p className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-[var(--cyan)]">
          <span className="live-dot" aria-hidden="true" /> Data in motion
        </p>
      </div>

      <div className="relative grid grid-cols-[1fr_auto] gap-x-4">
        <div className="space-y-2.5">
          {layers.map((layer, i) => (
            <motion.div
              key={layer.level}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + (layers.length - i) * 0.08 }}
              className="relative flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--glass)] px-3.5 py-3"
            >
              <span className="font-mono text-[0.7rem] font-medium text-[var(--cyan)]">{layer.level}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-[var(--text)]">{layer.name}</p>
                <p className="truncate font-mono text-[0.68rem] text-[var(--text-dim)]">{layer.detail}</p>
              </div>
              {!reduce && (
                <motion.span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--cyan)]"
                  animate={{ opacity: [0.25, 1, 0.25] }}
                  transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.35 }}
                />
              )}
              {/* connector to bus */}
              <span aria-hidden="true" className="absolute -right-4 top-1/2 h-px w-4 bg-[var(--line-strong)]" />
            </motion.div>
          ))}
        </div>

        {/* Unified Namespace bus */}
        <div aria-hidden="true" className="relative w-10">
          <div className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[var(--cyan)]/60 via-[var(--blue)]/40 to-[var(--cyan)]/10" />
          {!reduce &&
            [0, 1, 2].map((p) => (
              <motion.span
                key={p}
                className="absolute left-1/2 h-6 w-[4px] -translate-x-1/2 rounded-full bg-[var(--cyan)] shadow-[0_0_14px_var(--cyan)]"
                initial={{ top: "100%", opacity: 0 }}
                animate={{ top: ["100%", "0%"], opacity: [0, 1, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: p * 0.93 }}
              />
            ))}
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-180 font-mono text-[0.6rem] uppercase tracking-[0.25em] text-[var(--text-dim)] [writing-mode:vertical-rl]">
            UNS bus
          </span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.9 }}
        className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[rgba(246,181,61,0.35)] bg-[var(--amber-soft)] px-3.5 py-3"
      >
        <div>
          <p className="text-sm font-medium text-[var(--text)]">Industrial AI → EBIT</p>
          <p className="font-mono text-[0.68rem] text-[var(--text-dim)]">Condition monitoring · SPC · Predictive maintenance</p>
        </div>
        <span className="font-mono text-[0.7rem] font-medium text-[var(--amber)]">AI</span>
      </motion.div>
    </div>
  );
}
