import { BrandStamp, ZaamEndorsement, CTABadge, FeatureTags } from "./AdVisuals";

export type StaffingCard = {
  slug: string;
  name: string;
  index: number;
  eyebrow: string;
  headline: string;
  supporting: string;
  tags?: string[];
  final?: boolean;
};

export const STAFFING_CARDS: StaffingCard[] = [
  {
    slug: "01-no-show",
    name: "Opening Hook",
    index: 1,
    eyebrow: "Temporary Staffing",
    headline: "A Last-Minute No-Show Can Cost More Than One Shift",
    supporting: "Protect client relationships with better worker and attendance visibility.",
  },
  {
    slug: "02-availability",
    name: "Worker Availability",
    index: 2,
    eyebrow: "Worker Availability",
    headline: "See Which Workers Are Available Before You Fill the Shift",
    supporting: "Keep worker availability and open requirements in one place.",
    tags: ["Worker Availability", "Open Shifts", "Faster Allocation"],
  },
  {
    slug: "03-allocation",
    name: "Shift Allocation",
    index: 3,
    eyebrow: "Shift Allocation",
    headline: "Allocate Temporary Workers to Client Shifts Faster",
    supporting: "Match workers, client locations and shift requirements through one system.",
    tags: ["Shift Allocation", "Client Locations", "Worker Scheduling"],
  },
  {
    slug: "04-attendance",
    name: "Attendance",
    index: 4,
    eyebrow: "Attendance",
    headline: "Know Whether Your Worker Actually Arrived",
    supporting: "Track scheduled shifts and attendance at client workplaces.",
    tags: ["GPS Attendance", "Shift Status", "Client Visibility"],
  },
  {
    slug: "05-timesheets",
    name: "Timesheets",
    index: 5,
    eyebrow: "Timesheets",
    headline: "Delayed Timesheets Delay Payroll and Invoicing",
    supporting: "Keep completed shifts and working-hour records more organised.",
    tags: ["Shift Records", "Timesheet Support", "Payroll Visibility"],
  },
  {
    slug: "06-demo",
    name: "Final CTA",
    index: 6,
    eyebrow: "Book a Free Demo",
    headline: "Grow Your Temporary Workforce Without Growing the Admin",
    supporting: "Manage workers, client shifts and attendance from one platform.",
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
        <pattern id="stg" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M60 0H0V60" fill="none" stroke="#22D3EE" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width={w} height={h} fill="url(#stg)" />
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

// 1. No-Show hook: urgent alert + empty position ➜ MakeMyOps dashboard
function VisualNoShow() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: 22 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(248,113,113,0.45)", borderRadius: 12, padding: 14, color: "white" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <span style={{ width: 10, height: 10, background: "#F87171", borderRadius: 999, boxShadow: "0 0 0 6px rgba(248,113,113,0.2)" }} />
            <span style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "#FCA5A5", fontWeight: 800 }}>No-show alert · 06:04</span>
          </div>
          <div style={{ fontSize: 14, fontWeight: 800 }}>Warehouse Op · Bay 3</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>Client: Northgate Logistics · Slough</div>
        </div>
        <div style={{ background: "rgba(255,255,255,0.05)", border: "1px dashed rgba(255,255,255,0.28)", borderRadius: 12, padding: 14 }}>
          <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.55)", fontWeight: 800 }}>Position empty</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
            <div style={{ width: 34, height: 34, borderRadius: 999, background: "rgba(255,255,255,0.08)", border: "1px dashed rgba(255,255,255,0.35)" }} />
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, color: "white" }}>Awaiting cover</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.55)" }}>Shift 06:00 – 14:00</div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ color: "#22D3EE", fontSize: 40, fontWeight: 800 }}>→</div>
      <div style={{ background: "white", borderRadius: 14, padding: 14, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.55)" }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>MakeMyOps · Ops View</div>
        <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 10 }}>Cover Request · Slough</div>
        {[
          { n: "Adil R.", s: "Available now · 3 mi", c: "#10B981" },
          { n: "Kasia P.", s: "Available 07:00 · 5 mi", c: "#22D3EE" },
          { n: "Marcus J.", s: "On another shift", c: "#94A3B8" },
        ].map((r) => (
          <div key={r.n} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderTop: "1px solid #F3F4F6" }}>
            <span style={{ width: 8, height: 8, borderRadius: 999, background: r.c }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>{r.n}</div>
              <div style={{ fontSize: 10, color: "#6B7280" }}>{r.s}</div>
            </div>
          </div>
        ))}
        <div style={{ marginTop: 8, background: "#22D3EE", color: "#05122E", padding: "8px 10px", borderRadius: 8, textAlign: "center", fontWeight: 800, fontSize: 11 }}>Offer shift to Adil</div>
      </div>
    </div>
  );
}

// 2. Availability calendar
function VisualAvailability() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const workers = [
    { n: "Adil R.", row: ["A", "A", "S", "A", "A", "U", "U"] },
    { n: "Kasia P.", row: ["S", "A", "A", "A", "S", "S", "U"] },
    { n: "Marcus J.", row: ["A", "S", "S", "A", "A", "A", "A"] },
    { n: "Priya K.", row: ["U", "A", "A", "S", "S", "A", "A"] },
  ];
  const color = (c: string) => (c === "A" ? "#10B981" : c === "S" ? "#1E4FD8" : "#334155");
  const label = (c: string) => (c === "A" ? "Available" : c === "S" ? "Scheduled" : "Unavailable");
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.35fr 0.9fr", gap: 20, alignItems: "center" }}>
      <div style={{ background: "white", borderRadius: 14, padding: 16, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.5)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Availability</div>
            <div style={{ fontSize: 15, fontWeight: 800 }}>Week 42 · Worker Pool</div>
          </div>
          <div style={{ display: "flex", gap: 10, fontSize: 10, color: "#6B7280" }}>
            {[
              { l: "Available", c: "#10B981" },
              { l: "Scheduled", c: "#1E4FD8" },
              { l: "Off", c: "#334155" },
            ].map((k) => (
              <span key={k.l} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: k.c }} />
                {k.l}
              </span>
            ))}
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "110px repeat(7, 1fr)", gap: 6 }}>
          <div />
          {days.map((d) => (
            <div key={d} style={{ fontSize: 10, fontWeight: 700, color: "#6B7280", textAlign: "center" }}>{d}</div>
          ))}
          {workers.map((w) => (
            <>
              <div key={w.n} style={{ fontSize: 12, fontWeight: 700 }}>{w.n}</div>
              {w.row.map((c, i) => (
                <div
                  key={`${w.n}-${i}`}
                  title={label(c)}
                  style={{ height: 26, borderRadius: 6, background: color(c), opacity: c === "U" ? 0.5 : 1 }}
                />
              ))}
            </>
          ))}
        </div>
      </div>
      <div style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(103,232,249,0.25)", borderRadius: 14, padding: 14 }}>
        <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "#67E8F9", fontWeight: 800 }}>Open Client Shifts</div>
        {[
          { c: "Northgate Logistics", r: "Warehouse · 6 needed", t: "Mon–Fri · 06:00" },
          { c: "Riverside Events", r: "Stewards · 4 needed", t: "Sat · 15:00" },
          { c: "Meridian Foods", r: "Packers · 3 needed", t: "Wed · 22:00" },
        ].map((o) => (
          <div key={o.c} style={{ marginTop: 10, background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: 10, color: "white" }}>
            <div style={{ fontSize: 12, fontWeight: 800 }}>{o.c}</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.7)" }}>{o.r}</div>
            <div style={{ fontSize: 10, color: "#67E8F9" }}>{o.t}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 3. Allocation: worker cards drag into client shift cards
function VisualAllocation() {
  const workers = [
    { n: "Adil R.", s: "Warehouse · Forklift", c: "#22D3EE" },
    { n: "Kasia P.", s: "Packing · SIA-ready", c: "#67E8F9" },
    { n: "Marcus J.", s: "Steward · Events", c: "#93C5FD" },
  ];
  const shifts = [
    { c: "Northgate Logistics", t: "Warehouse Op · 06:00", filled: true, who: "Adil R." },
    { c: "Meridian Foods", t: "Packer · 22:00", filled: true, who: "Kasia P." },
    { c: "Riverside Events", t: "Steward · 15:00", filled: false },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: 18 }}>
      <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(103,232,249,0.22)", borderRadius: 14, padding: 12 }}>
        <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "#67E8F9", fontWeight: 800, marginBottom: 8 }}>Workers</div>
        {workers.map((w) => (
          <div key={w.n} style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(255,255,255,0.06)", borderRadius: 10, padding: 10, marginBottom: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: 999, background: w.c, color: "#05122E", fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>{w.n[0]}</div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, color: "white" }}>{w.n}</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.65)" }}>{w.s}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, color: "#22D3EE" }}>
        <div style={{ fontSize: 24, fontWeight: 800 }}>⇢</div>
        <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: 2, color: "rgba(255,255,255,0.6)" }}>Assign</div>
        <div style={{ fontSize: 24, fontWeight: 800 }}>⇢</div>
      </div>
      <div style={{ background: "white", borderRadius: 14, padding: 12, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.55)" }}>
        <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "#1E4FD8", fontWeight: 700, marginBottom: 8 }}>Client Shifts · Today</div>
        {shifts.map((s) => (
          <div key={s.c} style={{ border: "1px solid #E5E7EB", borderRadius: 10, padding: 10, marginBottom: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 800 }}>{s.c}</div>
                <div style={{ fontSize: 10, color: "#6B7280" }}>{s.t}</div>
              </div>
              <span style={{ fontSize: 10, fontWeight: 800, padding: "4px 8px", borderRadius: 999, background: s.filled ? "#DCFCE7" : "#FEF3C7", color: s.filled ? "#166534" : "#92400E" }}>
                {s.filled ? "Filled" : "Open"}
              </span>
            </div>
            {s.filled && (
              <div style={{ marginTop: 6, fontSize: 11, color: "#1E4FD8", fontWeight: 700 }}>Assigned: {s.who}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// 4. Attendance: phone check-in + ops dashboard
function VisualAttendance() {
  const rows = [
    { w: "Adil R.", c: "Northgate Logistics", st: "Checked in · 05:58", col: "#10B981" },
    { w: "Kasia P.", c: "Meridian Foods", st: "Checked in · 21:55", col: "#10B981" },
    { w: "Marcus J.", c: "Riverside Events", st: "Not on site · 15:12", col: "#F87171" },
    { w: "Priya K.", c: "Northgate Logistics", st: "Late · 06:14", col: "#FBBF24" },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 22, alignItems: "center" }}>
      <div style={{ background: "white", borderRadius: 14, padding: 14, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.5)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Attendance · Live</div>
            <div style={{ fontSize: 15, fontWeight: 800 }}>Client Workplaces</div>
          </div>
          <div style={{ fontSize: 10, color: "#6B7280", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ height: 8, width: 8, borderRadius: 999, background: "#10B981" }} /> Updating
          </div>
        </div>
        {rows.map((r) => (
          <div key={r.w} style={{ padding: "10px 0", borderTop: "1px solid #F3F4F6", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>{r.w}</div>
              <div style={{ fontSize: 11, color: "#6B7280" }}>{r.c}</div>
            </div>
            <div style={{ fontSize: 11, fontWeight: 800, color: r.col }}>{r.st}</div>
          </div>
        ))}
      </div>
      <div style={{ background: "#0B1B3A", borderRadius: 30, padding: 10, boxShadow: "0 30px 60px -20px rgba(0,0,0,0.7)", border: "8px solid #0B1B3A" }}>
        <div style={{ width: 210, background: "linear-gradient(180deg,#05122E,#0B1B3A)", borderRadius: 20, padding: 12, color: "white" }}>
          <div style={{ fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "#67E8F9" }}>Check In</div>
          <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 8 }}>Northgate · Slough</div>
          <div style={{ height: 110, borderRadius: 12, background: "linear-gradient(135deg, rgba(34,211,238,0.28), rgba(30,79,216,0.32))", position: "relative", marginBottom: 8, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 24, borderRadius: 999, border: "2px dashed rgba(103,232,249,0.55)" }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ height: 12, width: 12, borderRadius: 999, background: "#34D399", boxShadow: "0 0 0 7px rgba(52,211,153,0.25)" }} />
            </div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 8, padding: 8, marginBottom: 8 }}>
            <div style={{ fontSize: 9, color: "#67E8F9" }}>Shift</div>
            <div style={{ fontSize: 11, fontWeight: 700 }}>Warehouse Op · 06:00 – 14:00</div>
          </div>
          <div style={{ background: "#34D399", color: "#05122E", padding: "8px 10px", borderRadius: 8, textAlign: "center", fontWeight: 800, fontSize: 11 }}>Confirm arrival</div>
        </div>
      </div>
    </div>
  );
}

// 5. Timesheets ➜ payroll ➜ invoice workflow
function VisualTimesheets() {
  const rows = [
    { w: "Adil R.", c: "Northgate", h: 38, r: "£12.40/h" },
    { w: "Kasia P.", c: "Meridian", h: 32, r: "£11.80/h" },
    { w: "Marcus J.", c: "Riverside", h: 24, r: "£13.00/h" },
    { w: "Priya K.", c: "Northgate", h: 40, r: "£12.40/h" },
  ];
  const steps = [
    { l: "Shift completed", d: "Attendance confirmed", c: "#22D3EE" },
    { l: "Timesheet record", d: "Hours captured", c: "#67E8F9" },
    { l: "Payroll stage", d: "Ready for review", c: "#93C5FD" },
    { l: "Client invoice", d: "Ready for review", c: "#E9B949" },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 20, alignItems: "center" }}>
      <div style={{ background: "white", borderRadius: 14, padding: 16, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.5)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Weekly Timesheets</div>
            <div style={{ fontSize: 15, fontWeight: 800 }}>Completed Shifts · Week 42</div>
          </div>
          <div style={{ fontSize: 10, color: "#6B7280" }}>Ready for review</div>
        </div>
        {rows.map((r) => (
          <div key={r.w} style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr auto auto", gap: 10, padding: "8px 0", borderTop: "1px solid #F3F4F6", alignItems: "center", fontSize: 12 }}>
            <span style={{ fontWeight: 700 }}>{r.w}</span>
            <span style={{ color: "#6B7280" }}>{r.c}</span>
            <span style={{ fontWeight: 800, color: "#1E4FD8" }}>{r.h}h</span>
            <span style={{ color: "#6B7280" }}>{r.r}</span>
          </div>
        ))}
        <div style={{ marginTop: 8, fontSize: 10, color: "#6B7280" }}>Supports payroll and invoicing review · not an automated payroll service.</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {steps.map((s, i) => (
          <div key={s.l} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: s.c, color: "#05122E", fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>{i + 1}</div>
            <div style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(103,232,249,0.22)", borderRadius: 10, padding: "10px 12px", flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: "white" }}>{s.l}</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.65)" }}>{s.d}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 6. Final CTA summary
function VisualDemoSummary() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 20, alignItems: "center" }}>
      <div style={{ background: "white", borderRadius: 16, padding: 18, color: "#05122E", boxShadow: "0 30px 60px -20px rgba(0,0,0,0.5)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Staffing Operations</div>
            <div style={{ fontSize: 15, fontWeight: 800 }}>Workers · Clients · Shifts</div>
          </div>
          <div style={{ fontSize: 10, color: "#6B7280", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ height: 8, width: 8, borderRadius: 999, background: "#10B981" }} /> Live
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 10 }}>
          {[
            { l: "Workers", v: "184" },
            { l: "Clients", v: "26" },
            { l: "On shift", v: "97" },
            { l: "Open", v: "5" },
          ].map((k) => (
            <div key={k.l} style={{ background: "#F3F4F6", borderRadius: 8, padding: 8 }}>
              <div style={{ fontSize: 9, color: "#6B7280", textTransform: "uppercase", letterSpacing: 1 }}>{k.l}</div>
              <div style={{ fontSize: 18, fontWeight: 800 }}>{k.v}</div>
            </div>
          ))}
        </div>
        {[
          { c: "Northgate Logistics", n: "Warehouse · Packing", p: 92 },
          { c: "Meridian Foods", n: "Nights · Packers", p: 84 },
          { c: "Riverside Events", n: "Weekend · Stewards", p: 71 },
        ].map((r) => (
          <div key={r.c} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "6px 0", borderTop: "1px solid #F3F4F6", fontSize: 12 }}>
            <span style={{ fontWeight: 700, minWidth: 170 }}>{r.c}</span>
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
            <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 8 }}>Hi, Adil</div>
            {[
              { s: "Northgate · Warehouse", t: "06:00 – 14:00", st: "Now" },
              { s: "Meridian · Packing", t: "22:00 – 04:00", st: "Next" },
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
    case 1: return <VisualNoShow />;
    case 2: return <VisualAvailability />;
    case 3: return <VisualAllocation />;
    case 4: return <VisualAttendance />;
    case 5: return <VisualTimesheets />;
    case 6: return <VisualDemoSummary />;
    default: return null;
  }
}

export function StaffingCarouselCard({ card, w = 1080, h = 1080 }: { card: StaffingCard; w?: number; h?: number }) {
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
