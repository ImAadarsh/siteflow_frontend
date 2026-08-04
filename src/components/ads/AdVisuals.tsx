/* Compact, self-contained SVG/HTML visuals used inside ad canvases.
   These do NOT use the site's real dashboard components — they are
   simplified, screenshot-safe demo visuals with fictional data only. */

export function MiniDashboard({ scale = 1 }: { scale?: number }) {
  return (
    <div
      style={{
        transform: `scale(${scale})`,
        transformOrigin: "top left",
        width: 720,
        borderRadius: 18,
        overflow: "hidden",
        boxShadow: "0 30px 60px -20px rgba(4,10,30,0.55)",
        background: "white",
        border: "1px solid #E5E7EB",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "10px 14px", background: "#F3F4F6", borderBottom: "1px solid #E5E7EB" }}>
        <span style={{ height: 10, width: 10, borderRadius: 999, background: "#F87171" }} />
        <span style={{ height: 10, width: 10, borderRadius: 999, background: "#FBBF24" }} />
        <span style={{ height: 10, width: 10, borderRadius: 999, background: "#34D399" }} />
        <span style={{ marginLeft: 12, fontSize: 12, color: "#6B7280", fontFamily: "ui-monospace, monospace" }}>app.makemyops.uk/command-centre</span>
      </div>
      <div style={{ padding: 18, color: "#05122E" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#1E4FD8", letterSpacing: 2, textTransform: "uppercase" }}>Live Command Centre</div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>MakeMyOps Demo Services Ltd</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#6B7280" }}>
            <span style={{ height: 8, width: 8, borderRadius: 999, background: "#10B981" }} />
            Live · updated just now
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 14 }}>
          {[
            { l: "Active shifts", v: "37" },
            { l: "Checked in", v: "34" },
            { l: "Late", v: "2" },
            { l: "SOS alerts", v: "0" },
          ].map((k) => (
            <div key={k.l} style={{ background: "#F3F4F6", borderRadius: 10, padding: 10 }}>
              <div style={{ fontSize: 10, textTransform: "uppercase", color: "#6B7280", letterSpacing: 1 }}>{k.l}</div>
              <div style={{ fontSize: 24, fontWeight: 800 }}>{k.v}</div>
            </div>
          ))}
        </div>
        <div style={{ border: "1px solid #E5E7EB", borderRadius: 10, overflow: "hidden" }}>
          <div style={{ background: "#F3F4F6", padding: "8px 12px", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>Active workforce</div>
          {[
            { n: "D. Brooks", s: "Manchester Site A", t: "On shift", c: "#059669", bg: "#D1FAE5" },
            { n: "A. Khan", s: "Riverside Centre", t: "Checked in", c: "#059669", bg: "#D1FAE5" },
            { n: "M. Lewis", s: "Birmingham Hub", t: "Break", c: "#B45309", bg: "#FEF3C7" },
            { n: "S. Taylor", s: "London Office", t: "Late", c: "#B91C1C", bg: "#FEE2E2" },
          ].map((r) => (
            <div key={r.n} style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", borderTop: "1px solid #F3F4F6", fontSize: 12 }}>
              <div>
                <div style={{ fontWeight: 700 }}>{r.n}</div>
                <div style={{ color: "#6B7280", fontSize: 11 }}>{r.s}</div>
              </div>
              <span style={{ background: r.bg, color: r.c, padding: "3px 8px", borderRadius: 999, fontSize: 10, fontWeight: 700, alignSelf: "center" }}>{r.t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MiniPhone({ scale = 1, variant = "shifts" }: { scale?: number; variant?: "shifts" | "checkin" }) {
  return (
    <div
      style={{
        transform: `scale(${scale})`,
        transformOrigin: "top left",
        width: 280,
        height: 570,
        borderRadius: 42,
        background: "#0B1B3A",
        padding: 10,
        boxShadow: "0 30px 60px -20px rgba(4,10,30,0.7)",
        border: "8px solid #0B1B3A",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 32,
          overflow: "hidden",
          background: "linear-gradient(180deg,#05122E,#0B1B3A)",
          padding: 14,
          color: "white",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "rgba(255,255,255,0.6)", marginBottom: 10 }}>
          <span>9:41</span>
          <span>MakeMyOps</span>
          <span>●●●</span>
        </div>
        {variant === "shifts" ? (
          <>
            <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "#67E8F9" }}>Today</div>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 12 }}>Hi, Daniel</div>
            {[
              { s: "Manchester Site A", t: "08:00 – 16:00", st: "Next" },
              { s: "Riverside Centre", t: "17:00 – 22:00", st: "Later" },
            ].map((c) => (
              <div key={c.s} style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: 10, marginBottom: 8 }}>
                <div style={{ fontSize: 10, color: "#67E8F9" }}>{c.st}</div>
                <div style={{ fontSize: 12, fontWeight: 700 }}>{c.s}</div>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)" }}>{c.t}</div>
              </div>
            ))}
            <div style={{ marginTop: 8, background: "#22D3EE", color: "#05122E", padding: "10px 12px", borderRadius: 10, textAlign: "center", fontWeight: 800, fontSize: 12 }}>Check In</div>
          </>
        ) : (
          <>
            <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "#67E8F9" }}>GPS Check-in</div>
            <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 8 }}>Manchester Site A</div>
            <div style={{ aspectRatio: "1/1", borderRadius: 14, background: "linear-gradient(135deg, rgba(34,211,238,0.3), rgba(30,79,216,0.3))", position: "relative", marginBottom: 10 }}>
              <div style={{ position: "absolute", inset: 24, borderRadius: 999, border: "2px dashed rgba(103,232,249,0.6)" }} />
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ height: 12, width: 12, borderRadius: 999, background: "#34D399", boxShadow: "0 0 0 8px rgba(52,211,153,0.25)" }} />
              </div>
            </div>
            <div style={{ background: "#34D399", color: "#05122E", padding: "10px 12px", borderRadius: 10, textAlign: "center", fontWeight: 800, fontSize: 12 }}>Confirm check-in</div>
          </>
        )}
      </div>
    </div>
  );
}

export function BrandStamp({ light = false }: { light?: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <img src="/makemyops-icon-transparent.svg" alt="" width={40} height={40} />
      <div style={{ lineHeight: 1.1 }}>
        <div style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", fontWeight: 800, fontSize: 20, color: light ? "white" : "#05122E" }}>MakeMyOps</div>
        <div style={{ fontSize: 10, letterSpacing: 1.6, textTransform: "uppercase", color: light ? "#67E8F9" : "#1E4FD8" }}>Workforce Management</div>
      </div>
    </div>
  );
}

export function ZaamEndorsement({ light = true }: { light?: boolean }) {
  return (
    <div style={{ fontSize: 11, color: light ? "rgba(255,255,255,0.7)" : "#6B7280", letterSpacing: 0.4 }}>
      Powered by <span style={{ fontWeight: 700, color: light ? "white" : "#05122E" }}>Zaam AI Tech Global Solutions</span>
    </div>
  );
}

export function CTABadge({ label = "Book a Free Demo" }: { label?: string }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        background: "#22D3EE",
        color: "#05122E",
        fontWeight: 800,
        padding: "14px 22px",
        borderRadius: 999,
        fontSize: 18,
        boxShadow: "0 10px 30px -10px rgba(34,211,238,0.6)",
      }}
    >
      {label}
      <span style={{ fontSize: 20 }}>→</span>
    </div>
  );
}

export function FeatureTags({ items, light = false }: { items: string[]; light?: boolean }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {items.map((t) => (
        <span
          key={t}
          style={{
            fontSize: 13,
            fontWeight: 600,
            padding: "8px 14px",
            borderRadius: 999,
            border: light ? "1px solid rgba(255,255,255,0.25)" : "1px solid #DBEAFE",
            background: light ? "rgba(255,255,255,0.08)" : "#EFF6FF",
            color: light ? "white" : "#1E4FD8",
          }}
        >
          {t}
        </span>
      ))}
    </div>
  );
}
