import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { AlertTriangle } from "lucide-react";
import { Header, Footer } from "./Chrome";
import { Button, SectionHeading } from "./ui";
import { MakeMyOpsDemoFormEmbed, MAKEMYOPS_CALENDAR_URL } from "./MakeMyOpsDemoFormEmbed";
import { CommandCentreMock, MobileAppMock } from "./mocks";

export interface NicheContent {
  /** Industry name shown in breadcrumb and hero */
  industryName: string;
  /** Value submitted as the `industry` field on the demo form. Defaults to industryName. */
  formIndustry?: string;
  /** Short label (1-2 words) for hero eyebrow */
  eyebrow?: string;
  /** Hero headline */
  heroTitle: string;
  /** Hero subheadline */
  heroSubtitle: string;
  /** Industry problem section */
  problem: {
    title: string;
    subtitle?: string;
    items: { t: string; d: string; icon?: LucideIcon; iconSrc?: string }[];
  };
  /** Industry-specific benefits */
  benefits: {
    title: string;
    subtitle?: string;
    items: { t: string; d: string }[];
  };
  /** Relevant MakeMyOps features for this niche */
  features: {
    title: string;
    subtitle?: string;
    items: string[];
  };
  /** How MakeMyOps works for this industry (steps) */
  howItWorks: {
    title: string;
    subtitle?: string;
    steps: { n: string; t: string; d: string }[];
  };
  /** Business outcomes */
  outcomes: {
    title: string;
    subtitle?: string;
    items: { t: string; d: string }[];
  };
  /** Niche FAQs */
  faqs: { q: string; a: string }[];
  /** Optional supplied industry hero image (right column of hero) */
  heroImage?: { src: string; alt: string };
}


function Tick({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-4 w-4 ${className}`} fill="currentColor" aria-hidden>
      <path d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z" />
    </svg>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 px-5 py-5 text-left hover:bg-secondary/50"
      >
        <span className="font-semibold text-navy-deep">{q}</span>
        <span className={`h-8 w-8 flex items-center justify-center rounded-full bg-blue/10 text-blue transition-transform ${open ? "rotate-45" : ""}`}>
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
            <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
      </button>
      {open && <div className="px-5 pb-5 text-sm text-muted-foreground">{a}</div>}
    </div>
  );
}

export function NichePage({ content }: { content: NicheContent }) {
  const c = content;

  // Ensure hash links (from header nav / direct URLs) scroll after the
  // niche page mounts, since anchors below the fold may not exist at
  // initial paint on SSR hydration.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash;
    if (!hash) return;
    const id = hash.slice(1);
    // Wait one frame so the target section has rendered.
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  return (
    <div className="bg-white text-navy-deep min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* BREADCRUMB */}
        <nav
          aria-label="Breadcrumb"
          className="bg-paper border-b border-border"
        >
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-4 flex flex-wrap items-center justify-between gap-3 text-sm">
            <ol className="flex flex-wrap items-center gap-2 text-muted-foreground">
              <li>
                <Link to="/" className="hover:text-blue font-medium">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <a href="/#industries" className="hover:text-blue font-medium">Industries</a>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-navy-deep font-semibold" aria-current="page">
                {c.industryName}
              </li>
            </ol>
            <a
              href="/#industries"
              className="text-sm font-semibold text-blue hover:text-navy-deep whitespace-nowrap"
            >
              View All Industries →
            </a>
          </div>
        </nav>

        {/* HERO */}
        <section className="relative overflow-hidden bg-navy-deep text-white">
          <div className="absolute inset-0 circuit-glow pointer-events-none" />
          <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
          <div className="relative mx-auto max-w-[1280px] px-5 md:px-8 pt-14 pb-20 md:pt-20 md:pb-28">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-cyan mb-6">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse" />
                  {c.eyebrow ?? `Industry Solution · ${c.industryName}`}
                </div>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight">
                  {c.heroTitle}
                </h1>
                <p className="mt-6 text-lg text-white/75 max-w-xl">
                  {c.heroSubtitle}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href={MAKEMYOPS_CALENDAR_URL} variant="primary">Book a Free Demo</Button>
                  <Button href="https://link.zaamaitech.com/widget/form/HRe4ta90JgMkI0gvLZkA" variant="secondary" target="_self">View Platform Details</Button>
                </div>
              </div>
              <div className="relative">
                {c.heroImage ? (
                  <div
                    className="overflow-hidden rounded-[24px] border border-cyan/20 bg-navy-deep/40 shadow-[0_24px_70px_rgba(2,12,27,0.35)] mx-auto w-full max-w-[760px]"
                    style={{ aspectRatio: "1448 / 1086" }}

                  >
                    <img
                      src={c.heroImage.src}
                      alt={c.heroImage.alt}
                      width={1448}
                      height={1086}

                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className="block w-full h-full object-contain"
                    />
                  </div>
                ) : (
                  <>
                    <CommandCentreMock />
                    <div className="hidden md:block absolute -bottom-8 -left-8 w-56">
                      <MobileAppMock variant="checkin" />
                    </div>
                  </>
                )}
              </div>

            </div>
          </div>
        </section>

        {/* INDUSTRY PROBLEM */}
        <section className="bg-paper">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <SectionHeading
              eyebrow="Industry Problem"
              title={c.problem.title}
              subtitle={c.problem.subtitle}
            />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {c.problem.items.map((p) => {
                const Icon = p.icon ?? AlertTriangle;
                return (
                  <div key={p.t} className="rounded-xl bg-white border border-border p-4 hover:border-blue/30 hover:shadow-sm transition">
                    {p.iconSrc ? (
                      <img
                        src={p.iconSrc}
                        alt=""
                        aria-hidden="true"
                        className="h-8 w-8 mb-3"
                      />
                    ) : (
                      <div className="h-8 w-8 rounded-lg bg-blue/10 text-blue flex items-center justify-center mb-3">
                        <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                    )}
                    <div className="font-semibold text-sm">{p.t}</div>
                    <div className="text-xs text-muted-foreground mt-1">{p.d}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* INDUSTRY-SPECIFIC BENEFITS */}
        <section className="bg-white">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <SectionHeading
              eyebrow="Industry Benefits"
              title={c.benefits.title}
              subtitle={c.benefits.subtitle}
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {c.benefits.items.map((b, i) => (
                <div key={b.t} className="group rounded-2xl border border-border bg-white p-6 hover:border-cyan hover:shadow-lg transition">
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-blue to-cyan text-white flex items-center justify-center font-bold">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-blue">Benefit</span>
                  </div>
                  <h3 className="font-display font-bold text-lg">{b.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{b.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RELEVANT MAKEMYOPS FEATURES */}
        <section id="features" className="bg-navy-deep text-white scroll-mt-20">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <SectionHeading
              invert
              eyebrow="Relevant Features"
              title={c.features.title}
              subtitle={c.features.subtitle}
            />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {c.features.items.map((f) => (
                <div key={f} className="rounded-lg border border-white/10 bg-white/5 px-4 py-3.5 text-sm font-semibold flex items-center gap-2 hover:border-cyan hover:bg-cyan/10 transition">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                  {f}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MANAGER DASHBOARD SHOWCASE */}
        <section id="platform" className="bg-paper scroll-mt-20">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <SectionHeading
              eyebrow="Manager Dashboard"
              title={`One Command Centre for ${c.industryName}`}
              subtitle="Live workforce activity, coverage, attendance, incidents and reports across every site."
            />
            <div className="grid lg:grid-cols-5 gap-10 items-center">
              <div className="lg:col-span-3"><CommandCentreMock /></div>
              <ul className="lg:col-span-2 grid grid-cols-2 gap-3">
                {["Active workforce", "Live site status", "Shift coverage", "Open incidents", "Attendance status", "SOS alerts", "Payroll runs", "Reports & exports"].map((x) => (
                  <li key={x} className="rounded-lg bg-white border border-border px-3 py-3 text-sm font-semibold">
                    <Tick className="text-blue mr-1.5 inline" /> {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* MOBILE WORKER APP SHOWCASE */}
        <section id="mobile" className="bg-navy text-white overflow-hidden scroll-mt-20">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <SectionHeading
              invert
              eyebrow="Mobile Worker App"
              title="Everything Your On-Site Team Needs"
              subtitle="Assigned shifts, GPS check-in, checkpoints, incidents, SOS and documents — all on the worker's phone."
            />
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="flex justify-center gap-4 md:gap-6 flex-wrap">
                <MobileAppMock variant="shifts" />
                <div className="hidden sm:block"><MobileAppMock variant="checkin" /></div>
                <div className="hidden md:block"><MobileAppMock variant="incident" /></div>
              </div>
              <ul className="grid grid-cols-2 gap-3">
                {[
                  "View assigned shifts", "GPS check-in and check-out", "Geofence validation",
                  "QR checkpoint scanning", "Incident reports", "SOS alerts",
                  "Photo logs", "Certifications", "Offline functionality",
                ].map((x) => (
                  <li key={x} className="rounded-lg bg-white/5 border border-white/10 px-3.5 py-3 text-sm">
                    <Tick className="text-cyan mr-1.5 inline" /> {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* HOW MAKEMYOPS WORKS FOR THIS INDUSTRY */}
        <section id="how" className="bg-white scroll-mt-20">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <SectionHeading
              eyebrow="How It Works"
              title={c.howItWorks.title}
              subtitle={c.howItWorks.subtitle}
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 relative">
              {c.howItWorks.steps.map((s, i) => (
                <div key={s.n} className="relative rounded-2xl border border-border p-6 bg-white">
                  <div className="font-mono text-xs text-blue mb-2">STEP {s.n}</div>
                  <h3 className="font-display font-bold text-lg">{s.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
                  {i < c.howItWorks.steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 h-px w-6 bg-blue/40" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BUSINESS OUTCOMES */}
        <section className="bg-navy-deep text-white">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <SectionHeading
              invert
              eyebrow="Business Outcomes"
              title={c.outcomes.title}
              subtitle={c.outcomes.subtitle}
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {c.outcomes.items.map((o) => (
                <div key={o.t} className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6">
                  <div className="h-10 w-10 rounded-lg bg-cyan/20 text-cyan flex items-center justify-center mb-4">
                    <Tick />
                  </div>
                  <h3 className="font-display font-bold text-lg">{o.t}</h3>
                  <p className="mt-2 text-sm text-white/70">{o.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DEMO CTA BAND */}
        <section className="bg-gradient-to-br from-navy via-blue to-navy-deep text-white">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-16 md:py-20 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold max-w-3xl mx-auto">
              See MakeMyOps for {c.industryName}
            </h2>
            <p className="mt-4 text-white/80 max-w-2xl mx-auto">
              Book a personalised demonstration tailored to your operation, sites and teams.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button href={MAKEMYOPS_CALENDAR_URL} variant="gold">Book a Free Demo</Button>
              <Button href="tel:07990383874" variant="secondary">Call 07990 383874</Button>
            </div>
          </div>
        </section>

        {/* NICHE-SPECIFIC DEMO FORM */}
        <section id="demo-form" className="bg-navy-deep text-white scroll-mt-24">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <div className="grid lg:grid-cols-5 gap-12 items-start">
              <div className="lg:col-span-2 lg:sticky lg:top-28">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan mb-3">
                  Request a {c.industryName} Demo
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-extrabold">
                  Talk to the MakeMyOps team
                </h2>
                <p className="mt-4 text-white/70">
                  Tell us about your {c.industryName.toLowerCase()} operation and we'll run a personalised walkthrough tailored to your team size and site model.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-white/85">
                  <li className="flex items-center gap-2"><Tick /> Free 30-minute demo</li>
                  <li className="flex items-center gap-2"><Tick /> UK-based product specialist</li>
                  <li className="flex items-center gap-2"><Tick /> Tailored to {c.industryName}</li>
                </ul>
                <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-4 text-sm">
                  <div className="text-white/60 text-xs">Prefer to talk?</div>
                  <a href="tel:07990383874" className="font-display font-bold text-2xl text-white hover:text-cyan">
                    07990 383874
                  </a>
                </div>
                <div className="mt-4">
                  <Button href={MAKEMYOPS_CALENDAR_URL} variant="secondary">Schedule a Meeting</Button>
                </div>
              </div>
              <div className="lg:col-span-3">
                <MakeMyOpsDemoFormEmbed />
              </div>
            </div>
          </div>
        </section>


        {/* NICHE FAQS */}
        <section id="faqs" className="bg-white scroll-mt-20">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <SectionHeading eyebrow="FAQs" title={`${c.industryName} FAQs`} />
            <div className="max-w-3xl mx-auto divide-y divide-border rounded-2xl border border-border bg-white">
              {c.faqs.map((f, i) => (
                <FaqItem key={i} q={f.q} a={f.a} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
