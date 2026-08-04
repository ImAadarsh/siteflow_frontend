import type { Industry, FormatKey } from "./config";
import { MiniDashboard, MiniPhone, BrandStamp, ZaamEndorsement, CTABadge, FeatureTags } from "./AdVisuals";

type Props = { industry: Industry; format: FormatKey; w: number; h: number };

const NAVY_BG = "linear-gradient(135deg, #05122E 0%, #0B1B3A 55%, #12296B 100%)";
const GRID_BG = `radial-gradient(circle at 20% 20%, rgba(34,211,238,0.18), transparent 40%),
                 radial-gradient(circle at 85% 85%, rgba(30,79,216,0.35), transparent 45%),
                 ${NAVY_BG}`;

function Frame({ children, w, h, padding, background = GRID_BG }: { children: React.ReactNode; w: number; h: number; padding: number; background?: string }) {
  return (
    <div
      style={{
        width: w,
        height: h,
        background,
        position: "relative",
        overflow: "hidden",
        color: "white",
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
        padding,
        boxSizing: "border-box",
      }}
    >
      {/* subtle grid */}
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, opacity: 0.08 }} aria-hidden>
        <defs>
          <pattern id="g" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M60 0H0V60" fill="none" stroke="#22D3EE" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width={w} height={h} fill="url(#g)" />
      </svg>
      <div style={{ position: "relative", height: "100%", display: "flex", flexDirection: "column" }}>{children}</div>
    </div>
  );
}

function TopBar({ light = true }: { light?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <BrandStamp light={light} />
      <ZaamEndorsement light={light} />
    </div>
  );
}

/** Bucket: story (very tall), portrait (tall), square, landscape (wide) */
function bucket(w: number, h: number) {
  if (w > h) return "landscape";
  if (h / w > 1.5) return "story";
  if (h > w) return "portrait";
  return "square";
}

// ---------- Template 1: Problem vs Solution ----------
export function ProblemSolution({ industry, w, h }: Props) {
  const b = bucket(w, h);
  const pad = b === "story" ? { t: 180, b: 250, x: 70 } : b === "landscape" ? { t: 60, b: 60, x: 60 } : { t: 90, b: 90, x: 70 };
  const isSide = b === "landscape";
  return (
    <Frame w={w} h={h} padding={0}>
      <div style={{ padding: `${pad.t}px ${pad.x}px ${pad.b}px`, height: "100%", display: "flex", flexDirection: "column", gap: 24 }}>
        <TopBar />
        <div style={{ flex: 1, display: isSide ? "grid" : "flex", flexDirection: isSide ? undefined : "column", gridTemplateColumns: isSide ? "1fr 1fr" : undefined, gap: 30, alignItems: "center" }}>
          <div>
            <div style={{ fontSize: b === "landscape" ? 14 : 16, letterSpacing: 3, textTransform: "uppercase", color: "#F87171", fontWeight: 700, marginBottom: 12 }}>Before MakeMyOps</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10, fontSize: b === "landscape" ? 18 : 22, color: "rgba(255,255,255,0.85)" }}>
              {["Spreadsheets & WhatsApp chaos", "Unverified check-ins", "Payroll disputes", "No live site visibility"].map((t) => (
                <li key={t} style={{ display: "flex", gap: 10 }}><span style={{ color: "#F87171" }}>✕</span>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <div style={{ fontSize: b === "landscape" ? 14 : 16, letterSpacing: 3, textTransform: "uppercase", color: "#34D399", fontWeight: 700, marginBottom: 12 }}>With MakeMyOps</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10, fontSize: b === "landscape" ? 18 : 22 }}>
              {["One live command centre", "GPS-verified attendance", "Automated timesheets", "Real-time site control"].map((t) => (
                <li key={t} style={{ display: "flex", gap: 10 }}><span style={{ color: "#34D399" }}>✓</span>{t}</li>
              ))}
            </ul>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ fontSize: b === "landscape" ? 26 : 34, fontWeight: 800, lineHeight: 1.1, maxWidth: "60%" }}>
            {industry.headline}
          </div>
          <CTABadge />
        </div>
      </div>
    </Frame>
  );
}

// ---------- Template 2: Dashboard Showcase ----------
export function DashboardShowcase({ industry, w, h }: Props) {
  const b = bucket(w, h);
  const dashScale = b === "landscape" ? 0.7 : b === "story" ? 1.0 : b === "portrait" ? 1.15 : 0.95;
  return (
    <Frame w={w} h={h} padding={b === "story" ? 70 : 60}>
      <div style={{ paddingTop: b === "story" ? 110 : 0 }}>
        <TopBar />
      </div>
      <div style={{ flex: 1, display: b === "landscape" ? "grid" : "flex", gridTemplateColumns: b === "landscape" ? "1fr 1.1fr" : undefined, flexDirection: "column", gap: 30, marginTop: 30, alignItems: "center" }}>
        <div style={{ maxWidth: b === "landscape" ? "100%" : 900 }}>
          <div style={{ fontSize: b === "landscape" ? 13 : 15, letterSpacing: 3, textTransform: "uppercase", color: "#67E8F9", fontWeight: 700 }}>Live Command Centre</div>
          <h1 style={{ fontSize: b === "story" ? 62 : b === "landscape" ? 40 : 56, fontWeight: 800, lineHeight: 1.05, margin: "10px 0 14px" }}>{industry.headline}</h1>
          <p style={{ fontSize: b === "landscape" ? 18 : 22, color: "rgba(255,255,255,0.75)", margin: 0, maxWidth: 720 }}>{industry.supporting}</p>
          <div style={{ marginTop: 20 }}>
            <FeatureTags items={industry.features.slice(0, 4)} light />
          </div>
        </div>
        <div style={{ width: 720 * dashScale, height: 500 * dashScale, position: "relative" }}>
          <MiniDashboard scale={dashScale} />
        </div>
      </div>
      <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 24 }}>
        <div style={{ fontSize: 14, color: "rgba(255,255,255,0.55)" }}>makemyops.uk</div>
        <CTABadge />
      </div>
    </Frame>
  );
}

// ---------- Template 3: Pain-Point Question ----------
export function PainQuestion({ industry, w, h }: Props) {
  const b = bucket(w, h);
  return (
    <Frame w={w} h={h} padding={0} background={GRID_BG}>
      <div style={{ padding: b === "story" ? "180px 70px 250px" : "70px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <TopBar />
        <div style={{ textAlign: b === "landscape" ? "left" : "center" }}>
          <div style={{ fontSize: b === "landscape" ? 16 : 20, letterSpacing: 4, textTransform: "uppercase", color: "#22D3EE", fontWeight: 700, marginBottom: 20 }}>{industry.label}</div>
          <h1 style={{
            fontSize: b === "landscape" ? 60 : b === "story" ? 96 : b === "portrait" ? 88 : 78,
            fontWeight: 800,
            lineHeight: 1.02,
            margin: 0,
            letterSpacing: -1,
          }}>
            {industry.problem}
          </h1>
          <p style={{ marginTop: 24, fontSize: b === "landscape" ? 20 : 26, color: "rgba(255,255,255,0.7)", maxWidth: 820, marginInline: b === "landscape" ? 0 : "auto" }}>
            MakeMyOps gives you one platform to manage people, shifts and sites — with live visibility across every job.
          </p>
        </div>
        <div style={{ display: "flex", justifyContent: b === "landscape" ? "flex-start" : "center" }}>
          <CTABadge label="See MakeMyOps in Action" />
        </div>
      </div>
    </Frame>
  );
}

// ---------- Template 4: Feature & Outcome ----------
export function FeatureOutcome({ industry, w, h }: Props) {
  const b = bucket(w, h);
  const outcomes = [
    { k: "-35%", l: "Payroll disputes" },
    { k: "+22%", l: "Shift fill rate" },
    { k: "100%", l: "Verified attendance" },
    { k: "3×", l: "Faster reporting" },
  ];
  return (
    <Frame w={w} h={h} padding={b === "story" ? 70 : 60}>
      <div style={{ paddingTop: b === "story" ? 110 : 0 }}><TopBar /></div>
      <div style={{ marginTop: 30 }}>
        <div style={{ fontSize: 15, letterSpacing: 3, textTransform: "uppercase", color: "#67E8F9", fontWeight: 700 }}>Features → Outcomes</div>
        <h1 style={{ fontSize: b === "landscape" ? 40 : 56, fontWeight: 800, lineHeight: 1.05, margin: "10px 0 20px", maxWidth: 900 }}>{industry.headline}</h1>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: b === "landscape" ? "repeat(4,1fr)" : "repeat(2,1fr)", gap: 18, flex: 1, alignContent: "center" }}>
        {outcomes.map((o) => (
          <div key={o.l} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(103,232,249,0.25)", borderRadius: 18, padding: 24, backdropFilter: "blur(4px)" }}>
            <div style={{ fontSize: b === "landscape" ? 42 : 56, fontWeight: 800, color: "#22D3EE", lineHeight: 1 }}>{o.k}</div>
            <div style={{ marginTop: 10, fontSize: b === "landscape" ? 15 : 18, color: "rgba(255,255,255,0.8)" }}>{o.l}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 24 }}>
        <FeatureTags items={industry.features} light />
      </div>
      <div style={{ marginTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 14, color: "rgba(255,255,255,0.55)" }}>Illustrative outcomes — configure per client</div>
        <CTABadge label="Book a Free Demo" />
      </div>
    </Frame>
  );
}

// ---------- Template 5: Worker + Mobile App ----------
export function WorkerMobile({ industry, w, h }: Props) {
  const b = bucket(w, h);
  const phoneScale = b === "story" ? 1.5 : b === "portrait" ? 1.35 : b === "landscape" ? 0.9 : 1.1;
  const isSide = b === "landscape";
  return (
    <Frame w={w} h={h} padding={b === "story" ? 70 : 60}>
      <div style={{ paddingTop: b === "story" ? 110 : 0 }}><TopBar /></div>
      <div style={{ flex: 1, display: isSide ? "grid" : "flex", gridTemplateColumns: isSide ? "1.1fr 0.9fr" : undefined, flexDirection: "column", gap: 30, alignItems: "center", marginTop: 24 }}>
        <div>
          <div style={{ fontSize: 15, letterSpacing: 3, textTransform: "uppercase", color: "#67E8F9", fontWeight: 700 }}>{industry.worker} · Mobile App</div>
          <h1 style={{ fontSize: b === "story" ? 62 : b === "landscape" ? 40 : 54, fontWeight: 800, lineHeight: 1.05, margin: "10px 0 14px" }}>
            One app for every shift, site & check-in.
          </h1>
          <p style={{ fontSize: b === "landscape" ? 18 : 22, color: "rgba(255,255,255,0.75)", margin: 0 }}>
            {industry.supporting}
          </p>
          <div style={{ marginTop: 22 }}>
            <FeatureTags items={industry.features.slice(0, 3)} light />
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div style={{ width: 280 * phoneScale, height: 570 * phoneScale, position: "relative" }}>
            <MiniPhone scale={phoneScale} variant="checkin" />
          </div>
        </div>
      </div>
      <div style={{ marginTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 14, color: "rgba(255,255,255,0.55)" }}>07990 383874 · info@zaamaitech.com</div>
        <CTABadge label="Schedule a Demo" />
      </div>
    </Frame>
  );
}

// ---------- Template 6: Growth & Control ----------
export function GrowthControl({ industry, w, h }: Props) {
  const b = bucket(w, h);
  return (
    <Frame w={w} h={h} padding={b === "story" ? 70 : 60}>
      <div style={{ paddingTop: b === "story" ? 110 : 0 }}><TopBar /></div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 22 }}>
        <div style={{ fontSize: 15, letterSpacing: 3, textTransform: "uppercase", color: "#E9B949", fontWeight: 700 }}>Growth · Control · Compliance</div>
        <h1 style={{ fontSize: b === "story" ? 78 : b === "landscape" ? 48 : 66, fontWeight: 800, lineHeight: 1.02, margin: 0, maxWidth: 940 }}>
          Scale operations without losing control.
        </h1>
        <p style={{ fontSize: b === "landscape" ? 18 : 22, color: "rgba(255,255,255,0.75)", maxWidth: 820 }}>
          {industry.headline}. Live visibility, verified data and audit-ready records across every site.
        </p>

        {/* stylised growth bars */}
        <div style={{ display: "flex", alignItems: "flex-end", gap: 14, height: b === "landscape" ? 120 : 180, marginTop: 10 }}>
          {[38, 55, 44, 72, 68, 90, 85, 100].map((v, i) => (
            <div key={i} style={{
              width: b === "landscape" ? 24 : 40,
              height: `${v}%`,
              background: `linear-gradient(180deg, #22D3EE, #1E4FD8)`,
              borderRadius: 6,
              boxShadow: "0 8px 20px -6px rgba(34,211,238,0.4)",
            }} />
          ))}
        </div>

        <div style={{ marginTop: 12 }}>
          <FeatureTags items={["Multi-site control", "Compliance-ready", "Real-time data", "Audit trails"]} light />
        </div>
      </div>
      <div style={{ marginTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 14, color: "rgba(255,255,255,0.55)" }}>makemyops.uk</div>
        <CTABadge label="Book a Free Demo" />
      </div>
    </Frame>
  );
}

export const TEMPLATE_MAP = {
  "problem-solution": ProblemSolution,
  "dashboard-showcase": DashboardShowcase,
  "pain-question": PainQuestion,
  "feature-outcome": FeatureOutcome,
  "worker-mobile": WorkerMobile,
  "growth-control": GrowthControl,
} as const;
