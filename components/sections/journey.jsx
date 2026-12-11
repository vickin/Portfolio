"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { journey } from "../../content/site";
import {
  CabinetArt,
  ControlLoopArt,
  InstrumentationArt,
  NetworkArt,
  RoboticsArt,
  SmartFactoryArt,
} from "../illustrations/journey-art";

const art = {
  instrumentation: InstrumentationArt,
  control: ControlLoopArt,
  cabinet: CabinetArt,
  robotics: RoboticsArt,
  network: NetworkArt,
  smart: SmartFactoryArt,
};

// Scroll-driven story: the visual stays pinned and evolves as each chapter
// scrolls through the middle of the screen.
export default function Journey() {
  const container = useRef(null);
  const steps = useRef([]);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: container, offset: ["start center", "end center"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    steps.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const current = journey[active];

  return (
    <div ref={container} className="relative grid gap-x-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      {/* Pinned stage (top on mobile, right on desktop) */}
      <div className="sticky top-16 z-10 -mx-[clamp(1.25rem,4vw,2.5rem)] bg-[var(--paper)] px-[clamp(1.25rem,4vw,2.5rem)] pb-4 pt-4 lg:order-2 lg:top-24 lg:mx-0 lg:flex lg:h-[calc(100vh-8rem)] lg:flex-col lg:justify-center lg:bg-transparent lg:px-0 lg:pb-0">
        <div className="relative overflow-hidden rounded-[20px] border border-[var(--paper-line)] bg-[var(--ink-900)] shadow-[0_40px_100px_-50px_rgba(56,214,245,0.45)]">
          <div className="relative aspect-[16/9] lg:aspect-[16/10]">
            {journey.map((c, i) => {
              const Art = art[c.art];
              const on = i === active;
              return (
                <motion.div
                  key={c.art}
                  aria-hidden={!on}
                  className="absolute inset-0"
                  initial={false}
                  animate={
                    reduce
                      ? { opacity: on ? 1 : 0 }
                      : { opacity: on ? 1 : 0, scale: on ? 1 : i < active ? 1.06 : 0.94, filter: on ? "blur(0px)" : "blur(6px)" }
                  }
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Art />
                </motion.div>
              );
            })}
          </div>
          <div className="flex items-center justify-between border-t border-[var(--line)] px-4 py-3">
            <p className="font-mono text-[0.7rem] text-[var(--text-soft)]">
              <span className="text-[var(--cyan)]">{String(active + 1).padStart(2, "0")}</span> / {String(journey.length).padStart(2, "0")} · {current.place}
            </p>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-[var(--text-dim)]">{current.when}</p>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--line)]">
            <motion.div className="h-full origin-left bg-[var(--cyan)]" style={{ scaleX: progress }} />
          </div>
        </div>
      </div>

      {/* Chapters */}
      <ol className="relative lg:order-1">
        {journey.map((c, i) => (
          <li
            key={c.title}
            ref={(el) => (steps.current[i] = el)}
            data-index={i}
            className="flex min-h-[55vh] items-center py-8 lg:min-h-[80vh]"
          >
            <div className={`transition-all duration-500 ${i === active ? "opacity-100" : "opacity-30 lg:-translate-x-1.5"}`}>
              <p className="mb-3 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-[var(--paper-accent)]">
                {String(i + 1).padStart(2, "0")} · {c.when}
              </p>
              <h3 className="text-balance mb-4 text-2xl font-semibold leading-tight tracking-tight text-[var(--paper-ink)] md:text-[2rem]">{c.title}</h3>
              <p className="max-w-[46ch] text-base leading-8 text-[var(--paper-muted)]">{c.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
