import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { INDUSTRIES, INDUSTRY_SLUGS, SITE_URL } from "../data";

export default defineTool({
  name: "get_industry_details",
  title: "Get MakeMyOps industry details",
  description:
    "Return the full landing-page content for one MakeMyOps industry: hero copy, problems, benefits, features, how-it-works steps, outcomes, and FAQs.",
  inputSchema: {
    slug: z
      .enum(INDUSTRY_SLUGS as [string, ...string[]])
      .describe("Industry slug. Use list_industries to discover valid values."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ slug }) => {
    const industry = INDUSTRIES[slug as keyof typeof INDUSTRIES];
    if (!industry) {
      return {
        content: [{ type: "text", text: `Unknown industry slug: ${slug}` }],
        isError: true,
      };
    }
    const c = industry.content;
    const details = {
      slug: industry.slug,
      name: industry.name,
      url: `${SITE_URL}${industry.path}`,
      hero: { title: c.heroTitle, subtitle: c.heroSubtitle },
      problem: {
        title: c.problem.title,
        subtitle: c.problem.subtitle,
        items: c.problem.items.map(({ t, d }) => ({ title: t, description: d })),
      },
      benefits: {
        title: c.benefits.title,
        items: c.benefits.items.map(({ t, d }) => ({ title: t, description: d })),
      },
      features: { title: c.features.title, items: c.features.items },
      howItWorks: {
        title: c.howItWorks.title,
        steps: c.howItWorks.steps.map(({ n, t, d }) => ({
          step: n,
          title: t,
          description: d,
        })),
      },
      outcomes: {
        title: c.outcomes.title,
        items: c.outcomes.items.map(({ t, d }) => ({ title: t, description: d })),
      },
      faqs: c.faqs.map(({ q, a }) => ({ question: q, answer: a })),
    };
    return {
      content: [{ type: "text", text: JSON.stringify(details, null, 2) }],
      structuredContent: details,
    };
  },
});
