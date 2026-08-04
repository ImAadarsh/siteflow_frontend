import { BrandStamp, ZaamEndorsement, CTABadge, FeatureTags } from "./AdVisuals";
import vipGuard from "@/assets/makemyops/security-vip-guard.jpg";

export type SecurityCard = {
  slug: string;
  name: string;
  index: number;
  eyebrow: string;
  headline: string;
  supporting: string;
  tags?: string[];
  final?: boolean;
};

export const SECURITY_CARDS: SecurityCard[] = [
  {
    slug: "01-hook",
    name: "Opening Hook",
    index: 1,
    eyebrow: "Security Guarding",
    headline: "Your Client Shouldn't Be the First to Report a Missing Guard",
    supporting: "Track shifts, GPS attendance and site coverage in real time.",
  },
  {
    slug: "02-scheduling",
    name: "Guard Scheduling",
    index: 2,
    eyebrow: "Guard Scheduling",
    headline: "Schedule Every Guard, Every Site, Every Shift",
    supporting: "Plan rotas across contracts and see coverage gaps before they cost you.",
    tags: ["Guard Rotas", "Site Coverage", "Shift Planning"],
  },
  {
    slug: "03-attendance",
    name: "GPS Attendance",
    index: 3,
    eyebrow: "GPS Attendance",
    headline: "Know the Moment a Guard Signs On at Site",
    supporting: "GPS check-in and check-out replace phone calls and paper sheets.",
    tags: ["GPS Check-In", "Live Coverage", "Missed-Shift Alerts"],
  },
  {
    slug: "04-patrols-incidents",
    name: "Patrols & Incidents",
    index: 4,
    eyebrow: "Patrols & Incidents",
    headline: "Digital Patrol Logs and Incident Reports From One App",
    supporting: "Officers scan tags, log incidents and submit reports from their phone.",
    tags: ["Patrol Scans", "Incident Reports", "Client Records"],
  },
  {
    slug: "05-timesheets",
    name: "Timesheets & Payroll",
    index: 5,
    eyebrow: "Timesheets & Payroll",
    headline: "Turn Verified Shifts Into Accurate Timesheets",
    supporting: "Connect attendance with hours worked to reduce payroll disputes.",
    tags: ["Verified Hours", "Overtime Visibility", "Payroll Export"],
  },
  {
    slug: "06-demo",
    name: "Final CTA",
    index: 6,
    eyebrow: "Book a Free Demo",
    headline: "Run More Security Contracts Without Losing Control",
    supporting: "Manage officers, sites and shifts from one workforce platform.",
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
        <pattern id="sg" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M60 0H0V60" fill="none" stroke="#22D3EE" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width={w} height={h} fill="url(#sg)" />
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
    <div style={{ display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: 22, alignItems: "stretch" }}>
      <div style={{ position: "relative", borderRadius: 18, overflow: "hidden", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.7)", border: "1px solid rgba(103,232,249,0.25)", minHeight: 380 }}>
        <img src={vipGuard} alt="VIP security officer" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 20%" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(5,18,46,0.15) 0%, rgba(5,18,46,0.75) 100%)" }} />
        <div style={{ position: "absolute", top: 14, left: 14, display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(5,18,46,0.7)", border: "1px solid rgba(103,232,249,0.35)", padding: "6px 12px", borderRadius: 999, color: "white", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase" }}>
          <span style={{ height: 8, width: 8, borderRadius: 999, background: "#22D3EE", boxShadow: "0 0 0 5px rgba(34,211,238,0.25)" }} />
          Executive Protection
        </div>
        <div style={{ position: "absolute", left: 14, right: 14, bottom: 14, color: "white" }}>
          <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#67E8F9", fontWeight: 800 }}>Premium Guarding</div>
          <div style={{ fontSize: 16, fontWeight: 800, lineHeight: 1.15 }}>Trusted on every high-value site</div>
        </div>
      </div>
      <div style={{ background: "white", borderRadius: 16, padding: 16, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.55)", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>MakeMyOps · Live Coverage</div>
            <div style={{ fontSize: 16, fontWeight: 800 }}>Officer Status · Tonight</div>
          </div>
          <div style={{ fontSize: 10, color: "#6B7280", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ height: 8, width: 8, borderRadius: 999, background: "#10B981" }} /> Live
          </div>
        </div>
        <div style={{ background: "#FEE2E2", border: "1px solid #FCA5A5", borderRadius: 10, padding: 10, marginBottom: 10 }}>
          <div style={{ fontSize: 10, fontWeight: 800, color: "#B91C1C", letterSpacing: 1.5, textTransform: "uppercase" }}>⚠ Missed Check-In</div>
          <div style={{ fontSize: 12, fontWeight: 800, color: "#7F1D1D", marginTop: 2 }}>Site B · Manchester · R. Singh</div>
          <div style={{ fontSize: 10, color: "#991B1B" }}>Alert raised 22:04 · before client noticed</div>
        </div>
        {[
          { s: "Warehouse 4 · Slough", g: "M. Ali", st: "On post · 22:03", c: "#10B981" },
          { s: "Retail Park · Leeds", g: "T. Owen", st: "On post · 22:00", c: "#10B981" },
          { s: "HQ · Birmingham", g: "J. Clarke", st: "On post · 21:58", c: "#10B981" },
        ].map((r) => (
          <div key={r.s} style={{ padding: "7px 0", borderTop: "1px solid #F3F4F6", fontSize: 11 }}>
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
    { g: "M. Ali", s1: "Warehouse 4", s2: "Warehouse 4", s3: "Off", s4: "Retail Park" },
    { g: "T. Owen", s1: "Retail Park", s2: "Off", s3: "Retail Park", s4: "Retail Park" },
    { g: "R. Singh", s1: "Site B", s2: "Site B", s3: "Site B", s4: "Off" },
    { g: "J. Clarke", s1: "Off", s2: "Warehouse 4", s3: "Warehouse 4", s4: "Site B" },
  ];
  return (
    <div style={{ background: "white", borderRadius: 16, padding: 18, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.5)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Guard Rota · Week 42</div>
          <div style={{ fontSize: 18, fontWeight: 800 }}>Officer Schedule</div>
        </div>
        <div style={{ fontSize: 11, color: "#6B7280" }}>Nights · 22:00–06:00</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr 1fr 1fr", gap: 6, fontSize: 11 }}>
        {["Officer", "Mon", "Tue", "Wed", "Thu"].map((h) => (
          <div key={h} style={{ fontWeight: 800, color: "#6B7280", padding: 6 }}>{h}</div>
        ))}
        {rows.map((r) => (
          <>
            <div style={{ fontWeight: 700, padding: 6 }}>{r.g}</div>
            {[r.s1, r.s2, r.s3, r.s4].map((c, i) => (
              <div key={i} style={{ background: c === "Off" ? "#F3F4F6" : "#E0F2FE", color: c === "Off" ? "#6B7280" : "#0369A1", borderRadius: 6, padding: 6, fontWeight: 700 }}>{c}</div>
            ))}
          </>
        ))}
      </div>
      <div style={{ marginTop: 12, background: "#FEF3C7", color: "#92400E", padding: 8, borderRadius: 8, fontSize: 11, fontWeight: 700 }}>
        Coverage gap · Site B · Fri night · assign officer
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
            <div style={{ fontSize: 10, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Live Coverage · Tonight</div>
            <div style={{ fontSize: 15, fontWeight: 800 }}>Officer Sign-Ons</div>
          </div>
          <div style={{ fontSize: 10, color: "#6B7280", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ height: 8, width: 8, borderRadius: 999, background: "#10B981" }} /> Live
          </div>
        </div>
        {[
          { s: "Warehouse 4 · Slough", g: "M. Ali", t: "22:03", st: "On post", c: "#10B981" },
          { s: "Retail Park · Leeds", g: "T. Owen", t: "22:00", st: "On post", c: "#10B981" },
          { s: "Site B · Manchester", g: "R. Singh", t: "—", st: "Missed", c: "#EF4444" },
          { s: "HQ · Birmingham", g: "J. Clarke", t: "21:58", st: "On post", c: "#10B981" },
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
          <div style={{ fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "#67E8F9" }}>Sign On</div>
          <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 8 }}>Warehouse 4</div>
          <div style={{ height: 110, borderRadius: 12, background: "linear-gradient(135deg, rgba(34,211,238,0.28), rgba(30,79,216,0.32))", position: "relative", marginBottom: 8, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 24, borderRadius: 999, border: "2px dashed rgba(103,232,249,0.55)" }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ height: 12, width: 12, borderRadius: 999, background: "#34D399", boxShadow: "0 0 0 7px rgba(52,211,153,0.25)" }} />
            </div>
          </div>
          <div style={{ background: "#34D399", color: "#05122E", padding: "8px 10px", borderRadius: 8, textAlign: "center", fontWeight: 800, fontSize: 11 }}>Confirm sign-on</div>
        </div>
      </div>
    </div>
  );
}

function VisualPatrols() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 22, alignItems: "center" }}>
      <div style={{ background: "white", borderRadius: 14, padding: 14, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.5)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Patrol Log · Site B</div>
            <div style={{ fontSize: 15, fontWeight: 800 }}>Tonight's Patrols</div>
          </div>
          <div style={{ fontSize: 10, color: "#6B7280" }}>Route: Perimeter · 4 checkpoints</div>
        </div>
        {[
          { t: "22:15", p: "Gate A · scanned", c: "#10B981" },
          { t: "22:34", p: "Loading bay · scanned", c: "#10B981" },
          { t: "22:47", p: "Incident logged · door ajar", c: "#F59E0B" },
          { t: "23:02", p: "Perimeter fence · scanned", c: "#10B981" },
        ].map((r) => (
          <div key={r.t} style={{ padding: "8px 0", borderTop: "1px solid #F3F4F6", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 12 }}>
              <span style={{ fontWeight: 800, color: "#1E4FD8", marginRight: 8 }}>{r.t}</span>
              {r.p}
            </div>
            <span style={{ height: 8, width: 8, borderRadius: 999, background: r.c }} />
          </div>
        ))}
      </div>
      <div style={{ background: "#0B1B3A", borderRadius: 30, padding: 10, boxShadow: "0 30px 60px -20px rgba(0,0,0,0.7)", border: "8px solid #0B1B3A" }}>
        <div style={{ width: 210, background: "linear-gradient(180deg,#05122E,#0B1B3A)", borderRadius: 20, padding: 12, color: "white" }}>
          <div style={{ fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "#67E8F9" }}>Report Incident</div>
          <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 8 }}>Site B · Door Ajar</div>
          <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 10, padding: 8, marginBottom: 6 }}>
            <div style={{ fontSize: 9, color: "#67E8F9" }}>Location</div>
            <div style={{ fontSize: 11, fontWeight: 700 }}>Loading bay · rear</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 10, padding: 8, marginBottom: 8 }}>
            <div style={{ fontSize: 9, color: "#67E8F9" }}>Notes</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.8)" }}>Door secured. Photo attached. Client notified.</div>
          </div>
          <div style={{ height: 46, borderRadius: 8, background: "linear-gradient(135deg,#1E293B,#334155)", marginBottom: 6 }} />
          <div style={{ background: "#22D3EE", color: "#05122E", padding: "8px 10px", borderRadius: 8, textAlign: "center", fontWeight: 800, fontSize: 11 }}>Submit report</div>
        </div>
      </div>
    </div>
  );
}

function VisualTimesheets() {
  const contracts = [
    { s: "Warehouse 4 · Slough", planned: 320, actual: 328 },
    { s: "Retail Park · Leeds", planned: 280, actual: 276 },
    { s: "Site B · Manchester", planned: 240, actual: 264 },
    { s: "HQ · Birmingham", planned: 200, actual: 200 },
  ];
  return (
    <div style={{ background: "white", borderRadius: 16, padding: 20, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.5)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Guard Timesheets</div>
          <div style={{ fontSize: 18, fontWeight: 800 }}>Contracts · Week 42</div>
        </div>
        <div style={{ fontSize: 11, color: "#6B7280" }}>Planned vs Verified hours</div>
      </div>
      {contracts.map((r) => {
        const over = r.actual - r.planned;
        const max = 380;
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
            <div style={{ fontSize: 10, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Security Operations · Live</div>
            <div style={{ fontSize: 15, fontWeight: 800 }}>All Contracts · All Guards</div>
          </div>
          <div style={{ fontSize: 10, color: "#6B7280", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ height: 8, width: 8, borderRadius: 999, background: "#10B981" }} /> Live
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 10 }}>
          {[
            { l: "Contracts", v: "22" },
            { l: "Sites", v: "41" },
            { l: "On post", v: "138" },
            { l: "Alerts", v: "2" },
          ].map((k) => (
            <div key={k.l} style={{ background: "#F3F4F6", borderRadius: 8, padding: 8 }}>
              <div style={{ fontSize: 9, color: "#6B7280", textTransform: "uppercase", letterSpacing: 1 }}>{k.l}</div>
              <div style={{ fontSize: 18, fontWeight: 800 }}>{k.v}</div>
            </div>
          ))}
        </div>
        {[
          { s: "Warehouse 4 · Slough", n: "Night cover", p: 100 },
          { s: "Retail Park · Leeds", n: "Static + patrol", p: 96 },
          { s: "Site B · Manchester", n: "Perimeter", p: 82 },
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
            <div style={{ fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "#67E8F9" }}>Tonight</div>
            <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 8 }}>Hi, M. Ali</div>
            {[
              { s: "Warehouse 4 · Static", t: "22:00 – 06:00", st: "Now" },
              { s: "Retail Park · Patrol", t: "Tomorrow 22:00", st: "Next" },
            ].map((c) => (
              <div key={c.s} style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: 8, marginBottom: 6 }}>
                <div style={{ fontSize: 9, color: "#67E8F9" }}>{c.st}</div>
                <div style={{ fontSize: 11, fontWeight: 700 }}>{c.s}</div>
                <div style={{ fontSize: 9, color: "rgba(255,255,255,0.6)" }}>{c.t}</div>
              </div>
            ))}
            <div style={{ marginTop: 6, background: "#22D3EE", color: "#05122E", padding: "8px 10px", borderRadius: 8, textAlign: "center", fontWeight: 800, fontSize: 11 }}>Sign On</div>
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
    case 4: return <VisualPatrols />;
    case 5: return <VisualTimesheets />;
    case 6: return <VisualDemoSummary />;
    default: return null;
  }
}

export function SecurityCarouselCard({ card, w = 1080, h = 1080 }: { card: SecurityCard; w?: number; h?: number }) {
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
