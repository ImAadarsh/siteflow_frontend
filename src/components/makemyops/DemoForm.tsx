import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "./ui";
import { captureUtmFromUrl, getLeadContext } from "@/lib/utm";

const schema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(100),
  company: z.string().trim().min(2, "Please enter your company name").max(120),
  email: z.string().trim().email("Enter a valid work email").max(255),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number")
    .max(20)
    .regex(/^[+()0-9\s-]+$/, "Enter a valid phone number"),
  industry: z.string().min(1, "Please select an industry"),
  employees: z.string().min(1, "Please select a range"),
  sites: z.string().trim().max(20).optional().or(z.literal("")),
  currentSystem: z.string().min(1, "Please select an option"),
  preferredDate: z.string().max(20).optional().or(z.literal("")),
  preferredTime: z.string().max(20).optional().or(z.literal("")),
  notes: z.string().max(1000).optional().or(z.literal("")),
  consent: z.literal(true, { message: "Please confirm consent to continue" }),
  // honeypot
  website: z.string().max(0).optional().or(z.literal("")),
});

type FormValues = z.infer<typeof schema>;

const industries = [
  "Security Guarding",
  "Commercial Cleaning",
  "Facilities Management",
  "Construction Labour",
  "Temporary Staffing Agency",
  "Other",
];
const employeeRanges = ["1–20", "21–50", "51–100", "101–250", "251–500", "500+"];
const currentSystems = ["Spreadsheets", "WhatsApp", "Paper timesheets", "Existing workforce software", "Combination of systems", "Other"];

function Label({ htmlFor, children, required }: { htmlFor: string; children: React.ReactNode; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="block text-xs font-semibold text-navy-deep mb-1.5">
      {children}
      {required && <span className="text-red-500 ml-0.5">*</span>}
    </label>
  );
}

const inputCls =
  "w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-navy-deep placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-cyan focus:border-transparent min-h-[44px]";

export interface DemoFormProps {
  /** Preselected industry — when provided, the industry field is hidden and locked to this value. */
  industry?: string;
}

export function DemoForm({ industry: presetIndustry }: DemoFormProps = {}) {
  const navigate = useNavigate();
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  // Capture UTM params from URL into sessionStorage on mount so they survive
  // navigation between the master page and niche pages.
  useEffect(() => {
    captureUtmFromUrl();
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: presetIndustry ? { industry: presetIndustry } : undefined,
  });

  async function onSubmit(values: FormValues) {
    setStatus("submitting");
    setErrorMsg("");
    try {
      const ctx = getLeadContext();
      // INTEGRATION PLACEHOLDER — later route to GoHighLevel / CRM webhook / email.
      // Do NOT insert fake CRM credentials here.
      const payload = {
        ...values,
        industry: presetIndustry ?? values.industry,
        pageUrl: ctx.pageUrl,
        referrer: ctx.referrer,
        leadSource: ctx.leadSource,
        utm_source: ctx.utm_source ?? "",
        utm_medium: ctx.utm_medium ?? "",
        utm_campaign: ctx.utm_campaign ?? "",
        utm_content: ctx.utm_content ?? "",
        utm_term: ctx.utm_term ?? "",
        submittedAt: new Date().toISOString(),
      };
      const res = await fetch("/api/public/demo-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      navigate({ to: "/makemyops-demo-thank-you" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again or call 07990 383874.");
    }
  }


  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl bg-white p-6 md:p-8 shadow-2xl shadow-navy-deep/30 border border-white/10"
    >
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="fullName" required>Full name</Label>
          <input id="fullName" className={inputCls} autoComplete="name" {...register("fullName")} />
          {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>}
        </div>
        <div>
          <Label htmlFor="company" required>Company name</Label>
          <input id="company" className={inputCls} autoComplete="organization" {...register("company")} />
          {errors.company && <p className="mt-1 text-xs text-red-600">{errors.company.message}</p>}
        </div>
        <div>
          <Label htmlFor="email" required>Work email</Label>
          <input id="email" type="email" className={inputCls} autoComplete="email" {...register("email")} />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>
        <div>
          <Label htmlFor="phone" required>Phone number</Label>
          <input id="phone" type="tel" className={inputCls} autoComplete="tel" {...register("phone")} />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
        </div>
        {presetIndustry ? (
          <input type="hidden" value={presetIndustry} {...register("industry")} />
        ) : (
          <div>
            <Label htmlFor="industry" required>Industry</Label>
            <select id="industry" className={inputCls} defaultValue="" {...register("industry")}>
              <option value="" disabled>Select industry…</option>
              {industries.map((i) => <option key={i} value={i}>{i}</option>)}
            </select>
            {errors.industry && <p className="mt-1 text-xs text-red-600">{errors.industry.message}</p>}
          </div>
        )}
        <div>
          <Label htmlFor="employees" required>Number of employees</Label>
          <select id="employees" className={inputCls} defaultValue="" {...register("employees")}>
            <option value="" disabled>Select range…</option>
            {employeeRanges.map((i) => <option key={i} value={i}>{i}</option>)}
          </select>
          {errors.employees && <p className="mt-1 text-xs text-red-600">{errors.employees.message}</p>}
        </div>
        <div>
          <Label htmlFor="sites">Number of active sites</Label>
          <input id="sites" className={inputCls} placeholder="e.g. 12" {...register("sites")} />
        </div>
        <div>
          <Label htmlFor="currentSystem" required>Current workforce management</Label>
          <select id="currentSystem" className={inputCls} defaultValue="" {...register("currentSystem")}>
            <option value="" disabled>Select…</option>
            {currentSystems.map((i) => <option key={i} value={i}>{i}</option>)}
          </select>
          {errors.currentSystem && <p className="mt-1 text-xs text-red-600">{errors.currentSystem.message}</p>}
        </div>
        <div>
          <Label htmlFor="preferredDate">Preferred demo date</Label>
          <input id="preferredDate" type="date" className={inputCls} {...register("preferredDate")} />
        </div>
        <div>
          <Label htmlFor="preferredTime">Preferred demo time</Label>
          <input id="preferredTime" type="time" className={inputCls} {...register("preferredTime")} />
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="notes">Additional information</Label>
          <textarea id="notes" rows={3} className={inputCls} placeholder="Anything specific you'd like to see in the demo?" {...register("notes")} />
        </div>
      </div>

      <div className="mt-5 flex items-start gap-2.5">
        <input id="consent" type="checkbox" className="mt-1 h-4 w-4 rounded border-border text-blue focus:ring-cyan" {...register("consent")} />
        <label htmlFor="consent" className="text-xs text-muted-foreground leading-relaxed">
          By submitting this form, you agree that Zaam AI Tech may contact you regarding MakeMyOps and your demo request.{" "}
          <a href="#privacy" className="text-blue underline underline-offset-2">Privacy Policy</a>.
        </label>
      </div>
      {errors.consent && <p className="mt-1 text-xs text-red-600">{errors.consent.message}</p>}

      {status === "error" && (
        <div role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {errorMsg}
        </div>
      )}

      <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <Button type="submit" variant="gold" disabled={status === "submitting"} className="w-full sm:w-auto">
          {status === "submitting" ? "Sending…" : "Request My Free Demo"}
        </Button>
        <a href="tel:07990383874" className="text-sm font-semibold text-navy-deep hover:text-blue">
          Or call 07990 383874
        </a>
      </div>
    </form>
  );
}
