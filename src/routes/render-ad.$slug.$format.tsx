import { createFileRoute, notFound } from "@tanstack/react-router";
import { FORMATS } from "@/components/ads/config";
import { SECURITY_CONCEPTS, SecurityAd } from "@/components/ads/security-concepts";
import { CLEANING_CONCEPTS, CleaningAd } from "@/components/ads/cleaning-concepts";
import { SECURITY_CARDS, SecurityCarouselCard } from "@/components/ads/security-carousel";
import { CLEANING_CARDS, CleaningCarouselCard } from "@/components/ads/cleaning-carousel";
import { CONSTRUCTION_CARDS, ConstructionCarouselCard } from "@/components/ads/construction-carousel";
import { FACILITIES_CARDS, FacilitiesCarouselCard } from "@/components/ads/facilities-carousel";
import { STAFFING_CARDS, StaffingCarouselCard } from "@/components/ads/staffing-carousel";

export const Route = createFileRoute("/render-ad/$slug/$format")({
  head: () => ({
    meta: [
      { title: "MakeMyOps Ad Render" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: RenderPage,
});

function RenderPage() {
  const { slug, format } = Route.useParams();
  const fmt = FORMATS.find((f) => f.key === (format as (typeof FORMATS)[number]["key"]));
  if (!fmt) throw notFound();

  let node: React.ReactNode = null;
  if (slug.startsWith("construction-carousel-")) {
    const s = slug.replace(/^construction-carousel-/, "");
    const c = CONSTRUCTION_CARDS.find((x) => x.slug === s);
    if (!c) throw notFound();
    node = <ConstructionCarouselCard card={c} w={fmt.w} h={fmt.h} />;
  } else if (slug.startsWith("facilities-carousel-")) {
    const s = slug.replace(/^facilities-carousel-/, "");
    const c = FACILITIES_CARDS.find((x) => x.slug === s);
    if (!c) throw notFound();
    node = <FacilitiesCarouselCard card={c} w={fmt.w} h={fmt.h} />;
  } else if (slug.startsWith("staffing-carousel-")) {
    const s = slug.replace(/^staffing-carousel-/, "");
    const c = STAFFING_CARDS.find((x) => x.slug === s);
    if (!c) throw notFound();
    node = <StaffingCarouselCard card={c} w={fmt.w} h={fmt.h} />;
  } else if (slug.startsWith("security-carousel-")) {
    const s = slug.replace(/^security-carousel-/, "");
    const c = SECURITY_CARDS.find((x) => x.slug === s);
    if (!c) throw notFound();
    node = <SecurityCarouselCard card={c} w={fmt.w} h={fmt.h} />;
  } else if (slug.startsWith("cleaning-carousel-")) {
    const s = slug.replace(/^cleaning-carousel-/, "");
    const c = CLEANING_CARDS.find((x) => x.slug === s);
    if (!c) throw notFound();
    node = <CleaningCarouselCard card={c} w={fmt.w} h={fmt.h} />;
  } else if (slug.startsWith("cleaning-")) {
    const s = slug.replace(/^cleaning-/, "");
    const c = CLEANING_CONCEPTS.find((x) => x.slug === s);
    if (!c) throw notFound();
    node = <CleaningAd concept={c} format={fmt.key} w={fmt.w} h={fmt.h} />;
  } else {
    const s = slug.replace(/^security-/, "");
    const c = SECURITY_CONCEPTS.find((x) => x.slug === s);
    if (!c) throw notFound();
    node = <SecurityAd concept={c} format={fmt.key} w={fmt.w} h={fmt.h} />;
  }

  return (
    <div
      id="ad-canvas"
      style={{
        width: fmt.w,
        height: fmt.h,
        position: "fixed",
        left: 0,
        top: 0,
        overflow: "hidden",
        background: "#05122E",
      }}
    >
      {node}
    </div>
  );
}
