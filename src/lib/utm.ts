// UTM + lead source capture helpers.
// Persists UTM params across page navigation using sessionStorage so a
// visitor who lands on / and later opens /security-workforce-management
// still submits the original campaign attribution.

const KEY = "makemyops_utm_v1";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

export type UtmParams = Partial<Record<(typeof UTM_KEYS)[number], string>>;

export type LeadContext = UtmParams & {
  pageUrl: string;
  referrer: string;
  leadSource: string;
};

function readStored(): UtmParams {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as UtmParams) : {};
  } catch {
    return {};
  }
}

function writeStored(v: UtmParams) {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(v));
  } catch {
    /* ignore quota / disabled storage */
  }
}

/** Capture UTM params from the current URL into sessionStorage (call once on mount). */
export function captureUtmFromUrl(): UtmParams {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const stored = readStored();
  const next: UtmParams = { ...stored };
  let changed = false;
  for (const k of UTM_KEYS) {
    const v = params.get(k);
    if (v && v.length <= 200) {
      next[k] = v;
      changed = true;
    }
  }
  if (changed) writeStored(next);
  return next;
}

function deriveLeadSource(utm: UtmParams, referrer: string): string {
  if (utm.utm_source) return utm.utm_source;
  if (!referrer) return "direct";
  try {
    const host = new URL(referrer).hostname;
    if (host.includes("google")) return "organic-google";
    if (host.includes("bing")) return "organic-bing";
    if (host.includes("facebook") || host.includes("fb.")) return "referral-facebook";
    if (host.includes("linkedin")) return "referral-linkedin";
    return `referral-${host}`;
  } catch {
    return "referral";
  }
}

/** Read stored UTMs + current page URL/referrer for form submission. */
export function getLeadContext(): LeadContext {
  if (typeof window === "undefined") {
    return { pageUrl: "", referrer: "", leadSource: "direct" };
  }
  const utm = { ...readStored(), ...captureUtmFromUrl() };
  const referrer = document.referrer || "";
  return {
    ...utm,
    pageUrl: window.location.href,
    referrer,
    leadSource: deriveLeadSource(utm, referrer),
  };
}
