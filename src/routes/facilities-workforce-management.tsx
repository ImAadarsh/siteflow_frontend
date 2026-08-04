import { createFileRoute } from "@tanstack/react-router";
import { NichePage } from "@/components/makemyops/NichePage";
import { facilities } from "@/components/makemyops/niche-content";

const path = "/facilities-workforce-management";
const title = "Facilities Workforce Management Software | MakeMyOps";
const description =
  "Manage facilities teams, client contracts, multiple service lines, shifts, attendance, incidents and reports with MakeMyOps.";
const ogImage = "https://makemyops.zaamaitech.com/makemyops-icon-1024.png";
const ogImageAlt = "MakeMyOps workforce management platform for managing people, shifts and sites.";

export const Route = createFileRoute("/facilities-workforce-management")({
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
          name: "MakeMyOps — Facilities Workforce Management",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web, iOS, Android",
          description,
          url: path,
        }),
      },
    ],
  }),
  component: () => <NichePage content={facilities} />,
});
