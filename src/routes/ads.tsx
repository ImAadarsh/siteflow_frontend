import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import { createFileRoute, Link } from "@tanstack/react-router";
import { INDUSTRIES, FORMATS, TEMPLATES, type IndustryKey } from "@/components/ads/config";
import { TEMPLATE_MAP } from "@/components/ads/templates";
import { SECURITY_CONCEPTS, SecurityAd } from "@/components/ads/security-concepts";
import { CLEANING_CONCEPTS, CleaningAd } from "@/components/ads/cleaning-concepts";
import { CONSTRUCTION_CARDS, ConstructionCarouselCard } from "@/components/ads/construction-carousel";
import { FACILITIES_CARDS, FacilitiesCarouselCard } from "@/components/ads/facilities-carousel";
import { STAFFING_CARDS, StaffingCarouselCard } from "@/components/ads/staffing-carousel";


export const Route = createFileRoute("/ads")({
  head: () => ({
    meta: [
      { title: "MakeMyOps Ad Creative System (Internal)" },
      { name: "description", content: "Internal preview & export gallery for MakeMyOps paid advertising creatives." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdsGallery,
});

function filename(industry: string, template: string, w: number, h: number) {
  return `makemyops-${industry}-${template}-${w}x${h}.png`;
}

function AdCard({
  industryKey,
  templateKey,
  formatKey,
}: {
  industryKey: IndustryKey;
  templateKey: keyof typeof TEMPLATE_MAP;
  formatKey: (typeof FORMATS)[number]["key"];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const industry = INDUSTRIES.find((i) => i.key === industryKey)!;
  const fmt = FORMATS.find((f) => f.key === formatKey)!;
  const tpl = TEMPLATES.find((t) => t.key === templateKey)!;
  const Comp = TEMPLATE_MAP[templateKey];
  const previewScale = Math.min(360 / fmt.w, 480 / fmt.h);
  const fname = filename(industry.slug, tpl.slug, fmt.w, fmt.h);

  const download = async (open = false) => {
    if (!ref.current) return;
    setBusy(true);
    try {
      const dataUrl = await toPng(ref.current, {
        width: fmt.w,
        height: fmt.h,
        pixelRatio: 1,
        cacheBust: true,
        style: { transform: "none" },
      });
      if (open) {
        const w = window.open();
        if (w) w.document.write(`<img src="${dataUrl}" style="max-width:100%"/>`);
      } else {
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = fname;
        a.click();
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="font-semibold text-slate-700">{fmt.label}</span>
        <span className="font-mono text-slate-500">{fmt.w}×{fmt.h}</span>
      </div>
      <div
        className="relative mx-auto overflow-hidden rounded-md border border-slate-200 bg-slate-50"
        style={{ width: fmt.w * previewScale, height: fmt.h * previewScale }}
      >
        {/* Off-screen full-size render for export */}
        <div
          ref={ref}
          style={{
            width: fmt.w,
            height: fmt.h,
            transform: `scale(${previewScale})`,
            transformOrigin: "top left",
          }}
        >
          <Comp industry={industry} format={formatKey} w={fmt.w} h={fmt.h} />
        </div>
      </div>
      <div className="mt-3 truncate font-mono text-[11px] text-slate-500" title={fname}>{fname}</div>
      <div className="mt-2 flex gap-2">
        <button
          onClick={() => download(false)}
          disabled={busy}
          className="flex-1 rounded-md bg-[#05122E] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0B1B3A] disabled:opacity-60"
        >
          {busy ? "Rendering…" : "Download PNG"}
        </button>
        <button
          onClick={() => download(true)}
          disabled={busy}
          className="rounded-md border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          Full size
        </button>
      </div>
    </div>
  );
}

function SecurityAdCard({
  conceptSlug,
  formatKey,
}: {
  conceptSlug: string;
  formatKey: (typeof FORMATS)[number]["key"];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const concept = SECURITY_CONCEPTS.find((c) => c.slug === conceptSlug)!;
  const fmt = FORMATS.find((f) => f.key === formatKey)!;
  const previewScale = Math.min(360 / fmt.w, 480 / fmt.h);
  const fname = `makemyops-security-${concept.slug}-${fmt.w}x${fmt.h}.png`;

  const download = async (open = false) => {
    if (!ref.current) return;
    setBusy(true);
    try {
      const dataUrl = await toPng(ref.current, {
        width: fmt.w,
        height: fmt.h,
        pixelRatio: 1,
        cacheBust: true,
        style: { transform: "none" },
      });
      if (open) {
        const w = window.open();
        if (w) w.document.write(`<img src="${dataUrl}" style="max-width:100%"/>`);
      } else {
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = fname;
        a.click();
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="font-semibold text-slate-700">{fmt.label}</span>
        <span className="font-mono text-slate-500">{fmt.w}×{fmt.h}</span>
      </div>
      <div
        className="relative mx-auto overflow-hidden rounded-md border border-slate-200 bg-slate-50"
        style={{ width: fmt.w * previewScale, height: fmt.h * previewScale }}
      >
        <div
          ref={ref}
          style={{
            width: fmt.w,
            height: fmt.h,
            transform: `scale(${previewScale})`,
            transformOrigin: "top left",
          }}
        >
          <SecurityAd concept={concept} format={fmt.key} w={fmt.w} h={fmt.h} />
        </div>
      </div>
      <div className="mt-3 truncate font-mono text-[11px] text-slate-500" title={fname}>{fname}</div>
      <div className="mt-2 flex gap-2">
        <button
          onClick={() => download(false)}
          disabled={busy}
          className="flex-1 rounded-md bg-[#05122E] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0B1B3A] disabled:opacity-60"
        >
          {busy ? "Rendering…" : "Download PNG"}
        </button>
        <button
          onClick={() => download(true)}
          disabled={busy}
          className="rounded-md border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          Full size
        </button>
      </div>
    </div>
  );
}

function CleaningAdCard({
  conceptSlug,
  formatKey,
}: {
  conceptSlug: string;
  formatKey: (typeof FORMATS)[number]["key"];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const concept = CLEANING_CONCEPTS.find((c) => c.slug === conceptSlug)!;
  const fmt = FORMATS.find((f) => f.key === formatKey)!;
  const previewScale = Math.min(360 / fmt.w, 480 / fmt.h);
  const fname = `makemyops-cleaning-${concept.slug}-${fmt.w}x${fmt.h}.png`;

  const download = async (open = false) => {
    if (!ref.current) return;
    setBusy(true);
    try {
      const dataUrl = await toPng(ref.current, {
        width: fmt.w,
        height: fmt.h,
        pixelRatio: 1,
        cacheBust: true,
        style: { transform: "none" },
      });
      if (open) {
        const w = window.open();
        if (w) w.document.write(`<img src="${dataUrl}" style="max-width:100%"/>`);
      } else {
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = fname;
        a.click();
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="font-semibold text-slate-700">{fmt.label}</span>
        <span className="font-mono text-slate-500">{fmt.w}×{fmt.h}</span>
      </div>
      <div
        className="relative mx-auto overflow-hidden rounded-md border border-slate-200 bg-slate-50"
        style={{ width: fmt.w * previewScale, height: fmt.h * previewScale }}
      >
        <div
          ref={ref}
          style={{
            width: fmt.w,
            height: fmt.h,
            transform: `scale(${previewScale})`,
            transformOrigin: "top left",
          }}
        >
          <CleaningAd concept={concept} format={fmt.key} w={fmt.w} h={fmt.h} />
        </div>
      </div>
      <div className="mt-3 truncate font-mono text-[11px] text-slate-500" title={fname}>{fname}</div>
      <div className="mt-2 flex gap-2">
        <button
          onClick={() => download(false)}
          disabled={busy}
          className="flex-1 rounded-md bg-[#05122E] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0B1B3A] disabled:opacity-60"
        >
          {busy ? "Rendering…" : "Download PNG"}
        </button>
        <button
          onClick={() => download(true)}
          disabled={busy}
          className="rounded-md border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          Full size
        </button>
      </div>
    </div>
  );
}
function ConstructionCarouselCardPreview({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const card = CONSTRUCTION_CARDS.find((c) => c.slug === slug)!;
  const w = 1080;
  const h = 1080;
  const previewScale = 360 / w;
  const fname = `makemyops-construction-carousel-${card.slug}-${w}x${h}.png`;

  const download = async (open = false) => {
    if (!ref.current) return;
    setBusy(true);
    try {
      const dataUrl = await toPng(ref.current, {
        width: w,
        height: h,
        pixelRatio: 1,
        cacheBust: true,
        style: { transform: "none" },
      });
      if (open) {
        const win = window.open();
        if (win) win.document.write(`<img src="${dataUrl}" style="max-width:100%"/>`);
      } else {
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = fname;
        a.click();
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="font-semibold text-slate-700">Card {card.index} / 6 · {card.name}</span>
        <span className="font-mono text-slate-500">{w}×{h}</span>
      </div>
      <div
        className="relative mx-auto overflow-hidden rounded-md border border-slate-200 bg-slate-50"
        style={{ width: w * previewScale, height: h * previewScale }}
      >
        <div
          ref={ref}
          style={{
            width: w,
            height: h,
            transform: `scale(${previewScale})`,
            transformOrigin: "top left",
          }}
        >
          <ConstructionCarouselCard card={card} w={w} h={h} />
        </div>
      </div>
      <div className="mt-3 truncate font-mono text-[11px] text-slate-500" title={fname}>{fname}</div>
      <div className="mt-2 flex gap-2">
        <button
          onClick={() => download(false)}
          disabled={busy}
          className="flex-1 rounded-md bg-[#05122E] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0B1B3A] disabled:opacity-60"
        >
          {busy ? "Rendering…" : "Download PNG"}
        </button>
        <button
          onClick={() => download(true)}
          disabled={busy}
          className="rounded-md border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          Full size
        </button>
      </div>
    </div>
  );
}

function FacilitiesCarouselCardPreview({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const card = FACILITIES_CARDS.find((c) => c.slug === slug)!;
  const w = 1080;
  const h = 1080;
  const previewScale = 360 / w;
  const fname = `makemyops-facilities-carousel-${card.slug}-${w}x${h}.png`;

  const download = async (open = false) => {
    if (!ref.current) return;
    setBusy(true);
    try {
      const dataUrl = await toPng(ref.current, {
        width: w,
        height: h,
        pixelRatio: 1,
        cacheBust: true,
        style: { transform: "none" },
      });
      if (open) {
        const win = window.open();
        if (win) win.document.write(`<img src="${dataUrl}" style="max-width:100%"/>`);
      } else {
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = fname;
        a.click();
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="font-semibold text-slate-700">Card {card.index} / 6 · {card.name}</span>
        <span className="font-mono text-slate-500">{w}×{h}</span>
      </div>
      <div
        className="relative mx-auto overflow-hidden rounded-md border border-slate-200 bg-slate-50"
        style={{ width: w * previewScale, height: h * previewScale }}
      >
        <div
          ref={ref}
          style={{
            width: w,
            height: h,
            transform: `scale(${previewScale})`,
            transformOrigin: "top left",
          }}
        >
          <FacilitiesCarouselCard card={card} w={w} h={h} />
        </div>
      </div>
      <div className="mt-3 truncate font-mono text-[11px] text-slate-500" title={fname}>{fname}</div>
      <div className="mt-2 flex gap-2">
        <button
          onClick={() => download(false)}
          disabled={busy}
          className="flex-1 rounded-md bg-[#05122E] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0B1B3A] disabled:opacity-60"
        >
          {busy ? "Rendering…" : "Download PNG"}
        </button>
        <button
          onClick={() => download(true)}
          disabled={busy}
          className="rounded-md border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          Full size
        </button>
      </div>
    </div>
  );
}

function StaffingCarouselCardPreview({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const card = STAFFING_CARDS.find((c) => c.slug === slug)!;
  const w = 1080;
  const h = 1080;
  const previewScale = 360 / w;
  const fname = `makemyops-staffing-carousel-${card.slug}-${w}x${h}.png`;

  const download = async (open = false) => {
    if (!ref.current) return;
    setBusy(true);
    try {
      const dataUrl = await toPng(ref.current, {
        width: w,
        height: h,
        pixelRatio: 1,
        cacheBust: true,
        style: { transform: "none" },
      });
      if (open) {
        const win = window.open();
        if (win) win.document.write(`<img src="${dataUrl}" style="max-width:100%"/>`);
      } else {
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = fname;
        a.click();
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="font-semibold text-slate-700">Card {card.index} / 6 · {card.name}</span>
        <span className="font-mono text-slate-500">{w}×{h}</span>
      </div>
      <div
        className="relative mx-auto overflow-hidden rounded-md border border-slate-200 bg-slate-50"
        style={{ width: w * previewScale, height: h * previewScale }}
      >
        <div
          ref={ref}
          style={{
            width: w,
            height: h,
            transform: `scale(${previewScale})`,
            transformOrigin: "top left",
          }}
        >
          <StaffingCarouselCard card={card} w={w} h={h} />
        </div>
      </div>
      <div className="mt-3 truncate font-mono text-[11px] text-slate-500" title={fname}>{fname}</div>
      <div className="mt-2 flex gap-2">
        <button
          onClick={() => download(false)}
          disabled={busy}
          className="flex-1 rounded-md bg-[#05122E] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0B1B3A] disabled:opacity-60"
        >
          {busy ? "Rendering…" : "Download PNG"}
        </button>
        <button
          onClick={() => download(true)}
          disabled={busy}
          className="rounded-md border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          Full size
        </button>
      </div>
    </div>
  );
}






function AdsGallery() {
  const [industry, setIndustry] = useState<IndustryKey>("master");
  const [tpl, setTpl] = useState<keyof typeof TEMPLATE_MAP | "all">("all");
  const templates = tpl === "all" ? TEMPLATES : TEMPLATES.filter((t) => t.key === tpl);

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-[1400px] px-6 py-6">
          <div className="flex items-center gap-3">
            <img src="/makemyops-icon-transparent.svg" alt="" className="h-9 w-9" />
            <div>
              <h1 className="text-xl font-extrabold text-[#05122E]">MakeMyOps Ad Creative System</h1>
              <p className="text-xs text-slate-500">
                Internal preview & export gallery · 6 reusable templates × 4 export sizes ·
                Not indexed · <span className="font-semibold">/ads</span>
              </p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-4">
            <label className="text-sm">
              <span className="mr-2 font-semibold text-slate-700">Industry preset:</span>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value as IndustryKey)}
                className="rounded-md border border-slate-300 px-3 py-2 text-sm"
              >
                {INDUSTRIES.map((i) => (
                  <option key={i.key} value={i.key}>{i.label}</option>
                ))}
              </select>
            </label>
            <label className="text-sm">
              <span className="mr-2 font-semibold text-slate-700">Template:</span>
              <select
                value={tpl}
                onChange={(e) => setTpl(e.target.value as typeof tpl)}
                className="rounded-md border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="all">All 6 templates</option>
                {TEMPLATES.map((t) => (
                  <option key={t.key} value={t.key}>{t.label}</option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] px-6 py-8">
        <section className="mb-12 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#05122E]">Security Guarding — Static Ad Concepts (24 files)</h2>
              <p className="text-xs text-slate-500">Six approved concepts × four export sizes. Each row exports a separate PNG.</p>
            </div>
            <Link to="/ads" className="font-mono text-xs text-slate-500 underline">/ads</Link>
          </div>
          <div className="space-y-8">
            {SECURITY_CONCEPTS.map((c) => (
              <div key={c.slug}>
                <div className="mb-3 flex items-baseline justify-between">
                  <h3 className="text-base font-bold text-[#05122E]">{c.name}</h3>
                  <span className="font-mono text-[11px] text-slate-500">makemyops-security-{c.slug}-[size].png</span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {FORMATS.map((f) => (
                    <SecurityAdCard key={f.key} conceptSlug={c.slug} formatKey={f.key} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#05122E]">Commercial Cleaning — Static Ad Concepts (24 files)</h2>
              <p className="text-xs text-slate-500">Six approved concepts × four export sizes. Each row exports a separate PNG.</p>
            </div>
            <Link to="/ads" className="font-mono text-xs text-slate-500 underline">/ads</Link>
          </div>
          <div className="space-y-8">
            {CLEANING_CONCEPTS.map((c) => (
              <div key={c.slug}>
                <div className="mb-3 flex items-baseline justify-between">
                  <h3 className="text-base font-bold text-[#05122E]">{c.name}</h3>
                  <span className="font-mono text-[11px] text-slate-500">makemyops-cleaning-{c.slug}-[size].png</span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {FORMATS.map((f) => (
                    <CleaningAdCard key={f.key} conceptSlug={c.slug} formatKey={f.key} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#05122E]">Construction Labour — Carousel Ad (6 cards, 1080×1080)</h2>
              <p className="text-xs text-slate-500">One Facebook/Instagram carousel · six separate PNG files with consistent design.</p>
            </div>
            <Link to="/ads" className="font-mono text-xs text-slate-500 underline">/ads</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CONSTRUCTION_CARDS.map((c) => (
              <ConstructionCarouselCardPreview key={c.slug} slug={c.slug} />
            ))}
          </div>
        </section>

        <section className="mb-12 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#05122E]">Facilities Management — Carousel Ad (6 cards, 1080×1080)</h2>
              <p className="text-xs text-slate-500">One Facebook/Instagram carousel · six separate PNG files with consistent design.</p>
            </div>
            <Link to="/ads" className="font-mono text-xs text-slate-500 underline">/ads</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITIES_CARDS.map((c) => (
              <FacilitiesCarouselCardPreview key={c.slug} slug={c.slug} />
            ))}
          </div>
        </section>

        <section className="mb-12 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#05122E]">Temporary Staffing — Carousel Ad (6 cards, 1080×1080)</h2>
              <p className="text-xs text-slate-500">One Facebook/Instagram carousel · six separate PNG files with consistent design.</p>
            </div>
            <Link to="/ads" className="font-mono text-xs text-slate-500 underline">/ads</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STAFFING_CARDS.map((c) => (
              <StaffingCarouselCardPreview key={c.slug} slug={c.slug} />
            ))}
          </div>
        </section>



        <section className="mb-12 rounded-xl border border-cyan-200 bg-gradient-to-br from-[#05122E] to-[#12296B] p-6 text-white shadow-lg">
          <h2 className="text-2xl font-bold">Download Carousel Ad Packs</h2>
          <p className="mt-1 text-sm text-cyan-100/80">Each pack contains six separate 1080×1080 PNG carousel cards.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Security Guarding Carousel Ads", btn: "Download Security ZIP", href: "/downloads/MakeMyOps-Security-Carousel-Ads.zip" },
              { title: "Commercial Cleaning Carousel Ads", btn: "Download Cleaning ZIP", href: "/downloads/MakeMyOps-Cleaning-Carousel-Ads.zip" },
              { title: "Facilities Management Carousel Ads", btn: "Download Facilities ZIP", href: "/downloads/MakeMyOps-Facilities-Carousel-Ads.zip" },
              { title: "Construction Labour Carousel Ads", btn: "Download Construction ZIP", href: "/downloads/MakeMyOps-Construction-Carousel-Ads.zip" },
              { title: "Temporary Staffing Carousel Ads", btn: "Download Staffing ZIP", href: "/downloads/MakeMyOps-Staffing-Carousel-Ads.zip" },
            ].map((p) => (
              <div key={p.title} className="rounded-lg border border-white/10 bg-white/5 p-4">
                <div className="text-sm font-semibold">{p.title}</div>
                <div className="mt-1 text-xs text-cyan-100/70">6 PNGs · 1080×1080</div>
                <a href={p.href} download className="mt-3 inline-flex items-center gap-2 rounded-md bg-[#22D3EE] px-3 py-2 text-xs font-bold text-[#05122E] hover:bg-cyan-300">
                  {p.btn} →
                </a>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-lg border border-[#E9B949]/40 bg-[#E9B949]/10 p-4">
            <div className="text-sm font-semibold">All Five Industries · Master Pack</div>
            <div className="mt-1 text-xs text-cyan-100/70">Contains the five industry ZIPs above.</div>
            <a href="/__l5e/assets-v1/a558d78d-5a39-48aa-a109-f8863fd73fd0/MakeMyOps-All-Industries-Carousel-Ads.zip" download className="mt-3 inline-flex items-center gap-2 rounded-md bg-[#E9B949] px-3 py-2 text-xs font-bold text-[#05122E] hover:bg-yellow-300">
              Download All Carousel Ads →
            </a>
          </div>
        </section>

        <div className="mb-6 border-t border-slate-300 pt-6">
          <h2 className="text-base font-bold text-slate-700">Reusable template gallery (all industries)</h2>
        </div>

        {templates.map((t) => (
          <section key={t.key} className="mb-10">
            <div className="mb-4 flex items-baseline justify-between">
              <h2 className="text-lg font-bold text-[#05122E]">{t.label}</h2>
              <span className="font-mono text-xs text-slate-500">makemyops-{INDUSTRIES.find(i=>i.key===industry)!.slug}-{t.slug}-[size].png</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FORMATS.map((f) => (
                <AdCard
                  key={f.key}
                  industryKey={industry}
                  templateKey={t.key}
                  formatKey={f.key}
                />
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );

}
