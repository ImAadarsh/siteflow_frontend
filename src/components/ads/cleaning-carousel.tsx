import { BrandStamp, ZaamEndorsement, CTABadge, FeatureTags } from "./AdVisuals";

export type CleaningCard = {
  slug: string;
  name: string;
  index: number;
  eyebrow: string;
  headline: string;
  supporting: string;
  tags?: string[];
  final?: boolean;
};

export const CLEANING_CARDS: CleaningCard[] = [
  {
    slug: "01-hook",
    name: "Opening Hook",
    index: 1,
    eyebrow: "Commercial Cleaning",
    headline: "Client Calls to Say the Cleaner Never Turned Up?",
    supporting: "Replace missed visits and awkward phone calls with real visibility.",
  },
  {
    slug: "02-scheduling",
    name: "Cleaner Scheduling",
    index: 2,
    eyebrow: "Cleaner Scheduling",
    headline: "Plan Every Cleaner, Every Site, Every Visit",
    supporting: "Build rotas across contracts and see coverage gaps before clients do.",
    tags: ["Visit Planning", "Cleaner Rotas", "Contract Coverage"],
  },
  {
    slug: "03-attendance",
    name: "GPS Attendance",
    index: 3,
    eyebrow: "GPS Attendance",
    headline: "Know the Moment a Cleaner Arrives on Site",
    supporting: "GPS check-in and check-out replace paper sheets and \"I was there\" disputes.",
    tags: ["GPS Check-In", "Live Visits", "Missed-Visit Alerts"],
  },
  {
    slug: "04-proof-of-work",
    name: "Proof of Work",
    index: 4,
    eyebrow: "Proof of Work",
    headline: "Photo Proof and Digital Checklists From Every Visit",
    supporting: "Cleaners submit photos and complete checklists on the app after every job.",
    tags: ["Photo Proof", "Task Checklists", "Client Reports"],
  },
  {
    slug: "05-timesheets",
    name: "Timesheets & Payroll",
    index: 5,
    eyebrow: "Timesheets & Payroll",
    headline: "Turn Verified Visits Into Accurate Timesheets",
    supporting: "Connect scheduled visits with attendance to reduce payroll admin.",
    tags: ["Verified Hours", "Payroll Export", "Contract Costs"],
  },
  {
    slug: "06-demo",
    name: "Final CTA",
    index: 6,
    eyebrow: "Book a Free Demo",
    headline: "Win More Cleaning Contracts Without Losing Control",
    supporting: "Manage cleaners, visits and clients from one workforce platform.",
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
        <pattern id="clg" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M60 0H0V60" fill="none" stroke="#22D3EE" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width={w} height={h} fill="url(#clg)" />
    </svg>
  );
}

function CardIndicator({ index }: { index: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ display: "flex", gap: 6 }}>
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <span key={i} style={{ width: i === index ? 26 : 10, height: 6, borderRadius: 999, background: i === index ? "#22D3EE" : "rgba(255,255,255,0.25)" }} />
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
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: 22 }}>
      <div style={{ background: "#0F172A", borderRadius: 14, padding: 12, border: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: "#22D3EE", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>Client Email · Head Office</div>
        <div style={{ background: "#1F2937", borderRadius: 10, padding: 10, marginBottom: 6 }}>
          <div style={{ fontSize: 10, color: "#67E8F9" }}>From: facilities@clientco.uk</div>
          <div style={{ fontSize: 12, color: "white", fontWeight: 700, marginTop: 4 }}>Cleaner didn't arrive again</div>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.7)", marginTop: 4 }}>Third missed visit this month. Please call urgently.</div>
        </div>
        <div style={{ fontSize: 10, color: "#F87171" }}>No check-in recorded · 07:45 slot</div>
      </div>
      <div style={{ color: "#22D3EE", fontSize: 40, fontWeight: 800 }}>→</div>
      <div style={{ background: "white", borderRadius: 14, padding: 14, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.55)" }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>MakeMyOps · Live Visits</div>
        <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 10 }}>Morning Visits · Today</div>
        {[
          { s: "ClientCo · Head Office", g: "L. Meyer", st: "On site · 06:58", c: "#10B981" },
          { s: "Retail Store · Zone A", g: "P. Nowak", st: "On site · 07:02", c: "#10B981" },
          { s: "Office Park · Building 3", g: "M. Rossi", st: "Missed visit", c: "#EF4444" },
        ].map((r) => (
          <div key={r.s} style={{ padding: "6px 0", borderTop: "1px solid #F3F4F6", fontSize: 11 }}>
            <div style={{ fontWeight: 800 }}>{r.s}</div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "#6B7280" }}>{r.g}</span>
              <span style={{ color: r.c, fontWeight: 700 }}>{r.st}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VisualScheduling() {
  const rows = [
    { g: "L. Meyer", s1: "Head Office", s2: "Head Office", s3: "Head Office", s4: "Off" },
    { g: "P. Nowak", s1: "Retail A", s2: "Retail A", s3: "Off", s4: "Retail A" },
    { g: "M. Rossi", s1: "Office Park", s2: "Off", s3: "Office Park", s4: "Office Park" },
    { g: "A. Petrov", s1: "Off", s2: "School B", s3: "School B", s4: "School B" },
  ];
  return (
    <div style={{ background: "white", borderRadius: 16, padding: 18, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.5)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Cleaner Rota · Week 42</div>
          <div style={{ fontSize: 18, fontWeight: 800 }}>Visit Schedule</div>
        </div>
        <div style={{ fontSize: 11, color: "#6B7280" }}>Early mornings · 06:00–09:00</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr 1fr 1fr", gap: 6, fontSize: 11 }}>
        {["Cleaner", "Mon", "Tue", "Wed", "Thu"].map((h) => (
          <div key={h} style={{ fontWeight: 800, color: "#6B7280", padding: 6 }}>{h}</div>
        ))}
        {rows.map((r) => (
          <>
            <div style={{ fontWeight: 700, padding: 6 }}>{r.g}</div>
            {[r.s1, r.s2, r.s3, r.s4].map((c, i) => (
              <div key={i} style={{ background: c === "Off" ? "#F3F4F6" : "#DCFCE7", color: c === "Off" ? "#6B7280" : "#166534", borderRadius: 6, padding: 6, fontWeight: 700 }}>{c}</div>
            ))}
          </>
        ))}
      </div>
      <div style={{ marginTop: 12, background: "#FEF3C7", color: "#92400E", padding: 8, borderRadius: 8, fontSize: 11, fontWeight: 700 }}>
        Coverage gap · Retail A · Wed AM · assign cleaner
      </div>
    </div>
  );
}

function VisualAttendance() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 22, alignItems: "center" }}>
      <div style={{ background: "white", borderRadius: 14, padding: 14, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.5)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Live Visits · This Morning</div>
            <div style={{ fontSize: 15, fontWeight: 800 }}>Cleaner Check-Ins</div>
          </div>
          <div style={{ fontSize: 10, color: "#6B7280", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ height: 8, width: 8, borderRadius: 999, background: "#10B981" }} /> Live
          </div>
        </div>
        {[
          { s: "ClientCo · Head Office", g: "L. Meyer", t: "06:58", st: "On site", c: "#10B981" },
          { s: "Retail Store · Zone A", g: "P. Nowak", t: "07:02", st: "On site", c: "#10B981" },
          { s: "Office Park · Bldg 3", g: "M. Rossi", t: "—", st: "Missed", c: "#EF4444" },
          { s: "School B · West", g: "A. Petrov", t: "06:55", st: "On site", c: "#10B981" },
        ].map((r) => (
          <div key={r.s} style={{ padding: "8px 0", borderTop: "1px solid #F3F4F6", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700 }}>{r.s}</div>
              <div style={{ fontSize: 10, color: "#6B7280" }}>{r.g} · {r.t}</div>
            </div>
            <span style={{ fontSize: 10, fontWeight: 800, color: "white", background: r.c, padding: "4px 8px", borderRadius: 999 }}>{r.st}</span>
          </div>
        ))}
      </div>
      <div style={{ background: "#0B1B3A", borderRadius: 30, padding: 10, boxShadow: "0 30px 60px -20px rgba(0,0,0,0.7)", border: "8px solid #0B1B3A" }}>
        <div style={{ width: 210, background: "linear-gradient(180deg,#05122E,#0B1B3A)", borderRadius: 20, padding: 12, color: "white" }}>
          <div style={{ fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "#67E8F9" }}>Check In</div>
          <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 8 }}>ClientCo · HO</div>
          <div style={{ height: 110, borderRadius: 12, background: "linear-gradient(135deg, rgba(34,211,238,0.28), rgba(30,79,216,0.32))", position: "relative", marginBottom: 8, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 24, borderRadius: 999, border: "2px dashed rgba(103,232,249,0.55)" }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ height: 12, width: 12, borderRadius: 999, background: "#34D399", boxShadow: "0 0 0 7px rgba(52,211,153,0.25)" }} />
            </div>
          </div>
          <div style={{ background: "#34D399", color: "#05122E", padding: "8px 10px", borderRadius: 8, textAlign: "center", fontWeight: 800, fontSize: 11 }}>Start visit</div>
        </div>
      </div>
    </div>
  );
}

function VisualProof() {
  const tasks = [
    { t: "Reception · vacuumed", d: true },
    { t: "Kitchen · sanitised", d: true },
    { t: "Meeting rooms · restocked", d: true },
    { t: "Washrooms · deep clean", d: false },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 22, alignItems: "center" }}>
      <div style={{ background: "white", borderRadius: 14, padding: 14, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.5)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Visit Checklist</div>
            <div style={{ fontSize: 15, fontWeight: 800 }}>ClientCo · Head Office</div>
          </div>
          <div style={{ fontSize: 10, color: "#6B7280" }}>Submitted 08:42</div>
        </div>
        {tasks.map((r) => (
          <div key={r.t} style={{ padding: "8px 0", borderTop: "1px solid #F3F4F6", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 12, fontWeight: 700 }}>{r.t}</div>
            <span style={{ fontSize: 10, fontWeight: 800, color: r.d ? "#065F46" : "#92400E", background: r.d ? "#D1FAE5" : "#FEF3C7", padding: "4px 8px", borderRadius: 999 }}>{r.d ? "Complete" : "Pending"}</span>
          </div>
        ))}
        <div style={{ marginTop: 10, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 6 }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ height: 64, borderRadius: 8, background: "linear-gradient(135deg,#CBD5E1,#94A3B8)", position: "relative" }}>
              <span style={{ position: "absolute", bottom: 4, left: 6, fontSize: 9, color: "white", fontWeight: 800 }}>Photo {i + 1}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ background: "#0B1B3A", borderRadius: 30, padding: 10, boxShadow: "0 30px 60px -20px rgba(0,0,0,0.7)", border: "8px solid #0B1B3A" }}>
        <div style={{ width: 210, background: "linear-gradient(180deg,#05122E,#0B1B3A)", borderRadius: 20, padding: 12, color: "white" }}>
          <div style={{ fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "#67E8F9" }}>Task Photo</div>
          <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 8 }}>Kitchen sanitised</div>
          <div style={{ height: 120, borderRadius: 10, background: "linear-gradient(135deg,#334155,#1E293B)" }} />
          <div style={{ marginTop: 8, background: "#22D3EE", color: "#05122E", padding: "8px 10px", borderRadius: 8, textAlign: "center", fontWeight: 800, fontSize: 11 }}>Attach & submit</div>
        </div>
      </div>
    </div>
  );
}

function VisualTimesheets() {
  const contracts = [
    { s: "ClientCo · Head Office", planned: 220, actual: 224 },
    { s: "Retail Store · Zone A", planned: 180, actual: 176 },
    { s: "Office Park · Bldg 3", planned: 160, actual: 172 },
    { s: "School B · West", planned: 120, actual: 120 },
  ];
  return (
    <div style={{ background: "white", borderRadius: 16, padding: 20, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.5)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Cleaning Timesheets</div>
          <div style={{ fontSize: 18, fontWeight: 800 }}>Contracts · Week 42</div>
        </div>
        <div style={{ fontSize: 11, color: "#6B7280" }}>Planned vs Verified hours</div>
      </div>
      {contracts.map((r) => {
        const over = r.actual - r.planned;
        const max = 260;
        return (
          <div key={r.s} style={{ padding: "8px 0", borderTop: "1px solid #F3F4F6" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 6 }}>
              <span style={{ fontWeight: 700 }}>{r.s}</span>
              <span style={{ color: over > 0 ? "#B45309" : over < 0 ? "#6B7280" : "#059669", fontWeight: 700 }}>
                {r.actual}h {over > 0 ? `· +${over}h over` : over < 0 ? `· ${over}h under` : "· on plan"}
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
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ width: 10, height: 10, background: "#1E4FD8", borderRadius: 2 }} />Verified</span>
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
            <div style={{ fontSize: 10, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Cleaning Operations · Live</div>
            <div style={{ fontSize: 15, fontWeight: 800 }}>All Contracts · All Visits</div>
          </div>
          <div style={{ fontSize: 10, color: "#6B7280", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ height: 8, width: 8, borderRadius: 999, background: "#10B981" }} /> Live
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 10 }}>
          {[
            { l: "Contracts", v: "36" },
            { l: "Sites", v: "58" },
            { l: "On visit", v: "84" },
            { l: "Alerts", v: "1" },
          ].map((k) => (
            <div key={k.l} style={{ background: "#F3F4F6", borderRadius: 8, padding: 8 }}>
              <div style={{ fontSize: 9, color: "#6B7280", textTransform: "uppercase", letterSpacing: 1 }}>{k.l}</div>
              <div style={{ fontSize: 18, fontWeight: 800 }}>{k.v}</div>
            </div>
          ))}
        </div>
        {[
          { s: "ClientCo · Head Office", n: "Daily · AM", p: 100 },
          { s: "Retail Store · Zone A", n: "Daily · early", p: 92 },
          { s: "Office Park · Bldg 3", n: "3x weekly", p: 78 },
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
      <div style={{ display: "flex", justifyContent: "center" }}>
        <div style={{ background: "#0B1B3A", borderRadius: 32, padding: 12, boxShadow: "0 30px 60px -20px rgba(0,0,0,0.7)", border: "8px solid #0B1B3A" }}>
          <div style={{ width: 220, background: "linear-gradient(180deg,#05122E,#0B1B3A)", borderRadius: 22, padding: 12, color: "white" }}>
            <div style={{ fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "#67E8F9" }}>Today</div>
            <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 8 }}>Hi, L. Meyer</div>
            {[
              { s: "ClientCo · Head Office", t: "06:30 – 09:00", st: "Now" },
              { s: "Retail Store · Zone A", t: "17:30 – 19:00", st: "Next" },
            ].map((c) => (
              <div key={c.s} style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: 8, marginBottom: 6 }}>
                <div style={{ fontSize: 9, color: "#67E8F9" }}>{c.st}</div>
                <div style={{ fontSize: 11, fontWeight: 700 }}>{c.s}</div>
                <div style={{ fontSize: 9, color: "rgba(255,255,255,0.6)" }}>{c.t}</div>
              </div>
            ))}
            <div style={{ marginTop: 6, background: "#22D3EE", color: "#05122E", padding: "8px 10px", borderRadius: 8, textAlign: "center", fontWeight: 800, fontSize: 11 }}>Start Visit</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function renderVisual(index: number) {
  switch (index) {
    case 1: return <VisualHook />;
    case 2: return <VisualScheduling />;
    case 3: return <VisualAttendance />;
    case 4: return <VisualProof />;
    case 5: return <VisualTimesheets />;
    case 6: return <VisualDemoSummary />;
    default: return null;
  }
}

export function CleaningCarouselCard({ card, w = 1080, h = 1080 }: { card: CleaningCard; w?: number; h?: number }) {
  const padX = 72;
  const padT = 64;
  const padB = 64;
  return (
    <div style={{ width: w, height: h, background: GRID_BG, position: "relative", overflow: "hidden", color: "white", fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif", boxSizing: "border-box" }}>
      <Grid w={w} h={h} />
      <div style={{ position: "relative", height: "100%", padding: `${padT}px ${padX}px ${padB}px`, display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <BrandStamp light />
          <ZaamEndorsement light />
        </div>
        <div>
          <div style={{ fontSize: 14, letterSpacing: 3, textTransform: "uppercase", color: "#22D3EE", fontWeight: 800 }}>{card.eyebrow}</div>
          <h1 style={{ fontSize: 50, fontWeight: 800, lineHeight: 1.05, margin: "10px 0 12px", letterSpacing: -0.5, maxWidth: 940 }}>{card.headline}</h1>
          <p style={{ fontSize: 20, color: "rgba(255,255,255,0.78)", margin: 0, maxWidth: 900 }}>{card.supporting}</p>
        </div>
        <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
          <div style={{ width: "100%" }}>{renderVisual(card.index)}</div>
        </div>
        {card.tags && card.tags.length > 0 && <FeatureTags items={card.tags} light />}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <CardIndicator index={card.index} />
          {card.final ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
              <CTABadge label="Book a Free Demo" />
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>07990 383874 · info@zaamaitech.com</div>
            </div>
          ) : (
            <SwipeHint />
          )}
        </div>
      </div>
    </div>
  );
}
