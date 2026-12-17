import { Activity, ArrowRight, ArrowUpRight, Bot, Boxes, Brain, ChartColumn, Cloud, Cog, Compass, Database, Leaf, Receipt, Rocket, Scale, ScanEye, Target, Truck, Cpu, Factory, Gauge, Mail, MapPin, Network, TrendingUp, Users, Workflow } from "lucide-react";
import Image from "next/image";
import Linkedin from "../components/icons/linkedin";
import FactoryStack from "../components/illustrations/factory-stack";
import ContactSection from "../components/sections/contact-section";
import MetricsGrid from "../components/sections/metrics-grid";
import SiteHeader from "../components/site-header";
import Reveal from "../components/ui/reveal";
import { alsoContributed, approach, capabilities, education, now, leadAreas, profile, thesis, timeline, toolkit, work } from "../content/site";

const icons = { Activity, Bot, Boxes, Brain, ChartColumn, Cog, Compass, Cpu, Database, Leaf, Receipt, Rocket, Scale, ScanEye, Target, Truck, Factory, Gauge, Network, TrendingUp, Users, Workflow };

function SectionHeading({ kicker, title, children, className = "" }) {
  return (
    <Reveal className={`mb-12 max-w-3xl md:mb-16 ${className}`}>
      <p className="kicker mb-5">{kicker}</p>
      <h2 className="h-section text-balance">{title}</h2>
      {children ? <p className="mt-5 max-w-[62ch] text-base leading-8 text-[var(--text-soft)]">{children}</p> : null}
    </Reveal>
  );
}

export default function Home() {
  const marqueeItems = [...profile.focus, ...toolkit];

  return (
    <>
      <SiteHeader />
      <main id="top" className="overflow-x-clip">
        {/* ---------------------------------------------------------------- Hero */}
        <section className="relative pb-20 pt-32 md:pb-28 md:pt-40">
          <div aria-hidden="true" className="blueprint absolute inset-0" />
          <div aria-hidden="true" className="glow-orb -top-32 left-[-10%] h-[520px] w-[520px] bg-[rgba(79,125,255,0.18)]" />
          <div aria-hidden="true" className="glow-orb right-[-5%] top-24 h-[420px] w-[420px] bg-[rgba(56,214,245,0.12)]" />

          <div className="shell relative grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-16">
            <Reveal>
              <div className="mb-7 inline-flex max-w-full items-center gap-2.5 rounded-full border border-[var(--line-strong)] bg-[var(--glass)] py-1.5 pl-3 pr-4 text-[0.8rem] text-[var(--text-soft)] backdrop-blur">
                <span className="live-dot" aria-hidden="true" />
                <span>
                  Currently <span className="text-[var(--heading)]">{profile.currentRole}</span> at {profile.currentCompany}
                </span>
              </div>

              <p className="mb-4 font-mono text-[0.75rem] uppercase tracking-[0.2em] text-[var(--text-dim)]">
                {profile.name} · {profile.title}
              </p>

              <h1 className="text-balance mb-7 text-[2.9rem] font-semibold leading-[0.98] tracking-[-0.045em] text-[var(--heading)] sm:text-6xl lg:text-[4.6rem]">
                Technology that earns its place <span className="text-gradient">in the P&amp;L.</span>
              </h1>

              <p className="text-pretty mb-9 max-w-[60ch] text-[1.08rem] leading-8 text-[var(--text-soft)]">{profile.intro}</p>

              <div className="mb-10 flex flex-wrap gap-3">
                <a href="#connect" className="btn btn-primary">
                  Let&apos;s talk <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a href="#work" className="btn btn-ghost">
                  See the work
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--text-dim)]">
                <span className="inline-flex items-center gap-2">
                  <MapPin size={15} aria-hidden="true" className="text-[var(--cyan)]" /> {profile.location}
                </span>
                <span>{profile.availability}</span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="panel p-5 shadow-[0_40px_120px_-40px_rgba(56,214,245,0.35)] md:p-6">
                <div className="mb-6 flex items-center gap-4 border-b border-[var(--line)] pb-5">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[var(--line-strong)]">
                    <Image src="/portrait.jpg" alt={profile.name} fill sizes="64px" className="object-cover object-top" priority />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-base font-semibold text-[var(--heading)]">{profile.name}</p>
                    <p className="truncate text-sm text-[var(--text-soft)]">{profile.title}</p>
                  </div>
                </div>
                <FactoryStack />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------------- Marquee */}
        <section aria-label="Focus areas and toolkit" className="border-y border-[var(--line)] bg-[var(--ink-900)] py-5">
          <div className="marquee overflow-hidden">
            <div className="marquee-track">
              {[...marqueeItems, ...marqueeItems].map((item, i) => (
                <span key={`${item}-${i}`} className="chip" aria-hidden={i >= marqueeItems.length ? "true" : undefined}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ----------------------------------------------------------- Impact */}
        <section id="impact" className="py-24 md:py-32">
          <div className="shell">
            <SectionHeading kicker="Impact" title="Executive scale, measured in outcomes." />
            <MetricsGrid />
          </div>
        </section>

        {/* ----------------------------------------------------------- Thesis */}
        <section id="problem" className="relative border-y border-[var(--line)] bg-[var(--ink-900)] py-24 md:py-32">
          <div aria-hidden="true" className="glow-orb left-1/2 top-1/2 h-[360px] w-[640px] -translate-x-1/2 -translate-y-1/2 bg-[rgba(79,125,255,0.1)]" />
          <div className="shell relative grid gap-10 lg:grid-cols-[0.35fr_0.65fr]">
            <Reveal>
              <p className="kicker">{thesis.kicker}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="text-balance mb-10 text-[2rem] font-medium leading-[1.12] tracking-[-0.03em] text-[var(--heading)] md:text-[3rem]">
                {thesis.title}
              </h2>
              <div className="grid gap-6 md:grid-cols-2">
                {thesis.body.map((p) => (
                  <p key={p.slice(0, 24)} className="text-pretty text-base leading-8 text-[var(--text-soft)]">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* --------------------------------------------------------- Approach */}
        <section id="approach" className="py-24 md:py-32">
          <div className="shell">
            <SectionHeading kicker="Approach" title="Business first, technology second, value always.">
              A repeatable path from a business problem to a scaled use case, keeping operators and executives aligned at every stage.
            </SectionHeading>
            <div className="relative">
            <span aria-hidden="true" className="absolute left-0 right-0 top-[2.15rem] hidden h-px bg-gradient-to-r from-[var(--cyan)]/60 via-[var(--line-strong)] to-transparent lg:block" />
            <ol className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {approach.map((s, i) => (
                <Reveal as="li" key={s.step} delay={i * 0.06} className="relative h-full">
                    <span className="relative z-10 mb-6 grid h-[4.3rem] w-[4.3rem] place-items-center rounded-2xl border border-[var(--line-strong)] bg-[var(--ink-850)] font-mono text-lg font-medium text-[var(--cyan)]">
                      {s.step}
                    </span>
                    <h3 className="mb-2 text-xl font-semibold tracking-tight text-[var(--heading)]">{s.title}</h3>
                    <p className="text-sm leading-7 text-[var(--text-soft)]">{s.text}</p>
                </Reveal>
              ))}
            </ol>
            </div>
          </div>
        </section>

        {/* ----------------------------------------------------- Capabilities */}
        <section id="capabilities" className="border-t border-[var(--line)] py-24 md:py-32">
          <div className="shell">
            <SectionHeading kicker="Capabilities" title="Where business strategy and technology meet." />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((c, i) => {
                const Icon = icons[c.icon];
                return (
                  <Reveal key={c.title} delay={i * 0.04}>
                    <article className="panel panel-hover group h-full p-6 md:p-7">
                      <span className="mb-6 grid h-11 w-11 place-items-center rounded-xl border border-[var(--line-strong)] bg-[var(--cyan-soft)] text-[var(--cyan)] transition group-hover:shadow-[0_0_30px_-4px_var(--cyan)]">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <h3 className="mb-2 text-lg font-semibold tracking-tight text-[var(--heading)]">{c.title}</h3>
                      <p className="text-sm leading-7 text-[var(--text-soft)]">{c.description}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------ Stack */}
        <section id="stack" className="border-t border-[var(--line)] bg-[var(--ink-900)] py-24 md:py-32">
          <div className="shell">
            <SectionHeading kicker="Technology I lead" title="Leading teams across the smart factory.">
              The areas I lead teams in, from AI and data to automation and finance, always judged on the value they bring to the business.
            </SectionHeading>
            <Reveal>
              <div className="relative">
              <span aria-hidden="true" className="glow-orb left-1/2 top-1/2 h-[320px] w-[620px] -translate-x-1/2 -translate-y-1/2 bg-[rgba(56,214,245,0.08)]" />
              <ul className="relative mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-7 py-6 md:gap-x-12 md:gap-y-10">
                {leadAreas.map((area, i) => {
                  const Icon = icons[area.icon];
                  // Vary size, timing and phase so the items breathe out of step, like a living cloud.
                  const size = ["text-base md:text-lg", "text-[0.95rem] md:text-base", "text-lg md:text-xl"][i % 3];
                  return (
                    <li
                      key={area.title}
                      className="breathe relative flex items-center gap-2.5"
                      style={{ "--breathe-duration": `${5 + (i % 4) * 0.9}s`, "--breathe-delay": `${-(i * 0.73) % 5}s` }}
                    >
                      <Icon size={i % 3 === 2 ? 20 : 17} aria-hidden="true" className="shrink-0 text-[var(--cyan)] drop-shadow-[0_0_12px_rgba(56,214,245,0.55)]" />
                      <span className={`${size} font-semibold sm:whitespace-nowrap tracking-tight text-[var(--heading)]`}>{area.title}</span>
                    </li>
                  );
                })}
              </ul>
              </div>
            </Reveal>
            <Reveal>
              <p className="mx-auto mt-12 flex max-w-3xl items-start justify-center gap-3 text-center text-base leading-7 text-[var(--text-soft)]">
                <Cloud size={20} aria-hidden="true" className="mt-1 shrink-0 text-[var(--cyan)]" />
                <span>{alsoContributed}</span>
              </p>
            </Reveal>
          </div>
        </section>

        {/* ------------------------------------------------------- Experience */}
        <section id="experience" className="paper py-24 md:py-32">
          <div className="shell grid gap-12 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <p className="kicker mb-5">Experience</p>
              <h2 className="h-section text-balance mb-5 text-[var(--paper-ink)]">From the control cabinet to business technology leadership.</h2>
              <p className="max-w-[44ch] text-base leading-8 text-[var(--paper-muted)]">
                Industry 4.0 and MES delivery in Italy, automation and global pilots at Amazon, and business and technology strategy at Magna International. Having built it by hand is what keeps the strategy honest.
              </p>
              <div className="mt-10">
                <p className="mb-4 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[var(--paper-muted)]">Education</p>
                <ul className="space-y-3">
                  {education.map((e) => (
                    <li key={e.degree} className="rounded-xl border border-[var(--paper-line)] bg-[var(--paper-card)] p-4">
                      <p className="text-[0.95rem] font-semibold leading-snug text-[var(--paper-ink)]">{e.degree}</p>
                      <p className="mt-1 text-sm text-[var(--paper-muted)]">
                        {[e.school, e.year].filter(Boolean).join(" · ")}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <ol className="relative border-l border-[var(--paper-line)]">
              {timeline.map((t, i) => (
                <Reveal as="li" key={t.role} delay={i * 0.04} className="relative pb-10 pl-8 last:pb-0 md:pl-10">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 ${
                        t.current ? "border-[var(--paper-accent)] bg-[#38d6f5] shadow-[0_0_0_5px_rgba(56,214,245,0.2)]" : "border-[var(--paper-dot)] bg-[var(--paper)]"
                      }`}
                    />
                    <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-[var(--paper-muted)]">{t.years}</p>
                      {t.current && (
                        <span className="rounded-full bg-[var(--paper-accent)] px-2 py-0.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--paper)]">Current</span>
                      )}
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight text-[var(--paper-ink)]">{t.role}</h3>
                    <p className="mb-3 text-sm font-medium text-[var(--paper-accent)]">{t.company}</p>
                    <p className="text-pretty mb-4 max-w-[62ch] text-[0.95rem] leading-7 text-[var(--paper-muted)]">{t.impact}</p>
                    {t.roles ? (
                      <ul className="mb-4 space-y-2.5">
                        {t.roles.map((r) => (
                          <li key={r.company} className="max-w-[62ch] rounded-xl border border-[var(--paper-line)] bg-[var(--paper-card)] px-4 py-3 text-[0.9rem] leading-6 text-[var(--paper-muted)]">
                            <span className="font-semibold text-[var(--paper-ink)]">{r.company}</span> - {r.text}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    <div className="flex flex-wrap gap-2">
                      {t.tags.map((tag) => (
                        <span key={tag} className="rounded-full border border-[var(--paper-line)] bg-[var(--paper-card)] px-2.5 py-1 font-mono text-[0.68rem] text-[var(--paper-muted)]">
                          {tag}
                        </span>
                      ))}
                    </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ------------------------------------------------------------- Work */}
        <section id="work" className="py-24 md:py-32">
          <div className="shell">
            <SectionHeading kicker="Selected work" title="Use cases chosen for business value.">
              Each programme starts from a business problem and is judged on the value it brings, not the technology it uses.
            </SectionHeading>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {work.map((w, i) => (
                <Reveal key={w.title} delay={i * 0.06}>
                  <article className="panel panel-hover group flex h-full flex-col overflow-hidden p-7 md:p-8">
                    <div aria-hidden="true" className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[rgba(56,214,245,0.08)] blur-2xl transition group-hover:bg-[rgba(56,214,245,0.16)]" />
                    <span className="mb-10 font-mono text-sm text-[var(--cyan)]">{w.index}</span>
                    <h3 className="text-balance mb-3 text-2xl font-semibold leading-tight tracking-tight text-[var(--heading)]">{w.title}</h3>
                    <p className="mb-8 text-sm leading-7 text-[var(--text-soft)]">{w.summary}</p>
                    <div className="mt-auto flex flex-wrap gap-2">
                      {w.tags.map((tag) => (
                        <span key={tag} className="chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------------- Now */}
        <section id="now" className="border-t border-[var(--line)] bg-[var(--ink-900)] py-24 md:py-32">
          <div className="shell">
            <SectionHeading kicker="Right now" title="What I am focused on." />
            <div className="grid gap-px overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--line)] md:grid-cols-3">
              {now.map((n, i) => (
                <Reveal key={n.title} delay={i * 0.05} className="bg-[var(--ink-900)]">
                  <article className="h-full p-7 md:p-9">
                    <p className="mb-4 inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[var(--amber)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--amber)]" aria-hidden="true" />
                      {n.label}
                    </p>
                    <h3 className="mb-2 text-xl font-semibold tracking-tight text-[var(--heading)]">{n.title}</h3>
                    <p className="text-sm leading-7 text-[var(--text-soft)]">{n.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------- Writing */}
        <section id="writing" className="py-20 md:py-24">
          <div className="shell">
            <Reveal>
              <a
                href={profile.articles}
                target="_blank"
                rel="noreferrer"
                className="panel panel-hover group flex flex-col gap-6 p-7 md:flex-row md:items-center md:justify-between md:p-9"
              >
                <div className="max-w-2xl">
                  <p className="kicker mb-4">Writing</p>
                  <h2 className="text-balance mb-3 text-2xl font-semibold tracking-tight text-[var(--heading)] md:text-3xl">
                    Articles and perspectives on business and technology.
                  </h2>
                  <p className="text-sm leading-7 text-[var(--text-soft)]">I publish my articles on LinkedIn. Read them there and join the conversation.</p>
                </div>
                <span className="btn btn-ghost shrink-0 self-start md:self-auto">
                  Read on LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          </div>
        </section>

        <ContactSection />
      </main>

      <footer className="border-t border-[var(--line)] py-10">
        <div className="shell flex flex-col gap-5 text-sm text-[var(--text-dim)] md:flex-row md:items-center md:justify-between">
          <div>
            <p>
              <span className="font-semibold text-[var(--heading)]">{profile.name}</span> · {profile.title}
            </p>
            <p className="mt-1.5">
              &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line-strong)] transition hover:border-[var(--cyan)] hover:text-[var(--heading)]"
            >
              <Linkedin size={17} aria-hidden="true" />
            </a>
            <a
              href="#connect"
              aria-label="Send a message"
              title="Send a message"
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line-strong)] transition hover:border-[var(--cyan)] hover:text-[var(--heading)]"
            >
              <Mail size={17} aria-hidden="true" />
            </a>
            <span className="ml-2">{profile.location}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
