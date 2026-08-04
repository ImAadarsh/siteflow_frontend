import { BrandStamp, ZaamEndorsement, CTABadge, FeatureTags } from "./AdVisuals";

export type FacilitiesCard = {
  slug: string;
  name: string;
  index: number;
  eyebrow: string;
  headline: string;
  supporting: string;
  tags?: string[];
  final?: boolean;
};

export const FACILITIES_CARDS: FacilitiesCard[] = [
  {
    slug: "01-hook",
    name: "Opening Hook",
    index: 1,
    eyebrow: "Facilities Management",
    headline: "Managing Multiple Service Teams Through Different Systems?",
    supporting: "Bring your workforce operations together with MakeMyOps.",
  },
  {
    slug: "02-services",
    name: "Multiple Services",
    index: 2,
    eyebrow: "Multiple Services",
    headline: "Manage Every Service Team in One Platform",
    supporting: "Coordinate cleaning, security, maintenance and front-of-house teams.",
    tags: ["Multiple Services", "One Platform", "Central Management"],
  },
  {
    slug: "03-attendance",
    name: "Shifts & Attendance",
    index: 3,
    eyebrow: "Shifts & Attendance",
    headline: "Plan Shifts and Track Attendance Across Every Site",
    supporting: "Know who is scheduled, who has checked in and where coverage is missing.",
    tags: ["Shift Planning", "GPS Attendance", "Site Coverage"],
  },
  {
    slug: "04-incidents",
    name: "Incidents & Site Activity",
    index: 4,
    eyebrow: "Incidents & Site Activity",
    headline: "Keep Site Issues and Incidents Organised",
    supporting: "Give managers clearer operational records across client contracts.",
    tags: ["Incident Records", "Operational Alerts", "Site History"],
  },
  {
    slug: "05-timesheets",
    name: "Timesheets & Control",
    index: 5,
    eyebrow: "Timesheets & Control",
    headline: "Reduce Manual Admin and Improve Labour Visibility",
    supporting: "Connect scheduled shifts with attendance and workforce records.",
    tags: ["Timesheets", "Labour Visibility", "Contract Oversight"],
  },
  {
    slug: "06-demo",
    name: "Final CTA",
    index: 6,
    eyebrow: "Book a Free Demo",
    headline: "Manage More FM Contracts Without Losing Control",
    supporting: "Manage people, shifts and sites from one powerful platform.",
    final: true,
  },
];

const NAVY_BG = "linear-gradient(135deg, #05122E 0%, #0B1B3A 55%, #12296B 100%)";
const GRID_BG = `radial-gradient(circle at 15% 15%, rgba(34,211,238,0.20), transparent 42%),
                 radial-gradient(circle at 85% 88%, rgba(30,79,216,0.38), transparent 48%),
                 ${NAVY_BG}`;

function Grid({ w, h }: { w: number; h: number }) {
  return (
    <svg width={w} height={h} style={{ position: "absolute", inset: 0, opacity: 0.08 }} aria-hidden>
      <defs>
        <pattern id="fmg" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M60 0H0V60" fill="none" stroke="#22D3EE" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width={w} height={h} fill="url(#fmg)" />
    </svg>
  );
}

function CardIndicator({ index }: { index: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ display: "flex", gap: 6 }}>
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <span
            key={i}
            style={{
              width: i === index ? 26 : 10,
              height: 6,
              borderRadius: 999,
              background: i === index ? "#22D3EE" : "rgba(255,255,255,0.25)",
            }}
          />
        ))}
      </div>
      <div style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.75)", fontFamily: "ui-monospace, monospace" }}>
        {String(index).padStart(2, "0")} / 06
      </div>
    </div>
  );
}

function SwipeHint() {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(103,232,249,0.35)", padding: "10px 16px", borderRadius: 999, color: "rgba(255,255,255,0.9)", fontSize: 14, fontWeight: 600 }}>
      Swipe to see how MakeMyOps works
      <span style={{ color: "#22D3EE", fontSize: 18 }}>→</span>
    </div>
  );
}

/* ---------- Visuals ---------- */

function VisualHook() {
  // Disconnected systems on the left flowing into a unified MakeMyOps dashboard
  const systems = [
    { l: "Cleaning rota", s: "Excel · v14_final" },
    { l: "Security roster", s: "WhatsApp group" },
    { l: "Maintenance jobs", s: "Email inbox" },
    { l: "Front-of-house", s: "Paper sign-in" },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: 22 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {systems.map((s, i) => (
          <div key={s.l} style={{ background: "rgba(255,255,255,0.06)", border: "1px dashed rgba(255,255,255,0.25)", borderRadius: 10, padding: "10px 12px", transform: `rotate(${i % 2 === 0 ? -1.5 : 1.2}deg)` }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: "white" }}>{s.l}</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.55)" }}>{s.s}</div>
          </div>
        ))}
      </div>
      <div style={{ color: "#22D3EE", fontSize: 40, fontWeight: 800 }}>→</div>
      <div style={{ background: "white", borderRadius: 14, padding: 14, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.55)" }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>MakeMyOps · Central</div>
        <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 10 }}>All Services · One View</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
          {[
            { l: "Cleaning", v: "42" },
            { l: "Security", v: "18" },
            { l: "Maintenance", v: "11" },
            { l: "Front-of-house", v: "6" },
          ].map((k) => (
            <div key={k.l} style={{ background: "#F3F4F6", borderRadius: 8, padding: 8 }}>
              <div style={{ fontSize: 9, color: "#6B7280", textTransform: "uppercase", letterSpacing: 1 }}>{k.l}</div>
              <div style={{ fontSize: 16, fontWeight: 800 }}>{k.v} on shift</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 10, height: 6, borderRadius: 999, background: "linear-gradient(90deg,#22D3EE,#1E4FD8)" }} />
      </div>
    </div>
  );
}

function VisualServices() {
  const services = [
    { l: "Cleaning", d: "42 operatives · 9 sites", c: "#22D3EE" },
    { l: "Security", d: "18 officers · 6 sites", c: "#67E8F9" },
    { l: "Maintenance", d: "11 engineers · on call", c: "#93C5FD" },
    { l: "Front-of-house", d: "6 reception · 4 sites", c: "#E9B949" },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: 22 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {services.map((s) => (
          <div key={s.l} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(103,232,249,0.25)", borderRadius: 12, padding: 12 }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: s.c, marginBottom: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#05122E", fontWeight: 800, fontSize: 12 }}>{s.l[0]}</div>
            <div style={{ fontSize: 14, fontWeight: 800, color: "white" }}>{s.l}</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)" }}>{s.d}</div>
          </div>
        ))}
      </div>
      <div style={{ color: "#22D3EE", fontSize: 32, fontWeight: 800 }}>→</div>
      <div style={{ background: "white", borderRadius: 14, padding: 14, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.55)" }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Integrated FM Dashboard</div>
        <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 8 }}>Live Workforce · All Services</div>
        {[
          { s: "Cleaning", p: 88 },
          { s: "Security", p: 94 },
          { s: "Maintenance", p: 71 },
          { s: "Front-of-house", p: 100 },
        ].map((r) => (
          <div key={r.s} style={{ padding: "6px 0", borderTop: "1px solid #F3F4F6", display: "flex", alignItems: "center", gap: 8, fontSize: 12 }}>
            <span style={{ minWidth: 110, fontWeight: 700 }}>{r.s}</span>
            <div style={{ flex: 1, height: 6, background: "#EEF2F7", borderRadius: 999, overflow: "hidden" }}>
              <div style={{ width: `${r.p}%`, height: "100%", background: "linear-gradient(90deg,#22D3EE,#1E4FD8)" }} />
            </div>
            <span style={{ fontWeight: 800, color: "#1E4FD8" }}>{r.p}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function VisualAttendance() {
  const sites = [
    { s: "Canary Wharf Tower", cov: "18 / 20", col: "#FBBF24", note: "2 missing" },
    { s: "Manchester Office Park", cov: "12 / 12", col: "#34D399", note: "Full cover" },
    { s: "Birmingham Retail HQ", cov: "9 / 10", col: "#FBBF24", note: "1 late" },
    { s: "Leeds Client Site", cov: "8 / 8", col: "#34D399", note: "Full cover" },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 22, alignItems: "center" }}>
      <div style={{ background: "white", borderRadius: 14, padding: 14, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.5)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Shift Schedule · Today</div>
            <div style={{ fontSize: 15, fontWeight: 800 }}>Site Coverage Overview</div>
          </div>
          <div style={{ fontSize: 10, color: "#6B7280", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ height: 8, width: 8, borderRadius: 999, background: "#10B981" }} /> Live
          </div>
        </div>
        {sites.map((r) => (
          <div key={r.s} style={{ padding: "10px 0", borderTop: "1px solid #F3F4F6", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>{r.s}</div>
              <div style={{ fontSize: 11, color: "#6B7280" }}>{r.note}</div>
            </div>
            <div style={{ fontSize: 12, fontWeight: 800, color: r.col }}>{r.cov}</div>
          </div>
        ))}
      </div>
      <div style={{ background: "#0B1B3A", borderRadius: 30, padding: 10, boxShadow: "0 30px 60px -20px rgba(0,0,0,0.7)", border: "8px solid #0B1B3A" }}>
        <div style={{ width: 210, background: "linear-gradient(180deg,#05122E,#0B1B3A)", borderRadius: 20, padding: 12, color: "white" }}>
          <div style={{ fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "#67E8F9" }}>GPS Check-In</div>
          <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 8 }}>Canary Wharf</div>
          <div style={{ height: 110, borderRadius: 12, background: "linear-gradient(135deg, rgba(34,211,238,0.28), rgba(30,79,216,0.32))", position: "relative", marginBottom: 8, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 24, borderRadius: 999, border: "2px dashed rgba(103,232,249,0.55)" }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ height: 12, width: 12, borderRadius: 999, background: "#34D399", boxShadow: "0 0 0 7px rgba(52,211,153,0.25)" }} />
            </div>
          </div>
          <div style={{ background: "#34D399", color: "#05122E", padding: "8px 10px", borderRadius: 8, textAlign: "center", fontWeight: 800, fontSize: 11 }}>Confirm check-in</div>
        </div>
      </div>
    </div>
  );
}

function VisualIncidents() {
  const incidents = [
    { t: "Lift out of service · Level 4", s: "Canary Wharf Tower", tag: "Maintenance", col: "#FBBF24" },
    { t: "Spillage reported · Lobby", s: "Manchester Office Park", tag: "Cleaning", col: "#22D3EE" },
    { t: "Access door alarm", s: "Birmingham Retail HQ", tag: "Security", col: "#93C5FD" },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 22, alignItems: "center" }}>
      <div style={{ background: "white", borderRadius: 14, padding: 14, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.5)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Operational Log</div>
            <div style={{ fontSize: 15, fontWeight: 800 }}>Recent Site Reports</div>
          </div>
          <div style={{ fontSize: 10, color: "#6B7280" }}>Reviewed by Operations</div>
        </div>
        {incidents.map((r) => (
          <div key={r.t} style={{ padding: "10px 0", borderTop: "1px solid #F3F4F6", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>{r.t}</div>
              <div style={{ fontSize: 11, color: "#6B7280" }}>{r.s}</div>
            </div>
            <span style={{ fontSize: 10, fontWeight: 800, background: r.col, color: "#05122E", padding: "4px 8px", borderRadius: 999 }}>{r.tag}</span>
          </div>
        ))}
        <div style={{ marginTop: 8, fontSize: 10, color: "#6B7280" }}>Records support operational review · not a legal-compliance service.</div>
      </div>
      <div style={{ background: "#0B1B3A", borderRadius: 30, padding: 10, boxShadow: "0 30px 60px -20px rgba(0,0,0,0.7)", border: "8px solid #0B1B3A" }}>
        <div style={{ width: 210, background: "linear-gradient(180deg,#05122E,#0B1B3A)", borderRadius: 20, padding: 12, color: "white" }}>
          <div style={{ fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "#67E8F9" }}>Report Incident</div>
          <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 8 }}>Canary Wharf · L4</div>
          <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 10, padding: 8, marginBottom: 6 }}>
            <div style={{ fontSize: 9, color: "#67E8F9" }}>Type</div>
            <div style={{ fontSize: 11, fontWeight: 700 }}>Lift fault</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 10, padding: 8, marginBottom: 8 }}>
            <div style={{ fontSize: 9, color: "#67E8F9" }}>Notes</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.8)" }}>Passenger lift 2 not responding on Level 4.</div>
          </div>
          <div style={{ height: 46, borderRadius: 8, background: "linear-gradient(135deg,#1E293B,#334155)", marginBottom: 6 }} />
          <div style={{ background: "#22D3EE", color: "#05122E", padding: "8px 10px", borderRadius: 8, textAlign: "center", fontWeight: 800, fontSize: 11 }}>Send to Ops</div>
        </div>
      </div>
    </div>
  );
}

function VisualTimesheets() {
  const contracts = [
    { s: "Canary Wharf Tower", planned: 480, actual: 492 },
    { s: "Manchester Office Park", planned: 320, actual: 318 },
    { s: "Birmingham Retail HQ", planned: 260, actual: 274 },
    { s: "Leeds Client Site", planned: 200, actual: 200 },
  ];
  return (
    <div style={{ background: "white", borderRadius: 16, padding: 20, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.5)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Weekly Timesheets</div>
          <div style={{ fontSize: 18, fontWeight: 800 }}>Client Contracts · Week 42</div>
        </div>
        <div style={{ fontSize: 11, color: "#6B7280" }}>Planned vs Actual hours</div>
      </div>
      {contracts.map((r) => {
        const over = r.actual - r.planned;
        const max = 550;
        return (
          <div key={r.s} style={{ padding: "8px 0", borderTop: "1px solid #F3F4F6" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 6 }}>
              <span style={{ fontWeight: 700 }}>{r.s}</span>
              <span style={{ color: over > 0 ? "#B45309" : over < 0 ? "#6B7280" : "#059669", fontWeight: 700 }}>
                {r.actual}h {over > 0 ? `· +${over}h over plan` : over < 0 ? `· ${over}h under` : "· on plan"}
              </span>
            </div>
            <div style={{ position: "relative", height: 10, borderRadius: 999, background: "#EEF2F7", overflow: "hidden" }}>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(r.planned / max) * 100}%`, background: "#93C5FD" }} />
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(r.actual / max) * 100}%`, background: over > 0 ? "#F59E0B" : "#1E4FD8", opacity: 0.9, mixBlendMode: "multiply" }} />
            </div>
          </div>
        );
      })}
      <div style={{ marginTop: 12, display: "flex", gap: 12, fontSize: 11, color: "#6B7280" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ width: 10, height: 10, background: "#93C5FD", borderRadius: 2 }} />Planned</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ width: 10, height: 10, background: "#1E4FD8", borderRadius: 2 }} />Actual</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ width: 10, height: 10, background: "#F59E0B", borderRadius: 2 }} />Over plan</span>
      </div>
    </div>
  );
}

function VisualDemoSummary() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 20, alignItems: "center" }}>
      <div style={{ background: "white", borderRadius: 16, padding: 18, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.5)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Live FM Dashboard</div>
            <div style={{ fontSize: 15, fontWeight: 800 }}>All Contracts · All Services</div>
          </div>
          <div style={{ fontSize: 10, color: "#6B7280", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ height: 8, width: 8, borderRadius: 999, background: "#10B981" }} /> Live
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 10 }}>
          {[
            { l: "Contracts", v: "18" },
            { l: "Sites", v: "34" },
            { l: "On shift", v: "212" },
            { l: "Open jobs", v: "7" },
          ].map((k) => (
            <div key={k.l} style={{ background: "#F3F4F6", borderRadius: 8, padding: 8 }}>
              <div style={{ fontSize: 9, color: "#6B7280", textTransform: "uppercase", letterSpacing: 1 }}>{k.l}</div>
              <div style={{ fontSize: 18, fontWeight: 800 }}>{k.v}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 6 }}>
          {[
            { s: "Canary Wharf Tower", n: "Cleaning · Security", p: 92 },
            { s: "Manchester Office Park", n: "Cleaning · FOH", p: 84 },
            { s: "Birmingham Retail HQ", n: "Security · Maint.", p: 76 },
          ].map((r) => (
            <div key={r.s} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "6px 0", borderTop: "1px solid #F3F4F6", fontSize: 12 }}>
              <span style={{ fontWeight: 700, minWidth: 170 }}>{r.s}</span>
              <span style={{ color: "#6B7280", fontSize: 11 }}>{r.n}</span>
              <div style={{ flex: 1, height: 6, background: "#EEF2F7", borderRadius: 999, overflow: "hidden" }}>
                <div style={{ width: `${r.p}%`, height: "100%", background: "linear-gradient(90deg,#22D3EE,#1E4FD8)" }} />
              </div>
              <span style={{ fontWeight: 800, color: "#1E4FD8" }}>{r.p}%</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <div style={{ background: "#0B1B3A", borderRadius: 32, padding: 12, boxShadow: "0 30px 60px -20px rgba(0,0,0,0.7)", border: "8px solid #0B1B3A" }}>
          <div style={{ width: 220, background: "linear-gradient(180deg,#05122E,#0B1B3A)", borderRadius: 22, padding: 12, color: "white" }}>
            <div style={{ fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "#67E8F9" }}>Today</div>
            <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 8 }}>Hi, Priya</div>
            {[
              { s: "Canary Wharf · Cleaning", t: "06:00 – 10:00", st: "Now" },
              { s: "Manchester · FOH", t: "12:00 – 16:00", st: "Next" },
            ].map((c) => (
              <div key={c.s} style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: 8, marginBottom: 6 }}>
                <div style={{ fontSize: 9, color: "#67E8F9" }}>{c.st}</div>
                <div style={{ fontSize: 11, fontWeight: 700 }}>{c.s}</div>
                <div style={{ fontSize: 9, color: "rgba(255,255,255,0.6)" }}>{c.t}</div>
              </div>
            ))}
            <div style={{ marginTop: 6, background: "#22D3EE", color: "#05122E", padding: "8px 10px", borderRadius: 8, textAlign: "center", fontWeight: 800, fontSize: 11 }}>Check In</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function renderVisual(index: number) {
  switch (index) {
    case 1: return <VisualHook />;
    case 2: return <VisualServices />;
    case 3: return <VisualAttendance />;
    case 4: return <VisualIncidents />;
    case 5: return <VisualTimesheets />;
    case 6: return <VisualDemoSummary />;
    default: return null;
  }
}

export function FacilitiesCarouselCard({ card, w = 1080, h = 1080 }: { card: FacilitiesCard; w?: number; h?: number }) {
  const padX = 72;
  const padT = 64;
  const padB = 64;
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
        boxSizing: "border-box",
      }}
    >
      <Grid w={w} h={h} />
      <div style={{ position: "relative", height: "100%", padding: `${padT}px ${padX}px ${padB}px`, display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <BrandStamp light />
          <ZaamEndorsement light />
        </div>

        <div>
          <div style={{ fontSize: 14, letterSpacing: 3, textTransform: "uppercase", color: "#22D3EE", fontWeight: 800 }}>{card.eyebrow}</div>
          <h1 style={{ fontSize: 50, fontWeight: 800, lineHeight: 1.05, margin: "10px 0 12px", letterSpacing: -0.5, maxWidth: 940 }}>
            {card.headline}
          </h1>
          <p style={{ fontSize: 20, color: "rgba(255,255,255,0.78)", margin: 0, maxWidth: 900 }}>{card.supporting}</p>
        </div>

        <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
          <div style={{ width: "100%" }}>{renderVisual(card.index)}</div>
        </div>

        {card.tags && card.tags.length > 0 && (
          <FeatureTags items={card.tags} light />
        )}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <CardIndicator index={card.index} />
          {card.final ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
              <CTABadge label="Book a Free Demo" />
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>
                07990 383874 · info@zaamaitech.com
              </div>
            </div>
          ) : (
            <SwipeHint />
          )}
        </div>
      </div>
    </div>
  );
}
