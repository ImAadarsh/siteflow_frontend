import type { NicheContent } from "./NichePage";
import heroSecurity from "@/assets/makemyops/industry-heroes/hero-security.png.asset.json";
import heroCleaning from "@/assets/makemyops/industry-heroes/hero-cleaning.png.asset.json";
import heroFacilities from "@/assets/makemyops/industry-heroes/hero-facilities.png.asset.json";
import heroConstruction from "@/assets/makemyops/industry-heroes/hero-construction.png.asset.json";
import heroStaffing from "@/assets/makemyops/industry-heroes/hero-staffing.png.asset.json";
import {
  MapPinCheck,
  Route,
  Clock,
  ClockAlert,
  Clock3,
  FileWarning,
  BadgeCheck,
  MessageSquareWarning,
  MessagesSquare,
  CalendarX,
  ClipboardList,
  SprayCan,
  Eye,
  Network,
  TimerOff,
  Zap,
  BarChart3,
  Blocks,
  Users,
  IdCard,
  HardHat,
  TrendingUp,
  CloudRain,
  CalendarClock,
  UserCheck,
  MapPinned,
  Calculator,
} from "lucide-react";

const sharedHow = (industryName: string) => ({
  title: `Get ${industryName} Running on MakeMyOps in Four Steps`,
  subtitle: "A typical rollout for a UK operation like yours.",
  steps: [
    { n: "01", t: "Set up your workforce", d: "Add your company, client sites and workforce in minutes." },
    { n: "02", t: "Build shifts and rotas", d: "Create shift patterns, rotas and site assignments for your teams." },
    { n: "03", t: "Employees use the app", d: "Workers check in via GPS, complete duties and log incidents on their phone." },
    { n: "04", t: "Manage & report", d: "Monitor live operations, review reports and prepare accurate timesheets." },
  ],
});

const sharedOutcomes = {
  title: "Reduce Admin. Improve Accountability. Protect Profitability.",
  subtitle: "What operators typically see after moving to MakeMyOps.",
  items: [
    { t: "Fewer missed shifts", d: "Coverage gaps and no-shows surface in real time." },
    { t: "More accurate attendance", d: "GPS and geofence verification replaces guesswork." },
    { t: "Faster incident response", d: "Reports and SOS reach managers the moment they happen." },
    { t: "Cleaner payroll records", d: "Verified hours reduce disputes and correction cycles." },
  ],
};

import iconUnverifiedCheckins from "@/assets/makemyops/security-problem-icons/unverified-checkins.svg";
import iconMissedPatrols from "@/assets/makemyops/security-problem-icons/missed-patrols.svg";
import iconLateRelief from "@/assets/makemyops/security-problem-icons/late-relief.svg";
import iconSlowIncidentReports from "@/assets/makemyops/security-problem-icons/slow-incident-reports.svg";
import iconLicenceTracking from "@/assets/makemyops/security-problem-icons/licence-tracking.svg";
import iconClientDisputes from "@/assets/makemyops/security-problem-icons/client-disputes.svg";
import iconOvertimeCreep from "@/assets/makemyops/security-problem-icons/overtime-creep.svg";
import iconFragmentedComms from "@/assets/makemyops/security-problem-icons/fragmented-comms.svg";

export const security: NicheContent = {
  heroImage: { src: heroSecurity.url, alt: "MakeMyOps security workforce management dashboard with professional security guard" },
  industryName: "Security Guarding",
  eyebrow: "Industry Solution · Security Guarding",
  heroTitle: "Manage Guards, Shifts and Security Sites from One Platform.",
  heroSubtitle:
    "Schedule officers, verify site attendance with GPS and geofencing, and manage patrols, checkpoints and incidents across every client site.",
  problem: {
    title: "The Everyday Challenges of Running a Guarding Operation",
    subtitle: "Mobile officers, multiple client sites and shift-based cover make manual systems break down fast.",
    items: [
      { t: "Unverified check-ins", d: "No proof officers were actually on site.", icon: MapPinCheck, iconSrc: iconUnverifiedCheckins },
      { t: "Missed patrols", d: "Checkpoints skipped without visibility.", icon: Route, iconSrc: iconMissedPatrols },
      { t: "Late relief", d: "Sites left uncovered between shifts.", icon: ClockAlert, iconSrc: iconLateRelief },
      { t: "Slow incident reports", d: "Information reaches the office hours later.", icon: FileWarning, iconSrc: iconSlowIncidentReports },
      { t: "Licence tracking", d: "SIA licences and renewals lost in inboxes.", icon: BadgeCheck, iconSrc: iconLicenceTracking },
      { t: "Client disputes", d: "No audit trail of hours actually worked.", icon: MessageSquareWarning, iconSrc: iconClientDisputes },
      { t: "Overtime creep", d: "Manual sheets hide the true labour cost.", icon: Clock3, iconSrc: iconOvertimeCreep },
      { t: "Fragmented comms", d: "WhatsApp groups replace real operations.", icon: MessagesSquare, iconSrc: iconFragmentedComms },
    ],
  },
  benefits: {
    title: "Built for the Realities of Guarding",
    items: [
      { t: "GPS Site Verification", d: "Confirm officers check in inside each site's geofence." },
      { t: "QR Patrol Checkpoints", d: "Prove patrols were completed on time and in order." },
      { t: "Live Coverage View", d: "See open, covered and uncovered posts at a glance." },
      { t: "Instant SOS Alerts", d: "Officers trigger help with one tap from the app." },
      { t: "Incident Reporting", d: "Photos, notes and severity captured from the field." },
      { t: "Licence & Document Records", d: "Store SIA licences, training and compliance in one place." },
    ],
  },
  features: {
    title: "MakeMyOps Features Most Relevant to Guarding",
    items: [
      "GPS attendance", "Geofencing", "QR checkpoints", "Patrol logs",
      "Incident reports", "SOS panic alerts", "Shift scheduling",
      "Site management", "SIA document storage", "Live command centre",
      "Timesheets", "Client site reporting",
    ],
  },
  howItWorks: sharedHow("Security Guarding"),
  outcomes: sharedOutcomes,
  faqs: [
    { q: "Can MakeMyOps verify officers are physically on site?", a: "Yes. GPS check-ins are validated against each site's geofence, so officers can only clock on when they're actually there." },
    { q: "Does MakeMyOps support patrol checkpoints?", a: "Yes. Officers scan QR checkpoints during patrols and each scan is timestamped and geolocated." },
    { q: "How are SOS alerts handled?", a: "Officers can trigger an SOS one-tap alert from the mobile app. Managers get an immediate notification with location and identity." },
    { q: "Can we store SIA licences in MakeMyOps?", a: "Yes. Licences, training and other documents are stored per employee with expiry tracking." },
    { q: "Can supervisors see uncovered posts in real time?", a: "Yes. The command centre shows open, covered and uncovered shifts across every client site." },
    { q: "Does the app work offline on rural sites?", a: "Yes. The worker app queues check-ins, patrols and reports offline and syncs when signal returns." },
  ],
};

export const cleaning: NicheContent = {
  heroImage: { src: heroCleaning.url, alt: "MakeMyOps commercial cleaning workforce management dashboard with professional cleaner" },
  industryName: "Commercial Cleaning",
  eyebrow: "Industry Solution · Commercial Cleaning",
  heroTitle: "Manage Cleaners, Client Sites and Proof of Work from One Platform.",
  heroSubtitle:
    "Manage recurring cleaning rotas, verify site attendance, run site checklists and prepare accurate timesheets across every contract.",
  problem: {
    title: "Why Recurring Cleaning Contracts Get Messy",
    subtitle: "Small windows, spread-out sites and rotating staff make it hard to prove what's actually being delivered.",
    items: [
      { t: "Missed cleans", d: "No visibility when a shift is skipped.", icon: CalendarX },
      { t: "Unverified attendance", d: "Hard to prove staff were on site.", icon: MapPinCheck },
      { t: "Checklist gaps", d: "Site tasks not consistently completed.", icon: ClipboardList },
      { t: "Client complaints", d: "Little evidence to defend service levels.", icon: MessageSquareWarning },
      { t: "Rota chaos", d: "Cover changes tracked over messages and paper.", icon: CalendarClock },
      { t: "Cleaning products & COSHH", d: "Records scattered and hard to audit.", icon: SprayCan },
      { t: "Payroll disputes", d: "Timesheets don't match what was worked.", icon: FileWarning },
      { t: "Site-by-site KPIs", d: "No consistent reporting per contract.", icon: Eye },
    ],
  },
  benefits: {
    title: "Built for Multi-Site Cleaning Operations",
    items: [
      { t: "Recurring Shift Patterns", d: "Set repeating cleans per site and let the rota build itself." },
      { t: "GPS Site Check-ins", d: "Confirm cleaners are on the correct site before they start." },
      { t: "Digital Site Checklists", d: "Tick off tasks, add photo evidence and prove service delivery." },
      { t: "Photo Evidence", d: "Attach before/after photos to each shift or task." },
      { t: "Site-by-Site Reporting", d: "Show clients exactly what was delivered per contract." },
      { t: "Accurate Timesheets", d: "Verified hours ready for payroll each period." },
    ],
  },
  features: {
    title: "MakeMyOps Features Most Relevant to Cleaning",
    items: [
      "Recurring shifts", "GPS attendance", "Geofencing", "Site checklists",
      "Photo evidence", "Site management", "Client reporting",
      "Certification storage", "Timesheets", "Incident logs",
      "Mobile app", "Command centre",
    ],
  },
  howItWorks: sharedHow("Commercial Cleaning"),
  outcomes: sharedOutcomes,
  faqs: [
    { q: "Can MakeMyOps manage recurring cleaning rotas?", a: "Yes. Set repeating shift patterns per site and duplicate weekly or monthly rotas with a few clicks." },
    { q: "Can cleaners complete site checklists in the app?", a: "Yes. Each site can have its own checklist that cleaners tick off during their shift, with optional photo evidence." },
    { q: "Can we produce reports per client site?", a: "Yes. MakeMyOps reports on attendance, tasks completed and hours worked per site, ready to share with clients." },
    { q: "Can we prove attendance to clients?", a: "Yes. GPS check-ins and geofenced verification create a clear audit trail." },
    { q: "Does the app work on older phones?", a: "The worker app is designed for a wide range of Android and iOS devices and works with weak connectivity." },
    { q: "Can we store training and DBS records?", a: "Yes. Store documents and certifications per employee with expiry tracking." },
  ],
};

export const facilities: NicheContent = {
  heroImage: { src: heroFacilities.url, alt: "MakeMyOps facilities management dashboard with cleaning, security and maintenance teams" },
  industryName: "Facilities Management",
  eyebrow: "Industry Solution · Facilities Management",
  heroTitle: "Manage Every Facilities Team and Client Site from One Platform.",
  heroSubtitle:
    "Coordinate multi-trade teams across client portfolios, verify attendance, manage tasks and prove SLA delivery from one platform.",
  problem: {
    title: "Coordinating Multi-Trade FM Teams is Hard",
    subtitle: "Different trades, different sites, different SLAs — usually held together by spreadsheets and calls.",
    items: [
      { t: "Split team visibility", d: "Trades tracked in separate systems.", icon: Network },
      { t: "SLA slippage", d: "Response times not measured consistently.", icon: TimerOff },
      { t: "Unverified attendance", d: "No proof of site visits.", icon: MapPinCheck },
      { t: "Reactive job overload", d: "Ad-hoc jobs disrupt planned work.", icon: Zap },
      { t: "Certification tracking", d: "Trade qualifications hard to keep current.", icon: BadgeCheck },
      { t: "Client reporting", d: "Manual monthly reports eat manager time.", icon: BarChart3 },
      { t: "Timesheet disputes", d: "Hours don't line up with what was worked.", icon: Clock },
      { t: "Fragmented tools", d: "One tool per trade instead of one platform.", icon: Blocks },
    ],
  },
  benefits: {
    title: "Built for Multi-Trade FM Providers",
    items: [
      { t: "One Rota, Every Trade", d: "Coordinate cleaning, security, maintenance and grounds from one schedule." },
      { t: "Site-Based Task Management", d: "Assign planned and reactive tasks per site." },
      { t: "GPS Attendance", d: "Prove every site visit with geofence-verified check-ins." },
      { t: "SLA-Friendly Reporting", d: "Show clients response and completion metrics per site." },
      { t: "Compliance Records", d: "Store certifications and training for every trade." },
      { t: "Command Centre View", d: "Live visibility across your entire FM portfolio." },
    ],
  },
  features: {
    title: "MakeMyOps Features Most Relevant to FM",
    items: [
      "Multi-trade scheduling", "Site management", "GPS attendance",
      "Task management", "Photo evidence", "Site checklists",
      "Certifications", "Incident reports", "Client reporting",
      "Command centre", "Timesheets", "Mobile app",
    ],
  },
  howItWorks: sharedHow("Facilities Management"),
  outcomes: sharedOutcomes,
  faqs: [
    { q: "Can MakeMyOps handle multiple trades in one platform?", a: "Yes. Security, cleaning, maintenance and grounds teams can all be scheduled, managed and reported on in one system." },
    { q: "Can we report on SLA performance per client?", a: "Yes. MakeMyOps tracks attendance, task completion and hours per site and per client for SLA-ready reporting." },
    { q: "Can we handle reactive jobs?", a: "Yes. Reactive tasks can be created on the fly and assigned to available staff on the correct site." },
    { q: "Can we store trade certifications?", a: "Yes. Store trade cards, training and compliance documents per employee with expiry tracking." },
    { q: "Does MakeMyOps support multiple client portfolios?", a: "Yes. Sites and teams can be organised per client, with client-level dashboards and reports." },
    { q: "Can supervisors see live activity across every site?", a: "Yes. The command centre shows live coverage, incidents and attendance across the whole portfolio." },
  ],
};

export const construction: NicheContent = {
  heroImage: { src: heroConstruction.url, alt: "MakeMyOps construction labour management dashboard with construction site supervisor" },
  industryName: "Construction Labour",
  eyebrow: "Industry Solution · Construction Labour",
  heroTitle: "Manage Construction Labour, Site Attendance and Worker Hours.",
  heroSubtitle:
    "Track crews across active projects, verify site attendance with GPS, manage CSCS records and prepare accurate timesheets by project.",
  problem: {
    title: "Managing Labour Across Live Sites is Chaotic",
    subtitle: "Crews move between projects, hours get disputed and compliance paperwork piles up.",
    items: [
      { t: "Unverified site hours", d: "Hard to prove who was on which project.", icon: MapPinCheck },
      { t: "Crew movement", d: "Labour shifts between sites without visibility.", icon: Users },
      { t: "CSCS & training tracking", d: "Cards and certificates lost in inboxes.", icon: IdCard },
      { t: "Manual timesheets", d: "Errors and delays every pay run.", icon: ClipboardList },
      { t: "Project cost creep", d: "Labour hours per project unclear until too late.", icon: TrendingUp },
      { t: "Site attendance disputes", d: "No trusted record for client discussions.", icon: FileWarning },
      { t: "H&S incidents", d: "Reports delayed by paper forms.", icon: HardHat },
      { t: "Weather & no-shows", d: "Cover gaps not surfaced in real time.", icon: CloudRain },
    ],
  },
  benefits: {
    title: "Built for Labour Subcontractors",
    items: [
      { t: "Project-Based Scheduling", d: "Assign crews and hours by project and site." },
      { t: "GPS Site Attendance", d: "Confirm crew are on the correct project site." },
      { t: "CSCS & Certification Storage", d: "Keep cards, tickets and training records current." },
      { t: "Verified Timesheets", d: "Prepare payroll from real, verified hours." },
      { t: "H&S Incident Reporting", d: "Log incidents and near-misses instantly from the app." },
      { t: "Hours per Project", d: "See labour cost by project as it accrues." },
    ],
  },
  features: {
    title: "MakeMyOps Features Most Relevant to Construction",
    items: [
      "Project-based scheduling", "GPS attendance", "Geofencing",
      "Site management", "CSCS document storage", "Certifications",
      "Incident reports", "Photo evidence", "Timesheets",
      "Command centre", "Mobile app", "Offline mode",
    ],
  },
  howItWorks: sharedHow("Construction Labour"),
  outcomes: sharedOutcomes,
  faqs: [
    { q: "Can we schedule crews by project and site?", a: "Yes. Sites can represent live projects and crews are assigned to shifts on each one." },
    { q: "Can we store CSCS and training records?", a: "Yes. Cards, tickets and training records are stored per worker with expiry tracking." },
    { q: "Can we track labour hours per project?", a: "Yes. Verified hours are tracked per project so you can see labour spend as it accrues." },
    { q: "Does GPS check-in work on busy sites?", a: "Yes. Geofence radius and check-in behaviour can be tuned per site." },
    { q: "Can workers log incidents from site?", a: "Yes. Workers can log H&S incidents and near-misses with photos and notes." },
    { q: "Does the app work with weak signal?", a: "Yes. The app queues actions offline and syncs when the phone reconnects." },
  ],
};

export const staffing: NicheContent = {
  heroImage: { src: heroStaffing.url, alt: "MakeMyOps temporary staffing workforce dashboard with staffing operations manager" },
  industryName: "Staffing Agencies",
  formIndustry: "Temporary Staffing Agency",
  eyebrow: "Industry Solution · Temporary Staffing",
  heroTitle: "Fill Client Shifts, Track Workers and Approve Timesheets.",
  heroSubtitle:
    "Deploy temporary workers to client sites, verify attendance, manage timesheets and turn every shift into clean, invoice-ready data.",
  problem: {
    title: "Deploying Temps Across Client Sites is Painful",
    subtitle: "Last-minute bookings, no-shows and disputed hours make agency margins fragile.",
    items: [
      { t: "Last-minute bookings", d: "Rotas rebuilt manually every day.", icon: CalendarClock },
      { t: "No-shows", d: "No live visibility until clients complain.", icon: CalendarX },
      { t: "Disputed hours", d: "Client vs worker vs agency disagreements.", icon: Clock },
      { t: "Manual timesheets", d: "Payroll and invoicing delayed each week.", icon: ClipboardList },
      { t: "Compliance records", d: "Right-to-work and training documents scattered.", icon: FileWarning },
      { t: "Worker availability", d: "Availability tracked over messages.", icon: UserCheck },
      { t: "Client site rules", d: "Site-specific rules not communicated clearly.", icon: MapPinned },
      { t: "Margin visibility", d: "Cost per shift unclear at booking time.", icon: Calculator },
    ],
  },
  benefits: {
    title: "Built for Temp Agency Operations",
    items: [
      { t: "Fast Shift Deployment", d: "Assign available workers to client shifts in seconds." },
      { t: "Worker Availability", d: "Track availability directly from the worker app." },
      { t: "GPS Attendance", d: "Verify temps are on the correct client site." },
      { t: "Right-to-Work Records", d: "Store compliance documents per worker." },
      { t: "Invoice-Ready Timesheets", d: "Verified hours ready for payroll and client invoicing." },
      { t: "Client Site Dashboards", d: "One live view per client, per site." },
    ],
  },
  features: {
    title: "MakeMyOps Features Most Relevant to Staffing",
    items: [
      "Shift scheduling", "Worker availability", "GPS attendance",
      "Geofencing", "Client site management", "Compliance documents",
      "Certifications", "Verified timesheets", "Command centre",
      "Mobile app", "Incident reports", "Reports & exports",
    ],
  },
  howItWorks: sharedHow("Temporary Staffing"),
  outcomes: sharedOutcomes,
  faqs: [
    { q: "Can workers set their availability in the app?", a: "Yes. Temps can indicate availability and preferred sites from the worker app." },
    { q: "Can we produce invoice-ready timesheets?", a: "Yes. Verified hours per client and per site can be exported for payroll and client invoicing." },
    { q: "Can we store right-to-work records?", a: "Yes. Store right-to-work, training and other compliance documents per worker with expiry tracking." },
    { q: "Can we manage multiple client sites?", a: "Yes. Sites can be organised per client with dedicated dashboards and reports." },
    { q: "Can we verify a temp is on the correct site?", a: "Yes. GPS and geofence-verified check-ins confirm the worker is on the right client site." },
    { q: "How quickly can we deploy shifts?", a: "Shifts can be assigned to available workers in seconds directly from the command centre." },
  ],
};
