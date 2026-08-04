import { BrowserFrame, PhoneFrame } from "./ui";

const staff = [
  { name: "Daniel Brooks", site: "Manchester Business Park", status: "On shift", tone: "ok" },
  { name: "Aisha Khan", site: "Riverside Retail Centre", status: "Checked in", tone: "ok" },
  { name: "Mark Lewis", site: "Birmingham Logistics Hub", status: "Break", tone: "warn" },
  { name: "Sophie Taylor", site: "Central London Office", status: "Late", tone: "alert" },
];

function StatusPill({ tone, children }: { tone: string; children: React.ReactNode }) {
  const map: Record<string, string> = {
    ok: "bg-emerald-100 text-emerald-700 border-emerald-200",
    warn: "bg-amber-100 text-amber-700 border-amber-200",
    alert: "bg-red-100 text-red-700 border-red-200",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${map[tone]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}

export function CommandCentreMock() {
  return (
    <BrowserFrame url="app.makemyops.uk/command-centre">
      <div className="p-4 md:p-5 text-navy-deep">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-widest text-blue">Live Command Centre</div>
            <div className="font-display font-bold text-lg">MakeMyOps Demo Services Ltd</div>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Live • updated just now
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 md:gap-3 mb-4">
          {[
            { l: "Active shifts", v: "37" },
            { l: "Checked in", v: "34" },
            { l: "Late", v: "2" },
            { l: "SOS alerts", v: "0" },
          ].map((k) => (
            <div key={k.l} className="rounded-lg bg-secondary p-2.5 md:p-3">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{k.l}</div>
              <div className="font-display text-xl md:text-2xl font-bold">{k.v}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-5 gap-3">
          <div className="col-span-3 rounded-lg border border-border overflow-hidden">
            <div className="px-3 py-2 bg-secondary text-[11px] font-semibold uppercase tracking-wider">Active workforce</div>
            <ul className="divide-y divide-border">
              {staff.map((s) => (
                <li key={s.name} className="flex items-center justify-between px-3 py-2 text-xs">
                  <div>
                    <div className="font-semibold">{s.name}</div>
                    <div className="text-muted-foreground text-[11px]">{s.site}</div>
                  </div>
                  <StatusPill tone={s.tone}>{s.status}</StatusPill>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 rounded-lg border border-border p-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider mb-2">Site map</div>
            <div className="relative aspect-square rounded-md bg-gradient-to-br from-sky/40 to-cyan/20 overflow-hidden">
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full opacity-40">
                <path d="M0 30 Q30 20 50 40 T100 30" stroke="#1E4FD8" fill="none" strokeWidth="0.6" />
                <path d="M0 60 Q40 50 60 65 T100 55" stroke="#1E4FD8" fill="none" strokeWidth="0.6" />
              </svg>
              {[
                { x: 20, y: 30, c: "bg-emerald-500" },
                { x: 55, y: 45, c: "bg-emerald-500" },
                { x: 70, y: 70, c: "bg-amber-500" },
                { x: 35, y: 75, c: "bg-red-500" },
              ].map((p, i) => (
                <span
                  key={i}
                  className={`absolute h-2.5 w-2.5 rounded-full ${p.c} ring-4 ring-white/70`}
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

export function ScheduleMock() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const rows = [
    { name: "Daniel Brooks", shifts: [1, 1, 0, 1, 1, 0, 0] },
    { name: "Aisha Khan", shifts: [0, 1, 1, 1, 0, 1, 0] },
    { name: "Mark Lewis", shifts: [1, 0, 1, 0, 1, 1, 1] },
    { name: "Sophie Taylor", shifts: [1, 1, 1, 0, 0, 0, 1] },
  ];
  return (
    <BrowserFrame url="app.makemyops.uk/schedule">
      <div className="p-4 md:p-5">
        <div className="text-[11px] font-semibold uppercase tracking-widest text-blue">Shift schedule</div>
        <div className="font-display font-bold text-lg mb-3">Week of 12 May</div>
        <div className="rounded-lg border border-border overflow-hidden">
          <div className="grid grid-cols-8 text-[11px] font-semibold bg-secondary">
            <div className="px-3 py-2">Employee</div>
            {days.map((d) => <div key={d} className="px-2 py-2 text-center">{d}</div>)}
          </div>
          {rows.map((r) => (
            <div key={r.name} className="grid grid-cols-8 text-xs border-t border-border">
              <div className="px-3 py-2.5 font-semibold">{r.name}</div>
              {r.shifts.map((s, i) => (
                <div key={i} className="px-1.5 py-2 text-center">
                  {s ? (
                    <span className="inline-block w-full rounded bg-blue/10 text-blue font-semibold py-1 text-[10px]">
                      08–16
                    </span>
                  ) : (
                    <span className="text-muted-foreground/50">—</span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

export function MapMock() {
  return (
    <BrowserFrame url="app.makemyops.uk/live-map">
      <div className="relative aspect-[16/10] bg-gradient-to-br from-navy-deep via-navy to-navy-light overflow-hidden">
        <svg viewBox="0 0 400 250" className="absolute inset-0 h-full w-full opacity-30">
          {Array.from({ length: 12 }).map((_, i) => (
            <path key={i} d={`M0 ${i * 25} L400 ${i * 25}`} stroke="#22D3EE" strokeWidth="0.4" />
          ))}
          {Array.from({ length: 16 }).map((_, i) => (
            <path key={i} d={`M${i * 30} 0 L${i * 30} 250`} stroke="#22D3EE" strokeWidth="0.4" />
          ))}
        </svg>
        {[
          { x: 15, y: 30, l: "Manchester", n: 8 },
          { x: 50, y: 45, l: "Birmingham", n: 12 },
          { x: 72, y: 62, l: "London", n: 17 },
          { x: 30, y: 70, l: "Riverside", n: 5 },
        ].map((p) => (
          <div key={p.l} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
            <div className="relative">
              <span className="absolute inset-0 rounded-full bg-cyan/40 animate-ping" />
              <span className="relative flex items-center justify-center h-8 w-8 rounded-full bg-cyan text-navy-deep font-bold text-xs shadow-lg">
                {p.n}
              </span>
            </div>
            <div className="mt-1 text-center text-[10px] font-semibold text-white/90">{p.l}</div>
          </div>
        ))}
      </div>
    </BrowserFrame>
  );
}

export function AttendanceMock() {
  return (
    <BrowserFrame url="app.makemyops.uk/attendance">
      <div className="p-5">
        <div className="text-[11px] font-semibold uppercase tracking-widest text-blue">Attendance verification</div>
        <div className="font-display font-bold text-lg mb-3">Today · 12 May</div>
        <ul className="space-y-2">
          {[
            { n: "Daniel Brooks", t: "07:58", g: "In geofence", tone: "ok" },
            { n: "Aisha Khan", t: "08:02", g: "In geofence", tone: "ok" },
            { n: "Mark Lewis", t: "08:14", g: "Outside geofence", tone: "warn" },
            { n: "Sophie Taylor", t: "—", g: "No check-in", tone: "alert" },
          ].map((r) => (
            <li key={r.n} className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5 text-sm">
              <div>
                <div className="font-semibold">{r.n}</div>
                <div className="text-xs text-muted-foreground">GPS · {r.g}</div>
              </div>
              <div className="text-right">
                <div className="font-mono font-semibold">{r.t}</div>
                <StatusPill tone={r.tone}>{r.tone === "ok" ? "Verified" : r.tone === "warn" ? "Review" : "Missing"}</StatusPill>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </BrowserFrame>
  );
}

export function IncidentsMock() {
  return (
    <BrowserFrame url="app.makemyops.uk/incidents">
      <div className="p-5">
        <div className="text-[11px] font-semibold uppercase tracking-widest text-blue">Incident tracking</div>
        <div className="font-display font-bold text-lg mb-3">Recent reports</div>
        <div className="space-y-2">
          {[
            { t: "Access door propped open", s: "Riverside Retail Centre", when: "12 min ago", sev: "alert" },
            { t: "Spill in warehouse aisle 4", s: "Birmingham Logistics Hub", when: "38 min ago", sev: "warn" },
            { t: "Visitor logged without pass", s: "Central London Office", when: "1 hr ago", sev: "warn" },
          ].map((i) => (
            <div key={i.t} className="rounded-lg border border-border p-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-semibold text-sm">{i.t}</div>
                  <div className="text-xs text-muted-foreground">{i.s} · {i.when}</div>
                </div>
                <StatusPill tone={i.sev}>{i.sev === "alert" ? "High" : "Medium"}</StatusPill>
              </div>
              <div className="mt-2 flex gap-1.5">
                <span className="h-10 w-14 rounded bg-secondary border border-border" />
                <span className="h-10 w-14 rounded bg-secondary border border-border" />
                <span className="h-10 w-14 rounded bg-secondary border border-border flex items-center justify-center text-[10px] text-muted-foreground">+2</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

export function PayrollMock() {
  return (
    <BrowserFrame url="app.makemyops.uk/payroll">
      <div className="p-5">
        <div className="text-[11px] font-semibold uppercase tracking-widest text-blue">Timesheets & payroll</div>
        <div className="font-display font-bold text-lg mb-3">Pay period · 06–19 May</div>
        <div className="rounded-lg border border-border overflow-hidden">
          <div className="grid grid-cols-4 bg-secondary text-[11px] font-semibold px-3 py-2">
            <div>Employee</div><div>Scheduled</div><div>Verified</div><div>Status</div>
          </div>
          {[
            { n: "Daniel Brooks", s: "76h", v: "76h 12m", ok: true },
            { n: "Aisha Khan", s: "80h", v: "79h 48m", ok: true },
            { n: "Mark Lewis", s: "72h", v: "68h 30m", ok: false },
            { n: "Sophie Taylor", s: "80h", v: "80h 06m", ok: true },
          ].map((r) => (
            <div key={r.n} className="grid grid-cols-4 items-center border-t border-border px-3 py-2 text-xs">
              <div className="font-semibold">{r.n}</div>
              <div className="font-mono">{r.s}</div>
              <div className="font-mono">{r.v}</div>
              <div><StatusPill tone={r.ok ? "ok" : "warn"}>{r.ok ? "Approved" : "Review"}</StatusPill></div>
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

export function MobileAppMock({ variant = "shifts" }: { variant?: "shifts" | "checkin" | "incident" }) {
  return (
    <PhoneFrame>
      <div className="h-full bg-gradient-to-b from-navy-deep to-navy p-3 text-white">
        <div className="flex items-center justify-between text-[10px] text-white/70 mb-2">
          <span>9:41</span>
          <span>MakeMyOps</span>
          <span>●●●</span>
        </div>
        {variant === "shifts" && (
          <>
            <div className="text-[10px] uppercase tracking-widest text-cyan/80">Today</div>
            <div className="font-display font-bold text-base mb-3">Hi, Daniel</div>
            {[
              { s: "Manchester Business Park", t: "08:00 – 16:00", st: "Next" },
              { s: "Riverside Retail Centre", t: "17:00 – 22:00", st: "Later" },
            ].map((c) => (
              <div key={c.s} className="rounded-lg bg-white/8 border border-white/10 p-2.5 mb-2">
                <div className="text-[10px] text-cyan">{c.st}</div>
                <div className="font-semibold text-xs">{c.s}</div>
                <div className="text-[10px] text-white/60">{c.t}</div>
              </div>
            ))}
            <button className="mt-2 w-full rounded-lg bg-cyan text-navy-deep font-bold py-2.5 text-xs">
              Check In
            </button>
          </>
        )}
        {variant === "checkin" && (
          <>
            <div className="text-[10px] uppercase tracking-widest text-cyan/80">GPS Check-in</div>
            <div className="font-display font-bold text-base mb-2">Manchester Business Park</div>
            <div className="aspect-square rounded-lg bg-gradient-to-br from-cyan/30 to-blue/30 relative overflow-hidden mb-3">
              <div className="absolute inset-6 rounded-full border-2 border-dashed border-cyan/70" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="h-3 w-3 rounded-full bg-emerald-400 ring-4 ring-emerald-400/30" />
              </div>
              <div className="absolute bottom-2 left-2 text-[9px] text-white/80">In geofence · ±8m</div>
            </div>
            <button className="w-full rounded-lg bg-emerald-400 text-navy-deep font-bold py-2.5 text-xs">
              Confirm check-in
            </button>
          </>
        )}
        {variant === "incident" && (
          <>
            <div className="text-[10px] uppercase tracking-widest text-cyan/80">Report incident</div>
            <div className="font-display font-bold text-base mb-2">New report</div>
            <div className="space-y-1.5 text-[10px]">
              <div className="rounded bg-white/8 border border-white/10 px-2 py-1.5">Type · Safety</div>
              <div className="rounded bg-white/8 border border-white/10 px-2 py-1.5">Site · Birmingham Logistics Hub</div>
              <div className="rounded bg-white/8 border border-white/10 px-2 py-1.5 h-14">Notes…</div>
              <div className="flex gap-1">
                <div className="h-10 flex-1 rounded bg-white/8 border border-white/10" />
                <div className="h-10 flex-1 rounded bg-white/8 border border-white/10" />
                <div className="h-10 flex-1 rounded bg-white/8 border border-white/10 flex items-center justify-center text-white/50">+</div>
              </div>
            </div>
            <button className="mt-2 w-full rounded-lg bg-red-400 text-navy-deep font-bold py-2 text-xs">
              Submit report
            </button>
          </>
        )}
      </div>
    </PhoneFrame>
  );
}
