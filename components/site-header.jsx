"use client";

import { track } from "@vercel/analytics";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "../content/site";
import ThemeToggle from "./theme-toggle";

const links = [
  { href: "#impact", label: "Impact" },
  { href: "#approach", label: "Approach" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#writing", label: "Writing" },
  { href: "#connect", label: "Contact" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-[var(--line)] bg-[var(--header-bg)] backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="shell flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-3" aria-label={`${profile.name} - back to top`}>
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-[var(--line-strong)] bg-[var(--ink-800)] font-mono text-[0.7rem] font-semibold text-[var(--cyan)]">
            {profile.initials}
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-[var(--heading)] sm:inline">{profile.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-[var(--text-soft)] transition hover:text-[var(--heading)]">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href={profile.booking} target="_blank" rel="noreferrer" onClick={() => track("Book a call click", { from: "header" })} className="btn btn-primary hidden !px-4 !py-2 text-[0.8rem] sm:inline-flex">
            Book a call
          </a>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--line-strong)] text-[var(--heading)] md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="shell flex flex-col gap-1 pb-5 md:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-2 py-3 text-base text-[var(--text-soft)] hover:bg-[var(--ink-800)] hover:text-[var(--heading)]">
              {l.label}
            </a>
          ))}
          <a href={profile.booking} target="_blank" rel="noreferrer" onClick={() => track("Book a call click", { from: "mobile menu" })} className="btn btn-primary mt-2 justify-center">
            Book a call
          </a>
        </nav>
      )}
    </header>
  );
}
