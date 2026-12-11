"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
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

export default function Journey() {
  const track = useRef(null);

  const scrollBy = (dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[var(--paper-muted)]">The journey, chapter by chapter</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => scrollBy(-1)} aria-label="Previous chapter" className="grid h-10 w-10 place-items-center rounded-full border border-[var(--paper-line)] text-[var(--paper-ink)] transition hover:border-[var(--paper-accent)]">
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => scrollBy(1)} aria-label="Next chapter" className="grid h-10 w-10 place-items-center rounded-full border border-[var(--paper-line)] text-[var(--paper-ink)] transition hover:border-[var(--paper-accent)]">
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <ol
        ref={track}
        tabIndex={0}
        aria-label="Career journey"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") scrollBy(1);
          if (e.key === "ArrowLeft") scrollBy(-1);
        }}
        className="journey-track flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
      >
        {journey.map((c, i) => {
          const Art = art[c.art];
          return (
            <li key={c.title} className="w-[82%] min-w-0 shrink-0 snap-start sm:w-[46%] lg:w-[31.5%]">
              <article className="h-full overflow-hidden rounded-[20px] border border-[var(--paper-line)] bg-[var(--paper-card)]">
                <div className="relative aspect-[16/10] border-b border-[var(--paper-line)] bg-[var(--ink-900)]">
                  <Art />
                  <span className="absolute left-3 top-3 rounded-full bg-[var(--glass)] px-2.5 py-1 font-mono text-[0.65rem] text-[var(--text-soft)] backdrop-blur">
                    {String(i + 1).padStart(2, "0")} · {c.place}
                  </span>
                </div>
                <div className="p-5 md:p-6">
                  <p className="mb-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[var(--paper-accent)]">{c.when}</p>
                  <h3 className="mb-2 text-lg font-semibold tracking-tight text-[var(--paper-ink)]">{c.title}</h3>
                  <p className="text-sm leading-7 text-[var(--paper-muted)]">{c.text}</p>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
