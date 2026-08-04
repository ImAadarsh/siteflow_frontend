import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Header, Footer } from "@/components/makemyops/Chrome";
import { Button, SectionHeading } from "@/components/makemyops/ui";
import { MakeMyOpsDemoFormEmbed, MAKEMYOPS_CALENDAR_URL } from "@/components/makemyops/MakeMyOpsDemoFormEmbed";
import {
  CommandCentreMock,
  ScheduleMock,
  MapMock,
  AttendanceMock,
  IncidentsMock,
  PayrollMock,
  MobileAppMock,
} from "@/components/makemyops/mocks";
import {
  CalendarX,
  Clock3,
  FileSpreadsheet,
  MapPinCheck,
  TimerOff,
  FileWarning,
  ReceiptText,
  MapPinned,
  ClipboardList as ClipboardAlert,
  MessagesSquare,
} from "lucide-react";

const OG_IMAGE = "https://makemyops.zaamaitech.com/makemyops-icon-1024.png";
const OG_ALT = "MakeMyOps workforce management platform for managing people, shifts and sites.";

const HOME_TITLE = "MakeMyOps — UK Workforce Management for Shifts & Sites";
const HOME_DESC = "Plan rotas, verify GPS attendance, run multi-site operations and prepare payroll-ready timesheets with MakeMyOps.";
const HOME_URL = "https://makemyops.zaamaitech.com/";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: HOME_TITLE },
      { name: "description", content: HOME_DESC },
      { property: "og:title", content: HOME_TITLE },
      { property: "og:description", content: HOME_DESC },
      { property: "og:url", content: HOME_URL },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1024" },
      { property: "og:image:height", content: "1024" },
      { property: "og:image:alt", content: OG_ALT },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:image:alt", content: OG_ALT },
    ],
    links: [{ rel: "canonical", href: HOME_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: LandingPage,
});

/* ================= SECTION CONTENT ================= */

const problems = [
  { t: "Missed shifts", d: "Rotas fall apart when staff don't turn up.", Icon: CalendarX },
  { t: "Late staff", d: "No visibility until it's already too late.", Icon: Clock3 },
  { t: "Manual rotas", d: "Hours spent building spreadsheets each week.", Icon: FileSpreadsheet },
  { t: "Attendance disputes", d: "Nothing to prove who worked what.", Icon: MapPinCheck },
  { t: "Unapproved overtime", d: "Hours creep and payroll pays for it.", Icon: TimerOff },
  { t: "Lost documents", d: "Certifications and IDs scattered across inboxes.", Icon: FileWarning },
  { t: "Payroll mistakes", d: "Manual timesheets = costly corrections.", Icon: ReceiptText },
  { t: "Limited site visibility", d: "No live view across multiple locations.", Icon: MapPinned },
  { t: "Delayed incidents", d: "Reports arrive hours after the event.", Icon: ClipboardAlert },
  { t: "Disconnected systems", d: "WhatsApp, paper, spreadsheets, email.", Icon: MessagesSquare },
];

const benefits = [
  { t: "Plan Every Shift", d: "Create rotas, assign staff and manage availability." },
  { t: "Verify Attendance", d: "Use GPS and geofencing to confirm where employees check in and out." },
  { t: "Monitor Live Operations", d: "View active shifts, staff activity, incidents and alerts from the command centre." },
  { t: "Manage Every Site", d: "Organise employees, schedules, tasks and records by client site." },
  { t: "Prepare Accurate Timesheets", d: "Reduce payroll errors with verified hours and clear records." },
  { t: "Equip Mobile Employees", d: "Give workers shifts, attendance, incidents, SOS and documents on their phone." },
];

const tabs = [
  { id: "ops", label: "Operations Dashboard", copy: "One command centre for active shifts, coverage, incidents and alerts across every site.", bullets: ["Live workforce telemetry", "Site-by-site coverage", "Configurable widgets"], Mock: CommandCentreMock },
  { id: "sched", label: "Shift Scheduling", copy: "Drag-and-drop rotas, availability rules and repeating shifts across teams and locations.", bullets: ["Weekly & monthly views", "Availability + leave aware", "Bulk shift copy"], Mock: ScheduleMock },
  { id: "map", label: "Live Map", copy: "See where every active worker and every site sits in real time on an interactive map.", bullets: ["Site clusters", "GPS pins & routes", "On-shift filter"], Mock: MapMock },
  { id: "att", label: "Attendance", copy: "GPS check-ins verified inside a site geofence, with clear review flags for exceptions.", bullets: ["Geofence radius per site", "Late & missing flags", "Photo verification (optional)"], Mock: AttendanceMock },
  { id: "inc", label: "Incidents", copy: "Employees file reports from the mobile app with photos, notes and SOS one-taps.", bullets: ["Severity tagging", "Photo evidence", "Real-time notifications"], Mock: IncidentsMock },
  { id: "pay", label: "Payroll", copy: "Verified hours flow straight into timesheet approvals ready for your payroll run.", bullets: ["Scheduled vs verified", "Approver workflow", "CSV & PDF exports"], Mock: PayrollMock },
  { id: "mob", label: "Mobile App", copy: "Everything an on-site worker needs: shifts, check-in, checkpoints, incidents and documents.", bullets: ["Offline queue", "QR checkpoints", "SOS panic alert"], Mock: () => (
      <div className="flex justify-center gap-4 flex-wrap py-4">
        <MobileAppMock variant="shifts" />
        <MobileAppMock variant="checkin" />
      </div>
    ) },
];

const steps = [
  { n: "01", t: "Set up your workforce", d: "Add your company, sites and workforce in minutes." },
  { n: "02", t: "Build shifts and rotas", d: "Create shift patterns, rotas and site assignments." },
  { n: "03", t: "Employees use the app", d: "Workers check in via GPS, complete duties and log incidents." },
  { n: "04", t: "Manage & report", d: "Monitor operations, review reports and prepare timesheets." },
];

const industries = [
  { t: "Security", d: "Guarding companies with mobile officers across many client sites.", href: "/security-workforce-management" },
  { t: "Commercial Cleaning", d: "Cleaning contractors managing recurring shifts and site checklists.", href: "/cleaning-workforce-management" },
  { t: "Facilities Management", d: "FM providers coordinating multi-trade teams across portfolios.", href: "/facilities-workforce-management" },
  { t: "Construction", d: "Labour subcontractors tracking crews across active projects.", href: "/construction-workforce-management" },
  { t: "Staffing Agencies", d: "Temp agencies deploying flexible workers to client sites.", href: "/staffing-agency-workforce-management" },
];

const featureGrid = [
  "Staff management", "Site management", "Shift scheduling", "GPS attendance",
  "Geofencing", "Command centre", "Mobile app", "Leave management",
  "Documents", "Certifications", "Incidents", "SOS alerts",
  "QR checkpoints", "Photo evidence", "Timesheets", "Payroll support",
  "Reports", "Notifications", "Role permissions", "Cloud access", "Offline mobile mode",
];

const outcomes = [
  { t: "Fewer missed shifts", d: "Coverage gaps and no-shows surface in real time." },
  { t: "More accurate attendance", d: "GPS and geofence verification replaces guesswork." },
  { t: "Faster incident response", d: "Reports and SOS reach managers the moment they happen." },
  { t: "Cleaner payroll records", d: "Verified hours reduce disputes and correction cycles." },
];

const security = [
  "Role-based access", "Admin permissions", "Manager permissions",
  "Employee access", "Secure cloud platform", "Privacy controls",
  "Account-level data separation", "Audit-friendly reporting",
];

const faqs = [
  { q: "What type of businesses can use MakeMyOps?", a: "MakeMyOps suits UK businesses with roughly 20 to 500 employees managing mobile, shift-based or multi-site teams — including security, cleaning, facilities management, construction and staffing." },
  { q: "Can MakeMyOps manage multiple sites?", a: "Yes. Every employee, shift, task and record can be organised by client site or location, with dedicated dashboards per site." },
  { q: "Does MakeMyOps include a mobile employee app?", a: "Yes. Workers get a mobile app for viewing shifts, GPS check-ins, incident reports, SOS alerts, documents and offline actions." },
  { q: "Can employees check in using GPS?", a: "Yes. Employees check in and out via GPS, with a timestamped record attached to each shift." },
  { q: "Does MakeMyOps support geofencing?", a: "Yes. You can define a geofence around each site so check-ins are verified only when workers are physically on location." },
  { q: "Can managers create and update shifts?", a: "Yes. Managers can build, duplicate and reassign shifts in the schedule and command centre." },
  { q: "Can MakeMyOps support payroll and timesheets?", a: "MakeMyOps prepares verified timesheets from actual worked hours, ready to export or hand to your payroll process." },
  { q: "Can employees report incidents from the app?", a: "Yes. Workers can log incidents with notes, photos and severity, and trigger SOS alerts if needed." },
  { q: "Does the app work with weak internet connectivity?", a: "The mobile app queues actions offline and syncs when a signal returns." },
  { q: "Can different managers have different permissions?", a: "Yes. Role-based access lets you scope what each admin, manager, supervisor or worker can see and do." },
  { q: "Can MakeMyOps be customised for our industry?", a: "The platform is built for mobile, shift-based workforces and is being tailored for security, cleaning, facilities, construction and staffing." },
  { q: "How do we book a demonstration?", a: "Fill in the demo form on this page or call 07990 383874 and our team will arrange a personalised walkthrough." },
];

/* ================= PAGE ================= */

function LandingPage() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const tab = tabs.find((t) => t.id === activeTab)!;

  return (
    <div id="top" className="bg-white text-navy-deep">
      <Header />
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-navy-deep text-white">
          <div className="absolute inset-0 circuit-glow pointer-events-none" />
          <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
          <div className="relative mx-auto max-w-[1280px] px-5 md:px-8 pt-16 pb-32 md:pt-24 md:pb-40 lg:pb-48">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-cyan mb-6">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse" />
                  Workforce Management Platform · UK
                </div>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight">
                  Manage People, Shifts and Sites from{" "}
                  <span className="bg-gradient-to-r from-cyan to-sky bg-clip-text text-transparent">
                    One Powerful Platform
                  </span>
                </h1>
                <p className="mt-6 text-lg text-white/75 max-w-xl">
                  MakeMyOps helps multi-site businesses schedule staff, verify attendance, manage client
                  locations, monitor live operations and prepare accurate timesheets — all from one platform.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href={MAKEMYOPS_CALENDAR_URL} variant="primary">Book a Free Demo</Button>
                  <Button href="https://link.zaamaitech.com/widget/form/HRe4ta90JgMkI0gvLZkA" variant="secondary" target="_self">View Platform Details</Button>
                </div>
                <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
                  <li className="flex items-center gap-2"><Tick /> No complicated setup</li>
                  <li className="flex items-center gap-2"><Tick /> Built for mobile & multi-site teams</li>
                  <li className="flex items-center gap-2"><Tick /> UK-based support</li>
                </ul>
              </div>

              <div className="relative mt-6 lg:mt-0">
                <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none pt-10 pb-24 sm:pb-28 lg:pt-8 lg:pb-16 lg:pl-14 lg:pr-6">
                  <CommandCentreMock />
                  <div className="hidden sm:block absolute -bottom-6 -left-2 sm:-left-4 lg:-left-6 origin-bottom-left scale-[0.55] sm:scale-[0.6] lg:scale-[0.65]">
                    <MobileAppMock variant="checkin" />
                  </div>

                  <div className="hidden lg:block absolute -top-2 -right-2 rotate-3">
                    <div className="rounded-xl bg-white/95 text-navy-deep p-3 shadow-xl w-56">
                      <div className="text-[10px] font-semibold uppercase tracking-widest text-blue">Shift Alert</div>
                      <div className="text-xs font-semibold mt-1">Sophie Taylor — 4 mins late</div>
                      <div className="text-[11px] text-muted-foreground mt-0.5">Central London Office</div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </section>

        {/* PROBLEM */}
        <section id="platform" className="bg-paper">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <SectionHeading
              eyebrow="The Problem"
              title="Still Managing Your Workforce Through Spreadsheets and WhatsApp?"
              subtitle="Disconnected tools cost time, money and accountability. MakeMyOps brings your entire workforce operation into one connected system."
            />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {problems.map((p) => (
                <div key={p.t} className="rounded-xl bg-white border border-border p-4 hover:border-blue/30 hover:shadow-sm transition">
                  <div className="h-8 w-8 rounded-lg bg-blue/10 text-blue flex items-center justify-center mb-3">
                    <p.Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </div>
                  <div className="font-semibold text-sm">{p.t}</div>
                  <div className="text-xs text-muted-foreground mt-1">{p.d}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CORE BENEFITS */}
        <section className="bg-white">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <SectionHeading
              eyebrow="Core Benefits"
              title="Everything You Need to Run a Mobile Workforce"
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {benefits.map((b, i) => (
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

        {/* PRODUCT SHOWCASE (TABS) */}
        <section id="features" className="bg-navy-deep text-white">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <SectionHeading
              invert
              eyebrow="Product Showcase"
              title="One Platform for Managers and Mobile Teams"
              subtitle="Switch between core workflows to see how MakeMyOps connects your operation."
            />
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  aria-pressed={activeTab === t.id}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
                    activeTab === t.id
                      ? "bg-cyan text-navy-deep"
                      : "bg-white/5 text-white/75 border border-white/10 hover:bg-white/10"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="grid lg:grid-cols-5 gap-8 items-center">
              <div className="lg:col-span-2">
                <h3 className="font-display font-extrabold text-2xl md:text-3xl">{tab.label}</h3>
                <p className="mt-3 text-white/70">{tab.copy}</p>
                <ul className="mt-5 space-y-2">
                  {tab.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-white/85">
                      <Tick /> {b}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-3">
                <tab.Mock />
              </div>
            </div>
          </div>
        </section>

        {/* MANAGER EXPERIENCE */}
        <section className="bg-paper">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <SectionHeading
              eyebrow="Manager Experience"
              title="Complete Visibility from One Dashboard"
              subtitle="Active workforce, live site status, shift coverage, incidents, SOS, payroll runs and reports — in a single command centre."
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

        {/* MOBILE EMPLOYEE EXPERIENCE */}
        <section id="mobile" className="bg-navy text-white overflow-hidden">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <SectionHeading
              invert
              eyebrow="Mobile Employee App"
              title="Give Every Employee the Tools They Need"
              subtitle="Workers complete essential actions from their phone; managers get real-time updates back."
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

        {/* HOW IT WORKS */}
        <section id="how" className="bg-white">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <SectionHeading
              eyebrow="How It Works"
              title="Get Started in Four Simple Steps"
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 relative">
              {steps.map((s, i) => (
                <div key={s.n} className="relative rounded-2xl border border-border p-6 bg-white">
                  <div className="font-mono text-xs text-blue mb-2">STEP {s.n}</div>
                  <h3 className="font-display font-bold text-lg">{s.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 h-px w-6 bg-blue/40" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INDUSTRIES */}
        <section id="industries" className="bg-paper">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <SectionHeading
              eyebrow="Industries"
              title="Built for Multi-Site and Shift-Based Businesses"
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {industries.map((i) => (
                <Link
                  key={i.t}
                  to={i.href}
                  className="group rounded-2xl bg-white border border-border p-6 flex flex-col hover:shadow-xl hover:border-blue/30 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
                >
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-navy to-blue text-white flex items-center justify-center mb-4">
                    <IndustryIcon name={i.t} />
                  </div>
                  <h3 className="font-display font-bold text-xl">{i.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground flex-1">{i.d}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue group-hover:gap-2 transition-all">
                    Explore Solution →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURE GRID */}
        <section className="bg-white">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <SectionHeading
              eyebrow="Everything Included"
              title="A Complete Workforce Operations Platform"
            />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {featureGrid.map((f) => (
                <div key={f} className="rounded-lg border border-border px-4 py-3.5 text-sm font-semibold flex items-center gap-2 hover:border-cyan hover:bg-cyan/5 transition">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                  {f}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OUTCOMES */}
        <section className="bg-navy-deep text-white">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <SectionHeading
              invert
              eyebrow="Business Outcomes"
              title="Reduce Admin. Improve Accountability. Protect Profitability."
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {outcomes.map((o) => (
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

        {/* SECURITY */}
        <section className="bg-paper">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <SectionHeading
              eyebrow="Security & Access"
              title="Secure Access for Every Role"
              subtitle="Role-based permissions and account-level separation keep the right people in the right places."
            />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
              {security.map((s) => (
                <div key={s} className="rounded-xl bg-white border border-border px-4 py-4 text-sm font-semibold">
                  <Tick className="text-blue mr-1.5 inline" /> {s}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA BAND */}
        <section className="bg-gradient-to-br from-navy via-blue to-navy-deep text-white">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-16 md:py-20 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold max-w-3xl mx-auto">
              See How MakeMyOps Could Transform Your Workforce Operations
            </h2>
            <p className="mt-4 text-white/80 max-w-2xl mx-auto">
              Book a personalised demonstration and see how MakeMyOps can support your teams, sites, schedules and daily operations.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button href={MAKEMYOPS_CALENDAR_URL} variant="gold">Book a Free Demo</Button>
              <Button href="tel:07990383874" variant="secondary">Call 07990 383874</Button>
            </div>
          </div>
        </section>

        {/* DEMO FORM */}
        <section id="demo-form" className="bg-navy-deep text-white scroll-mt-24">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <div className="grid lg:grid-cols-5 gap-12 items-start">
              <div className="lg:col-span-2 lg:sticky lg:top-28">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan mb-3">Request a Demo</div>
                <h2 className="font-display text-3xl md:text-4xl font-extrabold">Talk to the MakeMyOps team</h2>
                <p className="mt-4 text-white/70">
                  Tell us about your workforce and we'll run a personalised walkthrough tailored to your industry, team size and operating model.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-white/85">
                  <li className="flex items-center gap-2"><Tick /> Free 30-minute demo</li>
                  <li className="flex items-center gap-2"><Tick /> UK-based product specialist</li>
                  <li className="flex items-center gap-2"><Tick /> No obligation, no hard sell</li>
                </ul>
                <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-4 text-sm">
                  <div className="text-white/60 text-xs">Prefer to talk?</div>
                  <a href="tel:07990383874" className="font-display font-bold text-2xl text-white hover:text-cyan">
                    07990 383874
                  </a>
                </div>
              </div>
              <div className="lg:col-span-3">
                <MakeMyOpsDemoFormEmbed />
              </div>
            </div>
          </div>
        </section>

        {/* FAQS */}
        <section id="faqs" className="bg-white">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <SectionHeading eyebrow="FAQs" title="Frequently Asked Questions" />
            <div className="max-w-3xl mx-auto divide-y divide-border rounded-2xl border border-border bg-white">
              {faqs.map((f, i) => (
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
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor"><path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </span>
      </button>
      {open && <div className="px-5 pb-5 text-sm text-muted-foreground">{a}</div>}
    </div>
  );
}

function IndustryIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    Security: <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />,
    "Commercial Cleaning": <path d="M6 4h12l-1 6H7L6 4zM8 10v9m8-9v9M5 20h14" />,
    "Facilities Management": <path d="M4 20V10l8-6 8 6v10H4zM10 20v-6h4v6" />,
    Construction: <path d="M4 20l3-11h10l3 11H4zM9 9V5h6v4" />,
    "Staffing Agencies": <path d="M8 10a3 3 0 100-6 3 3 0 000 6zM16 12a3 3 0 100-6 3 3 0 000 6zM3 20c0-3.3 2.7-6 5-6s5 2.7 5 6M13 20c0-3.3 2.7-6 5-6s3 2.7 3 6" />,
  };
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}
