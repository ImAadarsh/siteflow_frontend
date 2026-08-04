import { BrandStamp, ZaamEndorsement, CTABadge, FeatureTags } from "./AdVisuals";

export type ConstructionCard = {
  slug: string;
  name: string;
  index: number; // 1..6
  eyebrow: string;
  headline: string;
  supporting: string;
  tags?: string[];
  final?: boolean;
};

export const CONSTRUCTION_CARDS: ConstructionCard[] = [
  {
    slug: "01-hook",
    name: "Opening Hook",
    index: 1,
    eyebrow: "Construction Labour",
    headline: "Do You Know Exactly Who Attended Each Site Today?",
    supporting: "Replace paper attendance sheets with clearer workforce visibility.",
    tags: ["Paper Sheets", "Mobile Check-In", "Live Dashboard"],
  },
  {
    slug: "02-allocation",
    name: "Worker Allocation",
    index: 2,
    eyebrow: "Worker Allocation",
    headline: "Allocate the Right Workers to Every Project",
    supporting: "Manage construction sites, labour teams and daily shifts in one platform.",
    tags: ["Worker Allocation", "Multiple Projects", "Shift Planning"],
  },
  {
    slug: "03-attendance",
    name: "Site Attendance",
    index: 3,
    eyebrow: "Site Attendance",
    headline: "Verify Attendance at the Assigned Job Site",
    supporting: "Record check-in, check-out and working locations more clearly.",
    tags: ["GPS Check-In", "Site Attendance", "Shift Records"],
  },
  {
    slug: "04-hours",
    name: "Hours & Overtime",
    index: 4,
    eyebrow: "Hours & Overtime",
    headline: "Reduce Labour-Hour and Overtime Disputes",
    supporting: "Compare planned shifts with recorded attendance and working hours.",
    tags: ["Recorded Hours", "Overtime Visibility", "Timesheet Support"],
  },
  {
    slug: "05-worker-records",
    name: "Worker Records",
    index: 5,
    eyebrow: "Worker Records",
    headline: "Keep Worker Records Connected to Every Site",
    supporting: "Organise workforce profiles, documents and project history.",
    tags: ["Worker Profiles", "Document Records", "Project History"],
  },
  {
    slug: "06-demo",
    name: "Final CTA",
    index: 6,
    eyebrow: "Book a Free Demo",
    headline: "Manage More Construction Projects Without Losing Labour Control",
    supporting: "Manage workers, shifts and sites from one powerful platform.",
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
        <pattern id="cg" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M60 0H0V60" fill="none" stroke="#22D3EE" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width={w} height={h} fill="url(#cg)" />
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

/* ---------- Visuals per card ---------- */

function VisualHook() {
  // Paper attendance sheet + arrow + phone check-in
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: 24 }}>
      {/* Paper */}
      <div style={{ background: "#F5EFDD", color: "#3B2E13", borderRadius: 10, padding: 18, boxShadow: "0 20px 40px -18px rgba(0,0,0,0.6)", transform: "rotate(-3deg)" }}>
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase", color: "#7B5E1A", marginBottom: 8 }}>Site Attendance</div>
        <div style={{ borderBottom: "1px solid #C8B47A", padding: "6px 0", fontSize: 13, display: "flex", justifyContent: "space-between" }}><span>D. Brooks</span><span style={{ color: "#8A6A1F" }}>✓ 07:58</span></div>
        <div style={{ borderBottom: "1px solid #C8B47A", padding: "6px 0", fontSize: 13, display: "flex", justifyContent: "space-between" }}><span>A. Khan</span><span style={{ color: "#8A6A1F" }}>—</span></div>
        <div style={{ borderBottom: "1px solid #C8B47A", padding: "6px 0", fontSize: 13, display: "flex", justifyContent: "space-between" }}><span>M. Lewis</span><span style={{ color: "#8A6A1F" }}>???</span></div>
        <div style={{ padding: "6px 0", fontSize: 13, display: "flex", justifyContent: "space-between" }}><span>S. Taylor</span><span style={{ color: "#B91C1C" }}>Late?</span></div>
        <div style={{ marginTop: 6, fontSize: 11, color: "#8A6A1F" }}>Signed: ______________</div>
      </div>
      <div style={{ color: "#22D3EE", fontSize: 40, fontWeight: 800 }}>→</div>
      {/* Phone check-in */}
      <div style={{ background: "#0B1B3A", borderRadius: 26, padding: 12, boxShadow: "0 20px 40px -18px rgba(0,0,0,0.7)", border: "6px solid #0B1B3A", justifySelf: "start" }}>
        <div style={{ width: 200, background: "linear-gradient(180deg,#05122E,#0B1B3A)", borderRadius: 18, padding: 12, color: "white" }}>
          <div style={{ fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "#67E8F9" }}>GPS Check-In</div>
          <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 8 }}>Site 12 · Riverside</div>
          <div style={{ height: 90, borderRadius: 10, background: "linear-gradient(135deg, rgba(34,211,238,0.28), rgba(30,79,216,0.28))", position: "relative", marginBottom: 8 }}>
            <div style={{ position: "absolute", inset: 18, borderRadius: 999, border: "2px dashed rgba(103,232,249,0.6)" }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ height: 10, width: 10, borderRadius: 999, background: "#34D399", boxShadow: "0 0 0 6px rgba(52,211,153,0.25)" }} />
            </div>
          </div>
          <div style={{ background: "#34D399", color: "#05122E", padding: "8px 10px", borderRadius: 8, textAlign: "center", fontWeight: 800, fontSize: 11 }}>Confirm check-in</div>
        </div>
      </div>
    </div>
  );
}

function VisualAllocation() {
  const projects = [
    { n: "Project · Manchester Tower", crew: "12 workers", tag: "Ongoing" },
    { n: "Project · Birmingham Depot", crew: "8 workers", tag: "Today" },
    { n: "Project · London Riverside", crew: "16 workers", tag: "Scheduled" },
  ];
  const workers = ["D. Brooks", "A. Khan", "M. Lewis", "S. Taylor"];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 20 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {projects.map((p) => (
          <div key={p.n} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(103,232,249,0.25)", borderRadius: 14, padding: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 12, color: "#67E8F9", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>{p.tag}</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: "white" }}>{p.n}</div>
              </div>
              <div style={{ background: "#22D3EE", color: "#05122E", padding: "6px 10px", borderRadius: 999, fontSize: 12, fontWeight: 800 }}>{p.crew}</div>
            </div>
            <div style={{ marginTop: 10, display: "flex", gap: -6 }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} style={{ width: 22, height: 22, borderRadius: 999, background: `hsl(${180 + i * 22} 70% 60%)`, border: "2px solid #0B1B3A", marginLeft: i === 0 ? 0 : -6 }} />
              ))}
              <div style={{ marginLeft: 8, alignSelf: "center", fontSize: 11, color: "rgba(255,255,255,0.7)" }}>PPE-ready crew assigned</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 14, padding: 14 }}>
        <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#67E8F9", fontWeight: 700, marginBottom: 10 }}>Assign workers</div>
        {workers.map((w, i) => (
          <div key={w} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderTop: i === 0 ? "none" : "1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 30, height: 30, borderRadius: 999, background: `hsl(${200 + i * 30} 70% 60%)`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "#05122E", fontSize: 12 }}>{w[0]}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "white" }}>{w}</div>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)" }}>Site Operative · PPE</div>
              </div>
            </div>
            <div style={{ fontSize: 11, background: "rgba(34,211,238,0.15)", color: "#22D3EE", padding: "4px 8px", borderRadius: 999, fontWeight: 700 }}>Assign</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VisualAttendance() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 22, alignItems: "center" }}>
      <div style={{ background: "#0B1B3A", borderRadius: 32, padding: 12, boxShadow: "0 30px 60px -20px rgba(0,0,0,0.7)", border: "8px solid #0B1B3A" }}>
        <div style={{ width: 240, background: "linear-gradient(180deg,#05122E,#0B1B3A)", borderRadius: 22, padding: 14, color: "white" }}>
          <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "#67E8F9" }}>GPS Check-In</div>
          <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 10 }}>Manchester Tower</div>
          <div style={{ height: 150, borderRadius: 14, background: "linear-gradient(135deg, rgba(34,211,238,0.28), rgba(30,79,216,0.32))", position: "relative", marginBottom: 10, overflow: "hidden" }}>
            <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.4 }}>
              <path d="M0 90 Q 60 60 120 90 T 240 80" stroke="#67E8F9" strokeWidth="1.5" fill="none" />
              <path d="M0 110 Q 80 130 160 100 T 240 120" stroke="#67E8F9" strokeWidth="1.5" fill="none" />
            </svg>
            <div style={{ position: "absolute", inset: 30, borderRadius: 999, border: "2px dashed rgba(103,232,249,0.55)" }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 6 }}>
              <span style={{ height: 14, width: 14, borderRadius: 999, background: "#34D399", boxShadow: "0 0 0 8px rgba(52,211,153,0.25)" }} />
              <span style={{ fontSize: 10, color: "white", fontWeight: 700, background: "rgba(0,0,0,0.35)", padding: "2px 6px", borderRadius: 6 }}>On site · 08:02</span>
            </div>
          </div>
          <div style={{ background: "#34D399", color: "#05122E", padding: "10px 12px", borderRadius: 10, textAlign: "center", fontWeight: 800, fontSize: 12 }}>Confirm check-in</div>
        </div>
      </div>
      <div style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 14, padding: 14 }}>
        <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#67E8F9", fontWeight: 700 }}>Supervisor View · Today</div>
        {[
          { n: "D. Brooks", s: "Manchester Tower", t: "In · 08:02", c: "#34D399" },
          { n: "A. Khan", s: "Manchester Tower", t: "In · 07:58", c: "#34D399" },
          { n: "M. Lewis", s: "Birmingham Depot", t: "In · 08:10", c: "#34D399" },
          { n: "S. Taylor", s: "London Riverside", t: "Late · 08:24", c: "#FBBF24" },
        ].map((r) => (
          <div key={r.n} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "white" }}>{r.n}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>{r.s}</div>
            </div>
            <div style={{ fontSize: 11, fontWeight: 800, color: r.c }}>{r.t}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VisualHours() {
  const rows = [
    { n: "D. Brooks", planned: 40, actual: 42 },
    { n: "A. Khan", planned: 40, actual: 39 },
    { n: "M. Lewis", planned: 40, actual: 48 },
    { n: "S. Taylor", planned: 40, actual: 40 },
  ];
  return (
    <div style={{ background: "white", borderRadius: 16, padding: 20, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.5)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Weekly Timesheet</div>
          <div style={{ fontSize: 18, fontWeight: 800 }}>Manchester Tower · Week 42</div>
        </div>
        <div style={{ fontSize: 11, color: "#6B7280" }}>Planned vs Actual</div>
      </div>
      {rows.map((r) => {
        const over = r.actual - r.planned;
        return (
          <div key={r.n} style={{ padding: "8px 0", borderTop: "1px solid #F3F4F6" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 6 }}>
              <span style={{ fontWeight: 700 }}>{r.n}</span>
              <span style={{ color: over > 0 ? "#B45309" : over < 0 ? "#6B7280" : "#059669", fontWeight: 700 }}>
                {r.actual}h {over > 0 ? `· +${over}h overtime` : over < 0 ? `· ${over}h short` : "· on plan"}
              </span>
            </div>
            <div style={{ position: "relative", height: 10, borderRadius: 999, background: "#EEF2F7", overflow: "hidden" }}>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(r.planned / 50) * 100}%`, background: "#93C5FD" }} />
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(r.actual / 50) * 100}%`, background: over > 0 ? "#F59E0B" : "#1E4FD8", opacity: 0.9, mixBlendMode: "multiply" }} />
            </div>
          </div>
        );
      })}
      <div style={{ marginTop: 12, display: "flex", gap: 12, fontSize: 11, color: "#6B7280" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ width: 10, height: 10, background: "#93C5FD", borderRadius: 2 }} />Planned</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ width: 10, height: 10, background: "#1E4FD8", borderRadius: 2 }} />Actual</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ width: 10, height: 10, background: "#F59E0B", borderRadius: 2 }} />Overtime</span>
      </div>
    </div>
  );
}

function VisualRecords() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
      <div style={{ background: "white", borderRadius: 16, padding: 18, color: "#05122E", boxShadow: "0 20px 40px -18px rgba(0,0,0,0.5)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
          <div style={{ width: 52, height: 52, borderRadius: 999, background: "linear-gradient(135deg,#22D3EE,#1E4FD8)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 800, fontSize: 18 }}>DB</div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 800 }}>Daniel Brooks</div>
            <div style={{ fontSize: 11, color: "#6B7280" }}>Site Operative · ID SF-1042</div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10 }}>
          {[
            { l: "Assigned site", v: "Manchester Tower" },
            { l: "Start date", v: "12 Mar 2024" },
            { l: "Team", v: "Groundworks A" },
            { l: "Rate", v: "£ · per hour" },
          ].map((k) => (
            <div key={k.l} style={{ background: "#F3F4F6", borderRadius: 8, padding: 8 }}>
              <div style={{ fontSize: 9, color: "#6B7280", textTransform: "uppercase", letterSpacing: 1 }}>{k.l}</div>
              <div style={{ fontSize: 12, fontWeight: 700 }}>{k.v}</div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "#1E4FD8", fontWeight: 700, marginBottom: 6 }}>Documents on file</div>
        {["ID document", "Right-to-work record", "Site induction", "PPE issue log"].map((d) => (
          <div key={d} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 0", borderTop: "1px solid #F3F4F6", fontSize: 12 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 20, height: 24, borderRadius: 3, background: "#E0E7FF", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#1E4FD8", fontWeight: 800 }}>PDF</span>
              {d}
            </span>
            <span style={{ fontSize: 10, color: "#059669", fontWeight: 700 }}>On file</span>
          </div>
        ))}
      </div>
      <div style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 16, padding: 18 }}>
        <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#67E8F9", fontWeight: 700, marginBottom: 10 }}>Project History</div>
        {[
          { s: "Manchester Tower", d: "Aug 2025 · ongoing", h: "312 h" },
          { s: "Birmingham Depot", d: "May – Jul 2025", h: "480 h" },
          { s: "London Riverside", d: "Jan – Apr 2025", h: "620 h" },
          { s: "Salford Bridge", d: "Sep – Dec 2024", h: "410 h" },
        ].map((r) => (
          <div key={r.s} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "white" }}>{r.s}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>{r.d}</div>
            </div>
            <div style={{ fontSize: 12, fontWeight: 800, color: "#22D3EE" }}>{r.h}</div>
          </div>
        ))}
        <div style={{ marginTop: 10, fontSize: 11, color: "rgba(255,255,255,0.6)" }}>General workforce document management · not a legal-compliance verification service.</div>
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
            <div style={{ fontSize: 10, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Live Dashboard</div>
            <div style={{ fontSize: 15, fontWeight: 800 }}>All Construction Projects</div>
          </div>
          <div style={{ fontSize: 10, color: "#6B7280", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ height: 8, width: 8, borderRadius: 999, background: "#10B981" }} /> Live
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 10 }}>
          {[
            { l: "Projects", v: "12" },
            { l: "Workers", v: "184" },
            { l: "On site", v: "162" },
            { l: "Late", v: "5" },
          ].map((k) => (
            <div key={k.l} style={{ background: "#F3F4F6", borderRadius: 8, padding: 8 }}>
              <div style={{ fontSize: 9, color: "#6B7280", textTransform: "uppercase", letterSpacing: 1 }}>{k.l}</div>
              <div style={{ fontSize: 18, fontWeight: 800 }}>{k.v}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 6 }}>
          {[
            { s: "Manchester Tower", n: "42 workers", p: 88 },
            { s: "Birmingham Depot", n: "28 workers", p: 74 },
            { s: "London Riverside", n: "56 workers", p: 91 },
          ].map((r) => (
            <div key={r.s} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "6px 0", borderTop: "1px solid #F3F4F6", fontSize: 12 }}>
              <span style={{ fontWeight: 700, minWidth: 150 }}>{r.s}</span>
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
            <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 8 }}>Hi, Daniel</div>
            {[
              { s: "Manchester Tower", t: "08:00 – 16:00", st: "Next" },
              { s: "Riverside · Cont.", t: "17:00 – 20:00", st: "Later" },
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
    case 2: return <VisualAllocation />;
    case 3: return <VisualAttendance />;
    case 4: return <VisualHours />;
    case 5: return <VisualRecords />;
    case 6: return <VisualDemoSummary />;
    default: return null;
  }
}

export function ConstructionCarouselCard({ card, w = 1080, h = 1080 }: { card: ConstructionCard; w?: number; h?: number }) {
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
        {/* Top bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <BrandStamp light />
          <ZaamEndorsement light />
        </div>

        {/* Headline block */}
        <div>
          <div style={{ fontSize: 14, letterSpacing: 3, textTransform: "uppercase", color: "#22D3EE", fontWeight: 800 }}>{card.eyebrow}</div>
          <h1 style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.05, margin: "10px 0 12px", letterSpacing: -0.5, maxWidth: 940 }}>
            {card.headline}
          </h1>
          <p style={{ fontSize: 20, color: "rgba(255,255,255,0.78)", margin: 0, maxWidth: 900 }}>{card.supporting}</p>
        </div>

        {/* Visual */}
        <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
          <div style={{ width: "100%" }}>{renderVisual(card.index)}</div>
        </div>

        {/* Tags */}
        {card.tags && card.tags.length > 0 && (
          <FeatureTags items={card.tags} light />
        )}

        {/* Bottom bar */}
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
