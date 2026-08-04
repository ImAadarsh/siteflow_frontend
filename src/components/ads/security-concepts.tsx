import type { FormatKey } from "./config";
import { MiniDashboard, MiniPhone, BrandStamp, ZaamEndorsement, CTABadge, FeatureTags } from "./AdVisuals";

export type SecurityConcept = {
  slug: string;
  name: string;
  eyebrow: string;
  headline: string;
  supporting: string;
  tags: string[];
  cta: string;
  variant: "missing-guard" | "excel-whatsapp" | "command-centre" | "gps-attendance" | "overtime-payroll" | "scale-contracts";
};

export const SECURITY_CONCEPTS: SecurityConcept[] = [
  {
    slug: "missing-guard",
    name: "Missing Guard",
    eyebrow: "Security Guarding",
    headline: "Your Client Shouldn’t Be the First to Report a Missing Guard",
    supporting: "Track shifts, GPS attendance and site coverage in real time.",
    tags: ["Live Shift Status", "GPS Attendance", "Site Coverage"],
    cta: "Book a Free Demo",
    variant: "missing-guard",
  },
  {
    slug: "excel-whatsapp",
    name: "Excel and WhatsApp",
    eyebrow: "From Chaos to Control",
    headline: "Still Managing Guards Through Excel and WhatsApp?",
    supporting: "Bring rotas, attendance, incidents and timesheets into one platform.",
    tags: ["Guard Rotas", "Attendance", "Incident Records"],
    cta: "Learn More",
    variant: "excel-whatsapp",
  },
  {
    slug: "command-centre",
    name: "Command Centre",
    eyebrow: "Live Command Centre",
    headline: "See Every Guard, Shift and Site in Real Time",
    supporting: "One command centre for your complete security operation.",
    tags: ["Live Operations", "Site Monitoring", "Mobile Guard App"],
    cta: "See MakeMyOps in Action",
    variant: "command-centre",
  },
  {
    slug: "gps-attendance",
    name: "GPS Attendance",
    eyebrow: "Verified Attendance",
    headline: "A Timesheet Doesn’t Prove a Guard Was on Site",
    supporting: "Verify check-in and check-out with GPS and geofencing.",
    tags: ["GPS Check-In", "Geofencing", "Attendance Records"],
    cta: "Book a Free Demo",
    variant: "gps-attendance",
  },
  {
    slug: "overtime-payroll",
    name: "Overtime and Payroll",
    eyebrow: "Payroll Accuracy",
    headline: "Are Overtime and Timesheet Errors Reducing Your Margin?",
    supporting: "Connect planned shifts with verified attendance records.",
    tags: ["Verified Hours", "Overtime Visibility", "Payroll Support"],
    cta: "Schedule a Demo",
    variant: "overtime-payroll",
  },
  {
    slug: "scale-contracts",
    name: "Scale Security Contracts",
    eyebrow: "Scale With Confidence",
    headline: "Manage More Security Contracts Without More Chaos",
    supporting: "Scale your workforce operation through one platform.",
    tags: ["Multiple Sites", "Central Control", "Scalable Operations"],
    cta: "Learn More",
    variant: "scale-contracts",
  },
];

const NAVY_BG = "linear-gradient(135deg, #05122E 0%, #0B1B3A 55%, #12296B 100%)";
const GRID_BG = `radial-gradient(circle at 20% 20%, rgba(34,211,238,0.18), transparent 40%),
                 radial-gradient(circle at 85% 85%, rgba(30,79,216,0.35), transparent 45%),
                 ${NAVY_BG}`;

function bucket(w: number, h: number) {
  if (w > h) return "landscape" as const;
  if (h / w > 1.5) return "story" as const;
  if (h > w) return "portrait" as const;
  return "square" as const;
}

/* ---------- Concept visuals ---------- */

function AlertCard() {
  return (
    <div style={{ width: 360, background: "rgba(248,113,113,0.12)", border: "1px solid rgba(248,113,113,0.55)", borderRadius: 16, padding: 18, color: "white", boxShadow: "0 20px 40px -20px rgba(248,113,113,0.6)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
        <span style={{ height: 12, width: 12, borderRadius: 999, background: "#F87171", boxShadow: "0 0 0 6px rgba(248,113,113,0.25)" }} />
        <span style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", fontWeight: 800, color: "#FCA5A5" }}>Alert · 08:12</span>
      </div>
      <div style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.1 }}>Guard Not Checked In</div>
      <div style={{ marginTop: 6, fontSize: 13, color: "rgba(255,255,255,0.75)" }}>Riverside Retail Park · Shift start 08:00</div>
      <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
        <span style={{ fontSize: 11, fontWeight: 700, padding: "5px 10px", borderRadius: 999, background: "rgba(255,255,255,0.08)", color: "white" }}>Assign relief</span>
        <span style={{ fontSize: 11, fontWeight: 700, padding: "5px 10px", borderRadius: 999, background: "#F87171", color: "#05122E" }}>Escalate</span>
      </div>
    </div>
  );
}

function GateSiteIllustration({ w = 520, h = 340 }: { w?: number; h?: number }) {
  return (
    <svg viewBox="0 0 520 340" width={w} height={h} style={{ borderRadius: 20, background: "linear-gradient(180deg, rgba(11,27,58,0.6), rgba(5,18,46,0.9))", border: "1px solid rgba(103,232,249,0.2)" }}>
      <defs>
        <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#12296B" />
          <stop offset="1" stopColor="#05122E" />
        </linearGradient>
      </defs>
      <rect width="520" height="340" fill="url(#sky)" />
      {/* Building */}
      <rect x="70" y="90" width="380" height="200" fill="#0B1B3A" stroke="#1E4FD8" />
      {[100, 150, 200, 250, 300, 350, 400].map((x) =>
        [110, 145, 180, 215, 250].map((y) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="28" height="20" fill="rgba(103,232,249,0.15)" stroke="rgba(103,232,249,0.25)" />
        )),
      )}
      {/* Gate */}
      <rect x="220" y="220" width="80" height="70" fill="#050F26" stroke="#22D3EE" />
      <line x1="260" y1="220" x2="260" y2="290" stroke="rgba(34,211,238,0.4)" />
      {/* Ground */}
      <rect x="0" y="290" width="520" height="50" fill="#020817" />
      {/* Empty post spotlight */}
      <circle cx="360" cy="285" r="46" fill="rgba(248,113,113,0.12)" stroke="rgba(248,113,113,0.7)" strokeDasharray="4 6" />
      <text x="360" y="295" textAnchor="middle" fontSize="11" fill="#FCA5A5" fontFamily="ui-monospace, monospace" fontWeight="700">POST 3 · EMPTY</text>
      {/* Signage */}
      <rect x="90" y="40" width="150" height="30" fill="#0B1B3A" stroke="rgba(34,211,238,0.5)" />
      <text x="165" y="60" textAnchor="middle" fontSize="12" fill="#67E8F9" fontFamily="ui-monospace, monospace" fontWeight="700">CLIENT SITE ENTRANCE</text>
    </svg>
  );
}

function MessyStack() {
  const rows = [
    "A. Khan · Site 3 · 08–16 · ?",
    "D. Brooks · Site 1 · 08–20 · CONF",
    "M. Lewis · Site 2 · 16–00 · ??",
    "S. Taylor · ??? · 22–06 · N/A",
    "P. Owens · Site 4 · TBC · TBC",
  ];
  return (
    <div style={{ position: "relative", width: 420, height: 380 }}>
      {/* Spreadsheet */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 320, background: "white", color: "#0B1B3A", borderRadius: 8, boxShadow: "0 20px 40px -20px rgba(0,0,0,0.5)", transform: "rotate(-4deg)", overflow: "hidden", border: "1px solid #E5E7EB" }}>
        <div style={{ display: "flex", background: "#1E4FD8", color: "white", fontSize: 11, fontWeight: 700, padding: "6px 10px" }}>Rota_v14_FINAL_final.xlsx</div>
        {rows.map((r, i) => (
          <div key={i} style={{ padding: "6px 10px", fontSize: 11, fontFamily: "ui-monospace, monospace", borderTop: "1px solid #F3F4F6", color: i === 3 ? "#B91C1C" : "#0B1B3A" }}>{r}</div>
        ))}
      </div>
      {/* WhatsApp bubbles */}
      <div style={{ position: "absolute", right: 0, top: 120, width: 220, display: "flex", flexDirection: "column", gap: 8, transform: "rotate(3deg)" }}>
        {[
          { m: "Anyone covering Site 3 tonight?", me: false },
          { m: "Cant do it boss", me: true },
          { m: "Whos on late shift??", me: false },
          { m: "Missed call · 07:58", me: true },
        ].map((b, i) => (
          <div key={i} style={{ alignSelf: b.me ? "flex-end" : "flex-start", background: b.me ? "#DCF8C6" : "white", color: "#0B1B3A", padding: "8px 12px", borderRadius: 12, fontSize: 12, maxWidth: 180, boxShadow: "0 4px 10px rgba(0,0,0,0.15)" }}>
            {b.m}
          </div>
        ))}
      </div>
      {/* Paper rota */}
      <div style={{ position: "absolute", left: 40, bottom: 0, width: 200, background: "#FFFBEA", padding: 10, transform: "rotate(6deg)", borderRadius: 4, boxShadow: "0 12px 30px -12px rgba(0,0,0,0.4)", border: "1px solid #F3E7B0" }}>
        <div style={{ fontFamily: "ui-monospace, monospace", fontSize: 11, color: "#78350F", lineHeight: 1.6 }}>
          Mon — 4 guards<br />
          Tue — 5 guards (?)<br />
          Wed — see WhatsApp<br />
          Thu — <s>Site 4</s> ??<br />
          Fri — CALL AGENCY
        </div>
      </div>
    </div>
  );
}

function PayrollCard({ scale = 1 }: { scale?: number }) {
  return (
    <div style={{ transform: `scale(${scale})`, transformOrigin: "top left", width: 640, background: "white", color: "#05122E", borderRadius: 16, overflow: "hidden", border: "1px solid #E5E7EB", boxShadow: "0 30px 60px -20px rgba(4,10,30,0.55)" }}>
      <div style={{ background: "#F3F4F6", padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase", color: "#1E4FD8" }}>Timesheets · Week 42</div>
        <div style={{ fontSize: 11, color: "#6B7280" }}>Contract: Riverside Retail</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1fr 0.8fr", padding: "10px 14px", background: "#EFF6FF", fontSize: 11, fontWeight: 800, textTransform: "uppercase", color: "#1E4FD8", letterSpacing: 1 }}>
        <div>Guard</div><div>Planned</div><div>Verified</div><div>Variance</div><div>Status</div>
      </div>
      {[
        { n: "D. Brooks", p: "40:00", v: "40:00", d: "+0:00", s: "OK", c: "#059669", bg: "#D1FAE5" },
        { n: "A. Khan", p: "40:00", v: "44:15", d: "+4:15", s: "OT", c: "#B45309", bg: "#FEF3C7" },
        { n: "M. Lewis", p: "40:00", v: "38:30", d: "-1:30", s: "Short", c: "#B91C1C", bg: "#FEE2E2" },
        { n: "S. Taylor", p: "32:00", v: "35:45", d: "+3:45", s: "OT", c: "#B45309", bg: "#FEF3C7" },
      ].map((r) => (
        <div key={r.n} style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1fr 0.8fr", padding: "12px 14px", fontSize: 13, borderTop: "1px solid #F3F4F6", alignItems: "center" }}>
          <div style={{ fontWeight: 700 }}>{r.n}</div>
          <div style={{ fontFamily: "ui-monospace, monospace" }}>{r.p}</div>
          <div style={{ fontFamily: "ui-monospace, monospace" }}>{r.v}</div>
          <div style={{ fontFamily: "ui-monospace, monospace", color: r.d.startsWith("-") ? "#B91C1C" : r.d === "+0:00" ? "#059669" : "#B45309" }}>{r.d}</div>
          <div><span style={{ background: r.bg, color: r.c, padding: "3px 8px", borderRadius: 999, fontSize: 10, fontWeight: 800 }}>{r.s}</span></div>
        </div>
      ))}
      <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px", background: "#F9FAFB", borderTop: "1px solid #E5E7EB", fontSize: 12, color: "#6B7280" }}>
        <span>Overtime this week · <strong style={{ color: "#B45309" }}>8:00 hrs</strong></span>
        <span>Ready for payroll export</span>
      </div>
    </div>
  );
}

function MultiSiteMap({ w = 620, h = 400 }: { w?: number; h?: number }) {
  const sites = [
    { x: 110, y: 90, n: "Manchester" },
    { x: 260, y: 60, n: "Leeds" },
    { x: 430, y: 110, n: "Newcastle" },
    { x: 180, y: 210, n: "Birmingham" },
    { x: 380, y: 240, n: "London" },
    { x: 520, y: 300, n: "Southampton" },
    { x: 90, y: 320, n: "Bristol" },
  ];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{ borderRadius: 20, background: "linear-gradient(180deg, rgba(11,27,58,0.6), rgba(5,18,46,0.95))", border: "1px solid rgba(103,232,249,0.2)" }}>
      {/* Grid */}
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={`v${i}`} x1={(i * w) / 10} y1={0} x2={(i * w) / 10} y2={h} stroke="rgba(103,232,249,0.08)" />
      ))}
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={`h${i}`} x1={0} y1={(i * h) / 7} x2={w} y2={(i * h) / 7} stroke="rgba(103,232,249,0.08)" />
      ))}
      {/* Central hub */}
      <circle cx={w / 2} cy={h / 2} r={38} fill="rgba(34,211,238,0.15)" stroke="#22D3EE" />
      <text x={w / 2} y={h / 2 - 2} textAnchor="middle" fontSize="10" fill="#67E8F9" fontFamily="ui-monospace, monospace" fontWeight="700">MAKEMYOPS</text>
      <text x={w / 2} y={h / 2 + 12} textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.7)" fontFamily="ui-monospace, monospace">COMMAND</text>
      {/* Lines to sites */}
      {sites.map((s) => (
        <g key={s.n}>
          <line x1={w / 2} y1={h / 2} x2={s.x} y2={s.y} stroke="rgba(34,211,238,0.45)" strokeDasharray="3 4" />
          <circle cx={s.x} cy={s.y} r={9} fill="#22D3EE" opacity={0.25} />
          <circle cx={s.x} cy={s.y} r={4} fill="#22D3EE" />
          <text x={s.x + 10} y={s.y + 4} fontSize="10" fill="white" fontFamily="ui-monospace, monospace">{s.n}</text>
        </g>
      ))}
    </svg>
  );
}

function GeoCheckinCard() {
  return (
    <div style={{ width: 340, background: "white", color: "#05122E", borderRadius: 20, overflow: "hidden", boxShadow: "0 30px 60px -20px rgba(4,10,30,0.6)", border: "1px solid #E5E7EB" }}>
      <div style={{ position: "relative", height: 200, background: "linear-gradient(135deg,#E0F2FE,#DBEAFE)" }}>
        {/* fake map lines */}
        <svg width="100%" height="100%" viewBox="0 0 340 200" style={{ position: "absolute", inset: 0 }}>
          <path d="M0 140 Q 100 90 200 130 T 340 100" fill="none" stroke="#94A3B8" strokeWidth="2" />
          <path d="M0 60 Q 120 100 220 60 T 340 80" fill="none" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="180" cy="110" r="70" fill="rgba(34,211,238,0.15)" stroke="#22D3EE" strokeDasharray="4 4" />
          <circle cx="180" cy="110" r="10" fill="#22D3EE" />
          <circle cx="180" cy="110" r="18" fill="none" stroke="#22D3EE" opacity="0.4" />
        </svg>
        <div style={{ position: "absolute", top: 10, left: 10, background: "#05122E", color: "white", padding: "5px 10px", borderRadius: 999, fontSize: 10, fontWeight: 800, letterSpacing: 1 }}>GEOFENCE · ACTIVE</div>
      </div>
      <div style={{ padding: 16 }}>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 2, color: "#1E4FD8", fontWeight: 800 }}>Check-in confirmed</div>
        <div style={{ fontSize: 18, fontWeight: 800, marginTop: 4 }}>D. Brooks · Guard #2418</div>
        <div style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>Riverside Retail Park · 07:58 · ±4m accuracy</div>
        <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between", fontSize: 11, color: "#6B7280" }}>
          <span>Shift 08:00 – 20:00</span>
          <span style={{ color: "#059669", fontWeight: 800 }}>● On site</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Frame ---------- */

function Frame({ children, w, h, padding = 0 }: { children: React.ReactNode; w: number; h: number; padding?: number }) {
  return (
    <div
      style={{
        width: w,
        height: h,
        background: GRID_BG,
        position: "relative",
        overflow: "hidden",
        color: "white",
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
        padding,
        boxSizing: "border-box",
      }}
    >
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, opacity: 0.08 }} aria-hidden>
        <defs>
          <pattern id={`g-${w}-${h}`} width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M60 0H0V60" fill="none" stroke="#22D3EE" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width={w} height={h} fill={`url(#g-${w}-${h})`} />
      </svg>
      <div style={{ position: "relative", height: "100%", display: "flex", flexDirection: "column" }}>{children}</div>
    </div>
  );
}

function TopBar() {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <BrandStamp light />
      <ZaamEndorsement light />
    </div>
  );
}

function FooterBar({ cta, note }: { cta: string; note?: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto", paddingTop: 24 }}>
      <div style={{ fontSize: 13, color: "rgba(255,255,255,0.55)" }}>{note ?? "makemyops.uk · 07990 383874"}</div>
      <CTABadge label={cta} />
    </div>
  );
}

/* ---------- Concept renderer ---------- */

export function SecurityAd({ concept, format, w, h }: { concept: SecurityConcept; format: FormatKey; w: number; h: number }) {
  const b = bucket(w, h);
  const pad = b === "story" ? { t: 150, x: 70, b: 210 } : b === "landscape" ? { t: 44, x: 56, b: 44 } : { t: 80, x: 70, b: 80 };
  const isSide = b === "landscape";
  const headlineSize = b === "story" ? 70 : b === "portrait" ? 60 : b === "landscape" ? 34 : 54;
  const supportSize = b === "landscape" ? 16 : 22;

  const Header = (
    <div>
      <div style={{ fontSize: b === "landscape" ? 11 : 14, letterSpacing: 3, textTransform: "uppercase", color: "#22D3EE", fontWeight: 800, marginBottom: 10 }}>
        {concept.eyebrow}
      </div>
      <h1 style={{ fontSize: headlineSize, fontWeight: 800, lineHeight: 1.05, margin: 0, letterSpacing: -0.5 }}>
        {concept.headline}
      </h1>
      <p style={{ marginTop: 14, fontSize: supportSize, color: "rgba(255,255,255,0.78)", maxWidth: isSide ? 480 : 720 }}>
        {concept.supporting}
      </p>
      <div style={{ marginTop: 16 }}>
        <FeatureTags items={concept.tags} light />
      </div>
    </div>
  );

  let Visual: React.ReactNode = null;
  switch (concept.variant) {
    case "missing-guard": {
      const dScale = isSide ? 0.34 : b === "square" ? 0.55 : b === "portrait" ? 0.75 : 1.0;
      Visual = (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
          <div style={{ width: 720 * dScale, height: 500 * dScale }}>
            <MiniDashboard scale={dScale} />
          </div>
          <AlertCard />
        </div>
      );
      break;
    }
    case "excel-whatsapp": {
      const dScale = isSide ? 0.36 : b === "square" ? 0.5 : b === "portrait" ? 0.62 : 0.75;
      const stackScale = isSide ? 0.5 : b === "square" ? 0.7 : b === "portrait" ? 0.8 : 0.95;
      Visual = (
        <div style={{ display: "flex", alignItems: "center", gap: isSide ? 14 : 30, flexDirection: isSide ? "row" : "column" }}>
          <div style={{ width: 420 * stackScale, height: 380 * stackScale, position: "relative" }}>
            <MessyStack />
          </div>
          <div style={{ fontSize: isSide ? 22 : 40, color: "#22D3EE", fontWeight: 800 }}>→</div>
          <div style={{ width: 720 * dScale, height: 500 * dScale }}>
            <MiniDashboard scale={dScale} />
          </div>
        </div>
      );
      break;
    }
    case "command-centre": {
      const dScale = isSide ? 0.45 : b === "square" ? 0.55 : b === "portrait" ? 0.72 : 0.95;
      const pScale = isSide ? 0.42 : b === "square" ? 0.45 : b === "portrait" ? 0.58 : 0.75;
      Visual = (
        <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: b === "story" ? "wrap" : "nowrap", justifyContent: "center" }}>
          <div style={{ width: 720 * dScale, height: 500 * dScale }}>
            <MiniDashboard scale={dScale} />
          </div>
          <div style={{ width: 280 * pScale, height: 570 * pScale }}>
            <MiniPhone scale={pScale} variant="shifts" />
          </div>
        </div>
      );
      break;
    }
    case "gps-attendance": {
      const pScale = isSide ? 0.38 : b === "square" ? 0.58 : b === "portrait" ? 0.72 : 0.9;
      Visual = (
        <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap", justifyContent: "center" }}>
          <div style={{ width: 280 * pScale, height: 570 * pScale }}>
            <MiniPhone scale={pScale} variant="checkin" />
          </div>
          <GeoCheckinCard />
        </div>
      );
      break;
    }
    case "overtime-payroll": {
      const s = isSide ? 0.48 : b === "square" ? 0.7 : b === "portrait" ? 0.85 : 1.05;
      Visual = (
        <div style={{ width: 640 * s, height: 340 * s }}>
          <PayrollCard scale={s} />
        </div>
      );
      break;
    }
    case "scale-contracts": {
      const mw = isSide ? 380 : b === "square" ? 560 : b === "portrait" ? 620 : 680;
      const mh = isSide ? 240 : b === "square" ? 360 : b === "portrait" ? 400 : 440;
      Visual = <MultiSiteMap w={mw} h={mh} />;
      break;
    }
  }

  return (
    <Frame w={w} h={h}>
      <div style={{ padding: `${pad.t}px ${pad.x}px ${pad.b}px`, height: "100%", display: "flex", flexDirection: "column", gap: 24, boxSizing: "border-box" }}>
        <TopBar />
        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: isSide ? "grid" : "flex",
            gridTemplateColumns: isSide ? "1.05fr 0.95fr" : undefined,
            flexDirection: "column",
            gap: 28,
            alignItems: isSide ? "center" : "stretch",
            justifyContent: !isSide ? "space-between" : undefined,
            overflow: "hidden",
          }}
        >
          {Header}
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: 0 }}>
            {Visual}
          </div>
        </div>
        <FooterBar cta={concept.cta} />
      </div>
    </Frame>
  );
}


