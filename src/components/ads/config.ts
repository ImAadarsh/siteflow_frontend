export type IndustryKey =
  | "master"
  | "security"
  | "cleaning"
  | "facilities"
  | "construction"
  | "staffing";

export type Industry = {
  key: IndustryKey;
  slug: string;
  label: string;
  worker: string;
  headline: string;
  supporting: string;
  problem: string;
  features: string[];
  accent: string; // secondary accent (hex)
};

export const INDUSTRIES: Industry[] = [
  {
    key: "master",
    slug: "master",
    label: "Master (Generic)",
    worker: "Your Team",
    headline: "Manage People, Shifts & Sites",
    supporting: "One powerful workforce management platform",
    problem: "Still juggling spreadsheets & WhatsApp?",
    features: ["GPS Attendance", "Live Scheduling", "Digital Timesheets", "Incident Reports"],
    accent: "#22D3EE",
  },
  {
    key: "security",
    slug: "security",
    label: "Security Guarding",
    worker: "Security Guards",
    headline: "Manage Guards, Shifts & Sites",
    supporting: "Verified patrols, real-time visibility, zero missed shifts",
    problem: "Missed patrols costing you contracts?",
    features: ["Patrol Tracking", "SOS Alerts", "Licence Checks", "GPS Check-in"],
    accent: "#22D3EE",
  },
  {
    key: "cleaning",
    slug: "cleaning",
    label: "Commercial Cleaning",
    worker: "Cleaning Teams",
    headline: "Prove Every Clean, Every Site",
    supporting: "Photo proof, task checklists and verified attendance",
    problem: "Clients demanding proof of work?",
    features: ["Photo Proof", "Task Checklists", "GPS Attendance", "Client Reports"],
    accent: "#22D3EE",
  },
  {
    key: "facilities",
    slug: "facilities",
    label: "Facilities Management",
    worker: "FM Operatives",
    headline: "Every Team. Every Building. One Platform.",
    supporting: "Control shifts, maintenance and contracts in real time",
    problem: "Managing FM contracts on spreadsheets?",
    features: ["Multi-site Control", "Work Orders", "SLA Tracking", "Live Reports"],
    accent: "#22D3EE",
  },
  {
    key: "construction",
    slug: "construction",
    label: "Construction Labour",
    worker: "Site Workers",
    headline: "Track Labour, Hours & Site Safety",
    supporting: "Site attendance, inductions and incidents — all in one app",
    problem: "Can't verify who's actually on site?",
    features: ["Site Check-in", "Inductions", "Safety Reports", "Timesheets"],
    accent: "#22D3EE",
  },
  {
    key: "staffing",
    slug: "staffing",
    label: "Temporary Staffing",
    worker: "Temp Workers",
    headline: "Fill Shifts. Track Workers. Approve Timesheets.",
    supporting: "Match availability to client shifts in minutes",
    problem: "Losing shifts to slow fulfilment?",
    features: ["Shift Broadcast", "Worker Docs", "GPS Timesheets", "Client Portal"],
    accent: "#22D3EE",
  },
];

export type FormatKey = "square" | "portrait" | "story" | "landscape";
export const FORMATS: {
  key: FormatKey;
  label: string;
  w: number;
  h: number;
  safe: { top: number; right: number; bottom: number; left: number };
}[] = [
  { key: "square", label: "Square 1080×1080", w: 1080, h: 1080, safe: { top: 70, right: 70, bottom: 70, left: 70 } },
  { key: "portrait", label: "Portrait 1080×1350", w: 1080, h: 1350, safe: { top: 90, right: 70, bottom: 90, left: 70 } },
  { key: "story", label: "Story/Reel 1080×1920", w: 1080, h: 1920, safe: { top: 180, right: 70, bottom: 250, left: 70 } },
  { key: "landscape", label: "Landscape 1200×628", w: 1200, h: 628, safe: { top: 60, right: 60, bottom: 60, left: 60 } },
];

export type TemplateKey =
  | "problem-solution"
  | "dashboard-showcase"
  | "pain-question"
  | "feature-outcome"
  | "worker-mobile"
  | "growth-control";

export const TEMPLATES: { key: TemplateKey; label: string; slug: string }[] = [
  { key: "problem-solution", label: "Problem vs Solution", slug: "problem-vs-solution" },
  { key: "dashboard-showcase", label: "Dashboard Showcase", slug: "dashboard-showcase" },
  { key: "pain-question", label: "Pain-Point Question", slug: "pain-question" },
  { key: "feature-outcome", label: "Feature & Outcome", slug: "feature-outcome" },
  { key: "worker-mobile", label: "Worker + Mobile App", slug: "worker-mobile" },
  { key: "growth-control", label: "Growth & Control", slug: "growth-control" },
];
