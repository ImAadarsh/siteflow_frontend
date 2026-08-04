import type { ReactNode, SVGProps } from "react";

/** MakeMyOps product icon: location pin + flow arrow + people. */
export function MakeMyOpsIcon({ className = "h-8 w-8", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} {...props}>
      <defs>
        <linearGradient id="sf-g" x1="0" y1="0" x2="48" y2="48">
          <stop offset="0" stopColor="#22D3EE" />
          <stop offset="1" stopColor="#1E4FD8" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#sf-g)" />
      <path
        d="M24 11c-5 0-9 3.9-9 8.7 0 6.5 9 15.3 9 15.3s9-8.8 9-15.3C33 14.9 29 11 24 11Z"
        stroke="white"
        strokeWidth="2.2"
        fill="none"
      />
      <circle cx="24" cy="19.5" r="3" fill="white" />
      <path d="M14 39h20" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M30 36l4 3-4 3" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

export function BrandLockup({ dense = false }: { dense?: boolean }) {
  const size = dense ? 32 : 40;
  return (
    <div className="flex items-center gap-3">
      <img
        src="/makemyops-icon-transparent.svg"
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        className={dense ? "h-8 w-8" : "h-10 w-10"}
      />
      <div className="leading-tight">
        <div className="font-display text-lg font-extrabold tracking-tight text-white">
          MakeMyOps
        </div>
        {!dense && (
          <div className="text-[10px] uppercase tracking-[0.14em] text-cyan/90">
            Workforce Management
          </div>
        )}
      </div>
    </div>
  );
}

type BtnProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "gold";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  target?: string;
  rel?: string;
  "aria-label"?: string;
};

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  disabled,
  target,
  rel,
  ...rest
}: BtnProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed min-h-[44px]";
  const styles: Record<string, string> = {
    primary: "bg-cyan text-navy-deep hover:bg-sky shadow-lg shadow-cyan/20",
    secondary:
      "bg-white/5 text-white border border-white/15 hover:bg-white/10 backdrop-blur",
    ghost: "text-white/80 hover:text-white",
    gold: "bg-gold text-navy-deep hover:brightness-105 shadow-lg shadow-gold/20",
  };
  const cls = `${base} ${styles[variant]} ${className}`;
  if (href) {
    const isExternal = /^https?:\/\//i.test(href);
    const resolvedTarget = target ?? (isExternal ? "_blank" : undefined);
    const resolvedRel = rel ?? (isExternal ? "noopener noreferrer" : undefined);
    return (
      <a href={href} className={cls} target={resolvedTarget} rel={resolvedRel} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls} {...rest}>
      {children}
    </button>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  invert = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  invert?: boolean;
}) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`${alignCls} max-w-3xl mb-12`}>
      {eyebrow && (
        <div
          className={`text-xs font-semibold uppercase tracking-[0.18em] mb-3 ${
            invert ? "text-cyan" : "text-blue"
          }`}
        >
          {eyebrow}
        </div>
      )}
      <h2
        className={`font-display text-3xl md:text-4xl lg:text-5xl font-extrabold ${
          invert ? "text-white" : "text-navy-deep"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base md:text-lg ${
            invert ? "text-white/70" : "text-muted-foreground"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function BrowserFrame({ children, url = "app.makemyops.uk" }: { children: ReactNode; url?: string }) {
  return (
    <div className="rounded-xl overflow-hidden border border-white/10 bg-navy shadow-2xl shadow-navy-deep/50">
      <div className="flex items-center gap-2 px-3 py-2 bg-navy-deep/80 border-b border-white/5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
        </div>
        <div className="flex-1 text-center text-[11px] text-white/50 font-mono">{url}</div>
      </div>
      <div className="bg-paper text-navy-deep">{children}</div>
    </div>
  );
}

export function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative mx-auto w-[240px] rounded-[2.2rem] border-[10px] border-navy-deep bg-navy-deep shadow-2xl shadow-navy-deep/60 ${className}`}>
      <div className="absolute left-1/2 top-1.5 -translate-x-1/2 h-4 w-20 rounded-full bg-navy-deep z-10" />
      <div className="rounded-[1.5rem] overflow-hidden bg-navy aspect-[9/19]">
        {children}
      </div>
    </div>
  );
}
