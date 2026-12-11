"use client";

import { motion } from "framer-motion";
import { track } from "@vercel/analytics";
import { ArrowUpRight, Calendar, ThumbsUp } from "lucide-react";
import { profile } from "../../content/site";
import { useEffect, useState } from "react";

function Linkedin({ size = 18, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

export default function ContactSection() {
  const [problem, setProblem] = useState("");
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [kudoCount, setKudoCount] = useState(0);
  const [kudoDone, setKudoDone] = useState(false);
  const [isOwner, setIsOwner] = useState(false);

  useEffect(() => {
    const syncOwnerMode = async () => {
      const params = new URLSearchParams(window.location.search);
      const ownerToken = params.get("owner");

      if (ownerToken) {
        try {
          const response = await fetch("/api/owner-mode", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token: ownerToken }),
          });

          if (response.ok) {
            params.delete("owner");
            const nextQuery = params.toString();
            const nextUrl = `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ""}${window.location.hash}`;
            window.history.replaceState({}, "", nextUrl);
          }
        } catch {
        }
      }

      try {
        if (localStorage.getItem("kudo-given") === "1") setKudoDone(true);
      } catch {}

      try {
        const response = await fetch("/api/thumbsup");
        const data = response.ok ? await response.json() : null;

        if (data && data.count > 0) setKudoCount(data.count);
        if (data && data.isOwner) {
          setIsOwner(true);
          setKudoDone(true);
        }
      } catch {
      }
    };

    syncOwnerMode();
  }, []);

  const submitProblem = async (e) => {
    e.preventDefault();
    if (botcheck) return;
    if (!problem.trim() || !email.trim()) {
      setStatus("Please describe the challenge and add your email.");
      return;
    }

    setSending(true);
    setStatus("");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "801f4608-1050-4d3a-9498-ac7b3b8a7b53",
          subject: `New Problem Submission${topic ? ` (${topic})` : ""} \u2014 vigneshnagarajan.com`,
          from_name: name.trim() || email.trim(),
          name: name.trim(),
          email: email.trim(),
          topic,
          message: problem.trim(),
          botcheck: false,
        }),
      });
      const data = await response.json();
      if (data.success) {
        track("Contact form sent", { topic: topic || "none" });
        setStatus("Got it - I will be in touch. Thank you.");
        setProblem("");
        setEmail("");
        setName("");
        setTopic("");
      } else {
        setStatus("Something went wrong. Please reach me on LinkedIn instead.");
      }
    } catch {
      setStatus("Something went wrong. Please reach me on LinkedIn instead.");
    } finally {
      setSending(false);
    }
  };

  const handleKudo = async () => {
    if (kudoDone || isOwner) return;
    try {
      track("Thumbs up");
      const response = await fetch("/api/thumbsup", { method: "POST" });
      const data = await response.json();
      setKudoCount(data.count || 0);
      if (data.isOwner) setIsOwner(true);
      setKudoDone(true);
      try {
        localStorage.setItem("kudo-given", "1");
      } catch {}
    } catch {
      setKudoDone(true);
    }
  };

  const channels = [
    { href: profile.linkedin, icon: Linkedin, title: "LinkedIn", text: "Connect and endorse", external: true, event: "LinkedIn click" },
    { href: profile.booking, icon: Calendar, title: "Book a coffee chat", text: "30 min on cal.com - no agenda needed", external: true, event: "Book a call click" },
  ];

  const topics = ["Factory connectivity", "OT/IT integration", "Scaling IoT", "Industrial AI", "Something else"];

  const field =
    "w-full rounded-xl border border-[var(--line-strong)] bg-[var(--field-bg)] px-4 py-3 text-sm text-[var(--heading)] placeholder:text-[var(--text-dim)] outline-none transition focus:border-[var(--cyan)] focus:ring-2 focus:ring-[var(--cyan-soft)]";

  return (
    <section id="connect" className="relative overflow-hidden border-t border-[var(--line)] py-24 md:py-32">
      <div aria-hidden="true" className="glow-orb -bottom-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 bg-[rgba(56,214,245,0.12)]" />
      <div className="shell relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <p className="kicker mb-5">Bring me your hard problems</p>
          <h2 className="h-section text-balance mb-5 text-[var(--heading)]">
            Struggling to scale <span className="text-gradient">Industry 4.0</span>?
          </h2>
          <p className="mb-8 max-w-[58ch] text-base leading-8 text-[var(--text-soft)]">
            Factory connectivity, OT/IT integration, or taking IoT from pilot to every plant - tell me what you are up against.
          </p>
          <form onSubmit={submitProblem} className="panel space-y-4 p-5 md:p-6">
            <fieldset>
              <legend className="mb-2 block font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[var(--text-dim)]">Topic (optional)</legend>
              <div className="flex flex-wrap gap-2">
                {topics.map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={topic === t}
                    onClick={() => setTopic(topic === t ? "" : t)}
                    className={`rounded-full border px-3 py-1.5 text-xs transition ${
                      topic === t
                        ? "border-[var(--cyan)] bg-[var(--cyan-soft)] text-[var(--heading)]"
                        : "border-[var(--line-strong)] text-[var(--text-soft)] hover:border-[var(--cyan)]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </fieldset>
            {/* Honeypot for bots - hidden from people and screen readers */}
            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
              checked={botcheck}
              onChange={(e) => setBotcheck(e.target.checked)}
            />
            <label className="block">
              <span className="mb-2 block font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[var(--text-dim)]">The challenge</span>
              <textarea
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                placeholder="e.g. We have 40 plants with no standardised data model..."
                className={`${field} h-32 resize-none`}
              />
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[var(--text-dim)]">Your name (optional)</span>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name, company" autoComplete="name" className={field} />
              </label>
              <label className="block">
                <span className="mb-2 block font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[var(--text-dim)]">Your email</span>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" autoComplete="email" className={field} />
              </label>
            </div>
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-[var(--text-dim)]">No spam. Just a real conversation.</p>
              <button type="submit" disabled={sending} className="btn btn-primary justify-center disabled:cursor-not-allowed disabled:opacity-60">
                {sending ? "Sending..." : "Send it"} <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </div>
            {status ? (
              <p role="status" className="text-sm text-[var(--cyan)]">
                {status}
              </p>
            ) : null}
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="flex flex-col gap-3 lg:pt-16"
        >
          {channels.map(({ href, icon: Icon, title, text, external, event }) => (
            <a
              key={title}
              href={href}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              onClick={() => track(event, { from: "contact section" })}
              className="panel panel-hover group flex items-center gap-4 p-5"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[var(--line-strong)] bg-[var(--ink-800)] text-[var(--cyan)]">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-[var(--heading)]">{title}</span>
                <span className="block truncate text-sm text-[var(--text-soft)]">{text}</span>
              </span>
              <ArrowUpRight size={18} aria-hidden="true" className="text-[var(--text-dim)] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--cyan)]" />
            </a>
          ))}

          <button
            type="button"
            onClick={handleKudo}
            className="panel panel-hover flex w-full cursor-pointer items-center gap-4 p-5 text-left disabled:cursor-not-allowed disabled:opacity-70"
            aria-label="Give a thumbs up"
            disabled={isOwner}
          >
            <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border bg-[var(--ink-800)] ${kudoDone ? "border-[rgba(246,181,61,0.5)] text-[var(--amber)]" : "border-[var(--line-strong)] text-[var(--cyan)]"}`}>
              <ThumbsUp size={18} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-[var(--heading)]">Give a thumbs up</span>
              <span className="block text-sm text-[var(--text-soft)]">
                {isOwner
                  ? "Owner mode is active on this browser. Your likes are excluded from the count."
                  : kudoCount > 0
                  ? `${kudoCount} ${kudoCount === 1 ? "person appreciates" : "people appreciate"} this.`
                  : "Appreciate the work? Let me know."}
              </span>
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
