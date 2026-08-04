import { createFileRoute } from "@tanstack/react-router";
import { NichePage } from "@/components/makemyops/NichePage";
import { construction } from "@/components/makemyops/niche-content";

const path = "/construction-workforce-management";
const title = "Construction Workforce Management Software | MakeMyOps";
const description =
  "Track construction labour, site attendance, worker hours, documents, incidents and timesheets across every project with MakeMyOps.";
const ogImage = "https://makemyops.zaamaitech.com/makemyops-icon-1024.png";
const ogImageAlt = "MakeMyOps workforce management platform for managing people, shifts and sites.";

export const Route = createFileRoute("/construction-workforce-management")({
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
          name: "MakeMyOps — Construction Workforce Management",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web, iOS, Android",
          description,
          url: path,
        }),
      },
    ],
  }),
  component: () => <NichePage content={construction} />,
});
