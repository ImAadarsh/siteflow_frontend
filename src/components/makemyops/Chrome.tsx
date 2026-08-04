import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { BrandLockup } from "./ui";
import zaamLogo from "@/assets/zaam-logo.asset.json";

const industries = [
  { label: "Security", href: "/security-workforce-management" },
  { label: "Commercial Cleaning", href: "/cleaning-workforce-management" },
  { label: "Facilities Management", href: "/facilities-workforce-management" },
  { label: "Construction", href: "/construction-workforce-management" },
  { label: "Staffing Agencies", href: "/staffing-agency-workforce-management" },
];

const navLinks = [
  { label: "Platform", href: "#platform" },
  { label: "Features", href: "#features" },
  { label: "Industries", href: "#industries" },
  { label: "How It Works", href: "#how" },
  { label: "Mobile App", href: "#mobile" },
  { label: "FAQs", href: "#faqs" },
];

const DEMO_HREF =
  "https://link.zaamaitech.com/widget/booking/GQwx3C7B0ETYHU3pTHMj?backgroundColor=%23ffffff&primaryColor=%230F1C29FF&buttonText=Schedule+Meeting&showCalendarTitle=true&showCalendarDescription=true&showCalendarDetails=true&default=false";
const TEL_HREF = "tel:07990383874";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <header
      className={
        "sticky top-0 z-50 backdrop-blur-md transition-colors duration-200 " +
        (scrolled
          ? "bg-navy-deep/95 border-b border-white/10"
          : "bg-navy-deep/80 border-b border-white/5")
      }
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="flex items-center justify-between gap-4 h-14 md:h-16">
          {/* Left: logo + endorsement */}
          <a href="#top" className="flex items-center gap-3 min-w-0 shrink-0" aria-label="MakeMyOps home">
            <BrandLockup dense />
            <span className="hidden xl:flex items-center gap-1.5 pl-3 ml-1 border-l border-white/15 text-[10px] text-white/60 whitespace-nowrap">
              Powered by
              <img src={zaamLogo.url} alt="" className="h-5 w-5 rounded object-cover" />
              <span className="font-semibold text-white/80">Zaam AI Tech</span>
            </span>
          </a>

          {/* Center: navigation */}
          <nav
            className="hidden lg:flex items-center gap-5 xl:gap-7"
            aria-label="Primary"
          >
            {navLinks.map((l) =>
              l.label === "Industries" ? (
                <IndustriesDropdown key={l.href} />
              ) : (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-sm font-medium text-white/75 hover:text-white transition-colors whitespace-nowrap"
                >
                  {l.label}
                </a>
              )
            )}
          </nav>

          {/* Right: phone + CTA */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <a
              href="https://wa.me/447757162276?text=Hi%20MakeMyOps%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20workforce%20management%20platform."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with MakeMyOps on WhatsApp"
              data-contact-type="whatsapp"
              data-contact-number="+447757162276"
              className="hidden xl:inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white whitespace-nowrap"
            >
              <svg viewBox="0 0 32 32" className="h-4 w-4 text-[#25D366]" fill="currentColor" aria-hidden="true">
                <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.708.888.888 0 2.335-.53 2.678-1.418.114-.287.187-.615.187-.93 0-.66-1.98-1.663-2.593-1.663zm-2.775 5.85c-4.72 0-8.567-3.848-8.567-8.568 0-4.72 3.847-8.567 8.567-8.567 4.72 0 8.568 3.847 8.568 8.567 0 4.72-3.848 8.568-8.568 8.568zm0-18.774c-5.63 0-10.204 4.575-10.204 10.204 0 1.977.573 3.895 1.634 5.55l-2.096 6.185 6.396-2.05a10.184 10.184 0 0 0 5.273 1.462c5.63 0 10.204-4.573 10.204-10.203 0-5.63-4.573-10.205-10.204-10.205z" />
              </svg>
              07757 162276
            </a>
            <a
              href={TEL_HREF}
              aria-label="Call MakeMyOps on 07990 383874"
              data-contact-type="phone"
              data-contact-number="+447990383874"
              className="hidden xl:inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white whitespace-nowrap"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-cyan" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              07990 383874
            </a>
            <a
              href={DEMO_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-cyan px-4 py-2 text-sm font-semibold text-navy-deep shadow-lg shadow-cyan/20 hover:bg-sky transition-colors min-h-[40px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2"
            >
              Book a Free Demo
            </a>
          </div>


          {/* Mobile / tablet hamburger */}
          <button
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg text-white/90 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="makemyops-mobile-nav"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>

        {/* Mobile panel */}
        {open && (
          <div id="makemyops-mobile-nav" className="lg:hidden pb-4">
            <nav className="flex flex-col gap-1 border-t border-white/10 pt-3" aria-label="Mobile">
              {navLinks.map((l, i) =>
                l.label === "Industries" ? null : (
                  <a
                    key={l.href}
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-3 text-sm font-medium text-white/85 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                  >
                    {l.label}
                  </a>
                )
              )}
              <div className="px-3 py-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-2">Industries</div>
                <div className="flex flex-col gap-0.5">
                  {industries.map((ind) => (
                    <Link
                      key={ind.href}
                      to={ind.href}
                      onClick={() => setOpen(false)}
                      className="rounded-md px-3 py-2.5 text-sm font-medium text-white/80 hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                    >
                      {ind.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-2 pt-3">
                <a
                  href="https://wa.me/447757162276?text=Hi%20MakeMyOps%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20workforce%20management%20platform."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  aria-label="Chat with MakeMyOps on WhatsApp"
                  data-contact-type="whatsapp"
                  data-contact-number="+447757162276"
                  className="rounded-md border border-white/15 px-3 py-2.5 text-sm font-semibold text-white text-center hover:bg-white/5"
                >
                  WhatsApp MakeMyOps · 07757 162276
                </a>
                <a
                  href={TEL_HREF}
                  onClick={() => setOpen(false)}
                  aria-label="Call MakeMyOps on 07990 383874"
                  data-contact-type="phone"
                  data-contact-number="+447990383874"
                  className="rounded-md border border-white/15 px-3 py-2.5 text-sm font-semibold text-white text-center hover:bg-white/5"
                >
                  Call MakeMyOps · 07990 383874
                </a>
                <a
                  href={DEMO_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center rounded-lg bg-cyan px-4 py-3 text-sm font-semibold text-navy-deep shadow-lg shadow-cyan/20 hover:bg-sky transition-colors"
                >
                  Book a Free Demo
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

function IndustriesDropdown() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const itemsRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [dropdownOpen]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLAnchorElement>, index: number) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = (index + 1) % industries.length;
      itemsRef.current[next]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (index - 1 + industries.length) % industries.length;
      itemsRef.current[prev]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      itemsRef.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      itemsRef.current[industries.length - 1]?.focus();
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => {
        hoverTimeoutRef.current = setTimeout(() => setDropdownOpen(true), 150);
      }}
      onMouseLeave={() => {
        if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
        hoverTimeoutRef.current = setTimeout(() => setDropdownOpen(false), 150);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={dropdownOpen}
        aria-haspopup="true"
        onClick={() => setDropdownOpen((v) => !v)}
        className="flex items-center gap-1 rounded-md px-1 py-1 text-sm font-medium text-white/75 hover:text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
      >
        Industries
        <svg
          className={`h-4 w-4 transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>
      {dropdownOpen && (
        <div className="absolute left-0 top-full mt-2 w-56 rounded-lg border border-white/10 bg-navy-deep/95 backdrop-blur-md shadow-lg shadow-black/20 py-1.5">
          {industries.map((ind, i) => (
            <Link
              key={ind.href}
              ref={(el) => { itemsRef.current[i] = el; }}
              to={ind.href}
              onClick={() => setDropdownOpen(false)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              className="block rounded-md mx-1 px-3 py-2 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:text-white"
            >
              {ind.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white/80">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-14">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <BrandLockup />
            <p className="mt-4 text-sm text-white/60 max-w-sm">
              MakeMyOps · Workforce Management Platform. Powered by Zaam AI Tech Global Solutions.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-white/50">
              <img src={zaamLogo.url} alt="Zaam AI Tech Global Solutions" className="h-8 w-8 rounded" />
              <span>Zaam AI Tech Global Solutions</span>
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-cyan mb-3">Platform</div>
            <ul className="space-y-2 text-sm">
              <li><a href="#platform" className="hover:text-white">Platform</a></li>
              <li><a href="#industries" className="hover:text-white">Industries</a></li>
              <li><a href="#demo" className="hover:text-white">Book a Demo</a></li>
              <li><a href="#faqs" className="hover:text-white">FAQs</a></li>
            </ul>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-cyan mb-3">Contact</div>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://wa.me/447757162276?text=Hi%20MakeMyOps%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20workforce%20management%20platform."
                  target="_blank"
                  rel="noopener noreferrer"
                  data-contact-type="whatsapp"
                  data-contact-number="+447757162276"
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <svg viewBox="0 0 32 32" className="h-4 w-4 text-[#25D366]" fill="currentColor" aria-hidden="true"><path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.708.888.888 0 2.335-.53 2.678-1.418.114-.287.187-.615.187-.93 0-.66-1.98-1.663-2.593-1.663zm-2.775 5.85c-4.72 0-8.567-3.848-8.567-8.568 0-4.72 3.847-8.567 8.567-8.567 4.72 0 8.568 3.847 8.568 8.567 0 4.72-3.848 8.568-8.568 8.568zm0-18.774c-5.63 0-10.204 4.575-10.204 10.204 0 1.977.573 3.895 1.634 5.55l-2.096 6.185 6.396-2.05a10.184 10.184 0 0 0 5.273 1.462c5.63 0 10.204-4.573 10.204-10.203 0-5.63-4.573-10.205-10.204-10.205z" /></svg>
                  WhatsApp 07757 162276
                </a>
              </li>
              <li>
                <a href="tel:+447990383874" data-contact-type="phone" data-contact-number="+447990383874" className="inline-flex items-center gap-2 hover:text-white">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 text-cyan" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  Call 07990 383874
                </a>
              </li>
              <li><a href="mailto:info@zaamaitech.com" className="hover:text-white break-all">info@zaamaitech.com</a></li>
              <li className="text-white/60">
                <address className="not-italic leading-relaxed">
                  Suites 2, 1st Floor<br />
                  Chepstow House<br />
                  Bryan Street<br />
                  Stoke-On-Trent<br />
                  England ST1 5AJ
                </address>
              </li>
              <li className="text-white/60">Company No. 16720051</li>
              <li className="text-white/50">Registered in England and Wales</li>
            </ul>
          </div>

        </div>
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-white/50">
          <div>© {new Date().getFullYear()} Zaam AI Tech Global Solutions. All rights reserved.</div>
          <div className="flex gap-5">
            <a href="#privacy" className="hover:text-white">Privacy Policy</a>
            <a href="#terms" className="hover:text-white">Terms and Conditions</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
