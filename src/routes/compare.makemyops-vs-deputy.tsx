import { createFileRoute, Link } from "@tanstack/react-router";
import { Header, Footer } from "@/components/makemyops/Chrome";
import { Button } from "@/components/makemyops/ui";
import { Check, X, MapPin, PhoneCall, ShieldCheck, PoundSterling, Users, ClipboardList } from "lucide-react";

const path = "/compare/makemyops-vs-deputy";
const canonical = `https://makemyops.zaamaitech.com${path}`;
const title = "MakeMyOps vs Deputy — UK Workforce Management Compared (2026)";
const description =
  "MakeMyOps vs Deputy for UK multi-site operations: geofenced GPS check-ins, site-based scheduling, incident reporting and UK-based support compared side-by-side.";
const ogImage = "https://makemyops.zaamaitech.com/makemyops-icon-1024.png";

const CALENDAR_URL =
  "https://link.zaamaitech.com/widget/booking/GQwx3C7B0ETYHU3pTHMj?backgroundColor=%23ffffff&primaryColor=%230F1C29FF&buttonText=Schedule+Meeting&showCalendarTitle=true&showCalendarDescription=true&showCalendarDetails=true&default=false";
const FORM_URL = "https://link.zaamaitech.com/widget/form/HRe4ta90JgMkI0gvLZkA";

type Row = { feature: string; makemyops: string | true; deputy: string | true | false; note?: string };

const rows: Row[] = [
  { feature: "Geofenced GPS check-in tied to client site", makemyops: "Built-in, per-site radius", deputy: "Basic GPS at clock-in only" },
  { feature: "Client site & location management", makemyops: "First-class: sites, contacts, contracts", deputy: "Workplace/area only" },
  { feature: "Shift patterns for multi-site rotations", makemyops: "Purpose-built for guards, cleaners, engineers", deputy: "Retail/hospitality rota model" },
  { feature: "Incident & patrol reporting", makemyops: "In-app forms with photos & timestamps", deputy: false },
  { feature: "Live operations dashboard (late / no-show)", makemyops: "Real-time alerts to managers", deputy: "Basic attendance view" },
  { feature: "UK-based human support", makemyops: "Direct line: 07990 383874", deputy: "Global ticket queue" },
  { feature: "PAYE-ready timesheet exports", makemyops: "CSV / Sage / Xero friendly", deputy: "Payroll integrations (add-ons)" },
  { feature: "Pricing model", makemyops: "Transparent UK pricing, no per-seat surprises", deputy: "Per-user, plan-tiered features" },
  { feature: "Setup with your account manager", makemyops: "Guided onboarding included", deputy: "Self-serve with paid onboarding" },
];

const differentiators = [
  { Icon: MapPin, title: "Geofenced GPS check-ins per site", body: "Every client location has its own radius. Staff can only clock on when physically on-site — no ‘close enough’ fudging." },
  { Icon: ShieldCheck, title: "Built for guards, cleaners & engineers", body: "MakeMyOps is designed for people who work across many client sites — not a shift rota for one shop floor." },
  { Icon: PhoneCall, title: "UK-based support, real humans", body: "Talk to the team in Stoke-on-Trent on 07990 383874 — not a global queue in another time zone." },
  { Icon: PoundSterling, title: "Transparent UK pricing", body: "No hidden per-seat jumps to unlock features you already need. One clear price for UK operators." },
  { Icon: Users, title: "Multi-site management from day one", body: "Sites, clients, contracts and staff are the model. You don't have to bend a retail rota into a security contract." },
  { Icon: ClipboardList, title: "Incident & patrol reporting built in", body: "Photos, timestamps and forms captured from the mobile app — no separate reporting tool to buy or bolt on." },
];

const faqs = [
  {
    q: "Is MakeMyOps a direct alternative to Deputy in the UK?",
    a: "Yes — MakeMyOps covers the same core scheduling, attendance and timesheet needs, but is purpose-built for UK multi-site operators such as security firms, contract cleaners, facilities contractors, construction subcontractors and staffing agencies.",
  },
  {
    q: "How is MakeMyOps different from Deputy for security and cleaning contractors?",
    a: "Deputy was designed for retail and hospitality rotas at a single workplace. MakeMyOps is designed around client sites, contracts, patrols and incident reporting — with geofenced GPS check-ins tied to each site.",
  },
  {
    q: "Do you offer UK-based support?",
    a: "Yes. Our team is based in Stoke-on-Trent. You can reach us directly on 07990 383874 or at info@zaamaitech.com — no ticket queue.",
  },
  {
    q: "Can I switch from Deputy to MakeMyOps?",
    a: "Yes. We help you migrate staff, sites and shift patterns during onboarding. Book a free demo and we will map your current Deputy setup to MakeMyOps before you commit.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "MakeMyOps",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, iOS, Android",
  offers: { "@type": "Offer", priceCurrency: "GBP" },
  description,
  url: canonical,
};

export const Route = createFileRoute("/compare/makemyops-vs-deputy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical },
      { property: "og:image", content: ogImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImage },
    ],
    links: [{ rel: "canonical", href: canonical }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(productJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(faqJsonLd) },
    ],
  }),
  component: ComparePage,
});

function Cell({ value }: { value: string | true | false }) {
  if (value === true) return <Check className="h-5 w-5 text-cyan" aria-label="Yes" />;
  if (value === false) return <X className="h-5 w-5 text-white/30" aria-label="No" />;
  return <span className="text-sm text-white/85">{value}</span>;
}

function ComparePage() {
  return (
    <div className="bg-white text-navy-deep">
      <Header />
      <main>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="bg-navy-deep text-white/60 text-xs">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-3 flex gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white/80">Compare</span>
            <span>/</span>
            <span className="text-white">MakeMyOps vs Deputy</span>
          </div>
        </nav>

        {/* Hero */}
        <section className="relative overflow-hidden bg-navy-deep text-white">
          <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
          <div className="relative mx-auto max-w-[1280px] px-5 md:px-8 pt-16 pb-20 md:pt-24 md:pb-24">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-cyan mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse" />
                Comparison Guide · UK 2026
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight">
                MakeMyOps vs Deputy: Which Workforce Platform is Right for UK Multi-Site Teams?
              </h1>
              <p className="mt-6 text-lg text-white/75">
                Deputy is a well-known rota tool built around retail and hospitality shifts. MakeMyOps is built for UK
                operators managing staff across many client sites — with geofenced GPS check-ins, incident reporting
                and UK-based support included as standard.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={CALENDAR_URL} variant="primary">Book a Free Demo</Button>
                <Button href={FORM_URL} variant="secondary" target="_self">View Platform Details</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Summary card */}
        <section className="bg-paper">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-16 md:py-20">
            <div className="grid md:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-cyan/40 bg-white p-6 shadow-sm">
                <div className="text-[10px] font-semibold uppercase tracking-widest text-blue">MakeMyOps</div>
                <div className="mt-1 text-xl font-bold">Purpose-built for UK multi-site operations</div>
                <ul className="mt-4 space-y-2 text-sm text-navy-deep/80">
                  <li className="flex gap-2"><Check className="h-4 w-4 mt-0.5 text-cyan shrink-0" /> Geofenced GPS check-ins per client site</li>
                  <li className="flex gap-2"><Check className="h-4 w-4 mt-0.5 text-cyan shrink-0" /> Sites, contracts and patrols as first-class objects</li>
                  <li className="flex gap-2"><Check className="h-4 w-4 mt-0.5 text-cyan shrink-0" /> Incident reporting with photos in the mobile app</li>
                  <li className="flex gap-2"><Check className="h-4 w-4 mt-0.5 text-cyan shrink-0" /> UK-based support — real humans on 07990 383874</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-border bg-white p-6">
                <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Deputy</div>
                <div className="mt-1 text-xl font-bold">Rota tool built for retail & hospitality</div>
                <ul className="mt-4 space-y-2 text-sm text-navy-deep/80">
                  <li className="flex gap-2"><Check className="h-4 w-4 mt-0.5 text-navy-deep/40 shrink-0" /> Strong shift-rota UX for a single workplace</li>
                  <li className="flex gap-2"><Check className="h-4 w-4 mt-0.5 text-navy-deep/40 shrink-0" /> Broad payroll integrations (add-ons)</li>
                  <li className="flex gap-2"><X className="h-4 w-4 mt-0.5 text-navy-deep/30 shrink-0" /> Limited site-based scheduling for contractors</li>
                  <li className="flex gap-2"><X className="h-4 w-4 mt-0.5 text-navy-deep/30 shrink-0" /> No built-in incident / patrol reporting</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Feature comparison table */}
        <section className="bg-navy-deep text-white">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <div className="max-w-3xl">
              <div className="text-[10px] font-semibold uppercase tracking-widest text-cyan">Feature Comparison</div>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-extrabold">MakeMyOps vs Deputy at a glance</h2>
              <p className="mt-3 text-white/70">
                A head-to-head look at the capabilities UK operators tell us matter most — accurate on-site attendance,
                real accountability across multiple contracts, and support you can actually reach.
              </p>
            </div>

            <div className="mt-10 overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full text-left min-w-[720px]">
                <thead className="bg-white/5 text-xs uppercase tracking-widest text-white/60">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Capability</th>
                    <th className="px-5 py-4 font-semibold text-cyan">MakeMyOps</th>
                    <th className="px-5 py-4 font-semibold">Deputy</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.feature} className="border-t border-white/10">
                      <td className="px-5 py-4 text-sm font-medium">{r.feature}</td>
                      <td className="px-5 py-4"><Cell value={r.makemyops} /></td>
                      <td className="px-5 py-4"><Cell value={r.deputy} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-white/40">
              Comparison based on publicly available Deputy documentation as of 2026. Deputy is a trademark of its
              respective owner and is not affiliated with MakeMyOps or Zaam AI Tech Global Solutions.
            </p>
          </div>
        </section>

        {/* Why MakeMyOps wins for UK multi-site */}
        <section className="bg-white">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <div className="max-w-3xl">
              <div className="text-[10px] font-semibold uppercase tracking-widest text-blue">Why UK operators choose MakeMyOps</div>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-extrabold">
                Six reasons UK multi-site teams pick MakeMyOps over Deputy
              </h2>
            </div>
            <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {differentiators.map(({ Icon, title, body }) => (
                <div key={title} className="rounded-2xl border border-border bg-white p-6 hover:border-cyan hover:shadow-lg transition">
                  <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-blue to-cyan text-white flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-4 font-semibold">{title}</div>
                  <p className="mt-2 text-sm text-muted-foreground">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-paper">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-16 md:py-20">
            <div className="rounded-2xl bg-gradient-to-br from-navy-deep to-blue text-white p-8 md:p-12 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
              <div className="flex-1">
                <h2 className="font-display text-2xl md:text-3xl font-extrabold">
                  See MakeMyOps next to your current Deputy setup
                </h2>
                <p className="mt-3 text-white/80">
                  Book a free 20-minute demo. We'll map your existing rotas, sites and staff into MakeMyOps so you can
                  see the difference on your own operation — not a canned example.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button href={CALENDAR_URL} variant="primary">Book a Free Demo</Button>
                <Button href="tel:07990383874" variant="secondary">Call 07990 383874</Button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-white">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-20 md:py-24">
            <div className="max-w-3xl">
              <div className="text-[10px] font-semibold uppercase tracking-widest text-blue">FAQs</div>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-extrabold">MakeMyOps vs Deputy — common questions</h2>
            </div>
            <div className="mt-8 divide-y divide-border rounded-2xl border border-border">
              {faqs.map((f) => (
                <details key={f.q} className="group p-6">
                  <summary className="cursor-pointer list-none flex items-start justify-between gap-4">
                    <span className="font-semibold">{f.q}</span>
                    <span className="text-cyan text-xl leading-none group-open:rotate-45 transition">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
