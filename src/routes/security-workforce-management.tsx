import { createFileRoute } from "@tanstack/react-router";
import { NichePage } from "@/components/makemyops/NichePage";
import { security } from "@/components/makemyops/niche-content";

// SEO metadata — editable placeholders. Replace `og:image` with a real
// absolute URL when a share image is ready. `application/ld+json` block
// below is a placeholder Product schema; adjust once final copy lands.
const path = "/security-workforce-management";
const title = "Security Workforce Management Software | MakeMyOps";
const description =
  "Manage guards, client sites, shifts, patrols, GPS attendance, incidents and timesheets with MakeMyOps security workforce management software.";
// Fallback social image — replace with a dedicated 1200x630 per-niche image when ready.
const ogImage = "https://makemyops.zaamaitech.com/makemyops-icon-1024.png";
const ogImageAlt = "MakeMyOps workforce management platform for managing people, shifts and sites.";

export const Route = createFileRoute("/security-workforce-management")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: path },
      { property: "og:image", content: ogImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImage },
    ],
    links: [{ rel: "canonical", href: path }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "MakeMyOps — Security Workforce Management",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web, iOS, Android",
          description,
          url: path,
        }),
      },
    ],
  }),
  component: () => <NichePage content={security} />,
});
