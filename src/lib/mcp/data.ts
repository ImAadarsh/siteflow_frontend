import {
  security,
  cleaning,
  facilities,
  construction,
  staffing,
} from "@/components/makemyops/niche-content";
import type { NicheContent } from "@/components/makemyops/NichePage";

export const SITE_URL = "https://makemyops.zaamaitech.com";
export const CALENDAR_URL =
  "https://link.zaamaitech.com/widget/booking/GQwx3C7B0ETYHU3pTHMj";

export const COMPANY = {
  name: "Zaam AI Tech Global Solutions",
  product: "MakeMyOps",
  email: "info@zaamaitech.com",
  phone: "07990 383874",
  companyNumber: "16720051",
  address: "Stoke-On-Trent, United Kingdom",
  website: SITE_URL,
};

export const INDUSTRIES: Record<
  string,
  { slug: string; name: string; path: string; content: NicheContent }
> = {
  security: {
    slug: "security",
    name: "Security Guarding Companies",
    path: "/security-workforce-management",
    content: security,
  },
  cleaning: {
    slug: "cleaning",
    name: "Commercial Contract Cleaning Companies",
    path: "/cleaning-workforce-management",
    content: cleaning,
  },
  facilities: {
    slug: "facilities",
    name: "Facilities Management Contractors",
    path: "/facilities-workforce-management",
    content: facilities,
  },
  construction: {
    slug: "construction",
    name: "Construction Labour Subcontractors",
    path: "/construction-workforce-management",
    content: construction,
  },
  staffing: {
    slug: "staffing",
    name: "Temporary Staffing Agencies",
    path: "/staffing-agency-workforce-management",
    content: staffing,
  },
};

export const INDUSTRY_SLUGS = Object.keys(INDUSTRIES) as (keyof typeof INDUSTRIES)[];
