"use client";

import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { metrics } from "../../content/site";

function CountUp({ value, decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  // Render the real value on the server so crawlers and no-JS visitors see it.
  const [display, setDisplay] = useState(value);
  const armed = useRef(false);

  useEffect(() => {
    if (reduce) return;
    if (!inView && !armed.current) {
      armed.current = true;
      setDisplay(0);
      return;
    }
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return <span ref={ref}>{display.toFixed(decimals)}</span>;
}

export default function MetricsGrid() {
  return (
    <div className="grid overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4" style={{ gap: 1 }}>
      {metrics.map((m, i) => (
        <motion.article
          key={m.label}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: i * 0.08 }}
          className="group relative bg-[var(--ink-900)] p-6 md:p-8"
        >
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[var(--cyan)] to-transparent transition-transform duration-500 group-hover:scale-x-100" />
          <p className="mb-3 font-[family-name:var(--font-display)] text-5xl font-semibold tracking-[-0.04em] text-[var(--heading)] tabular-nums md:text-6xl">
            {m.prefix}
            <CountUp value={m.value} decimals={m.decimals} />
            <span className="text-[var(--cyan)]">{m.suffix}</span>
          </p>
          <p className="mb-2 text-sm font-medium text-[var(--text)]">{m.label}</p>
          <p className="text-sm leading-6 text-[var(--text-dim)]">{m.note}</p>
        </motion.article>
      ))}
    </div>
  );
}
