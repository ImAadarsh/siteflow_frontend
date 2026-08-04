import { SecurityAd, type SecurityConcept } from "./security-concepts";
import type { FormatKey } from "./config";

export type CleaningConcept = {
  slug: string;
  name: string;
  eyebrow: string;
  headline: string;
  supporting: string;
  tags: string[];
  cta: string;
  variant: SecurityConcept["variant"];
};

export const CLEANING_CONCEPTS: CleaningConcept[] = [
  {
    slug: "missed-visit",
    name: "Missed Cleaning Visit",
    eyebrow: "Commercial Cleaning",
    headline: "Your Client Shouldn’t Be the First to Report a Missed Clean",
    supporting: "Track cleaner attendance and site coverage in real time.",
    tags: ["Live Attendance", "Site Coverage", "Cleaner Scheduling"],
    cta: "Book a Free Demo",
    variant: "missing-guard",
  },
  {
    slug: "manual-management",
    name: "Manual Cleaning Management",
    eyebrow: "From Chaos to Control",
    headline: "Still Managing Cleaners Through Spreadsheets and Calls?",
    supporting: "Manage schedules, attendance and site records from one platform.",
    tags: ["Cleaner Rotas", "Site Allocation", "Mobile Access"],
    cta: "Learn More",
    variant: "excel-whatsapp",
  },
  {
    slug: "workforce-visibility",
    name: "Cleaner Visibility",
    eyebrow: "Live Supervisor View",
    headline: "See Every Cleaner, Shift and Client Site from One Dashboard",
    supporting: "Give supervisors better control across multiple locations.",
    tags: ["Multi-Site View", "Shift Monitoring", "Supervisor Control"],
    cta: "See MakeMyOps in Action",
    variant: "command-centre",
  },
  {
    slug: "proof-of-work",
    name: "Proof of Work",
    eyebrow: "Configurable Workflow",
    headline: "Attendance Alone Doesn’t Prove the Job Was Done",
    supporting: "Support checklists, site records and photo-based proof of work.",
    tags: ["Task Checklists", "Photo Records", "Site Instructions"],
    cta: "Book a Free Demo",
    variant: "gps-attendance",
  },
  {
    slug: "timesheets",
    name: "Cleaning Timesheets",
    eyebrow: "Timesheet Accuracy",
    headline: "Manual Cleaning Timesheets Cost Time and Profit",
    supporting: "Connect schedules with clearer attendance records.",
    tags: ["Verified Hours", "Timesheet Support", "Better Labour Visibility"],
    cta: "Schedule a Demo",
    variant: "overtime-payroll",
  },
  {
    slug: "scale-contracts",
    name: "Scale Cleaning Contracts",
    eyebrow: "Scale With Confidence",
    headline: "Manage More Cleaning Contracts Without More Admin",
    supporting: "Scale your cleaning operation with better workforce visibility.",
    tags: ["Multiple Contracts", "Central Scheduling", "Workforce Visibility"],
    cta: "Learn More",
    variant: "scale-contracts",
  },
];

export function CleaningAd({
  concept,
  format,
  w,
  h,
}: {
  concept: CleaningConcept;
  format: FormatKey;
  w: number;
  h: number;
}) {
  // Reuse the shared ad renderer with cleaning-specific copy.
  const asSecurity: SecurityConcept = { ...concept };
  return <SecurityAd concept={asSecurity} format={format} w={w} h={h} />;
}
