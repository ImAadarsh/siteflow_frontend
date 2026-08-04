import { createFileRoute, Link } from "@tanstack/react-router";
import { BrandLockup, Button, MakeMyOpsIcon } from "@/components/makemyops/ui";

export const Route = createFileRoute("/makemyops-demo-thank-you")({
  head: () => ({
    meta: [
      { title: "Thank You — Your MakeMyOps Demo Request Has Been Received" },
      { name: "description", content: "Thanks — the MakeMyOps team will be in touch to confirm your demonstration." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "MakeMyOps Demo Request Received" },
      { property: "og:url", content: "/makemyops-demo-thank-you" },
    ],
    links: [{ rel: "canonical", href: "/makemyops-demo-thank-you" }],
  }),
  component: ThankYou,
});

function ThankYou() {
  return (
    <div className="min-h-screen bg-navy-deep text-white flex flex-col">
      <header className="mx-auto max-w-[1280px] w-full px-5 md:px-8 py-6">
        <BrandLockup />
      </header>
      <main className="flex-1 flex items-center">
        <div className="mx-auto max-w-2xl w-full px-5 md:px-8 py-16 text-center">
          <div className="mx-auto h-20 w-20 rounded-2xl bg-gradient-to-br from-cyan to-blue flex items-center justify-center shadow-2xl shadow-cyan/20">
            <MakeMyOpsIcon className="h-12 w-12" />
          </div>
          <h1 className="mt-8 font-display text-4xl md:text-5xl font-extrabold leading-tight">
            Thank You — Your MakeMyOps Demo Request Has Been Received
          </h1>
          <p className="mt-5 text-white/75 text-lg">
            Our team will contact you shortly to confirm your demonstration.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-cyan px-6 py-3 text-sm font-semibold text-navy-deep hover:bg-sky"
            >
              Return to MakeMyOps
            </Link>
            <Button href="tel:07990383874" variant="secondary">Call 07990 383874</Button>
          </div>
        </div>
      </main>
      <footer className="mx-auto max-w-[1280px] w-full px-5 md:px-8 py-8 text-xs text-white/40 text-center space-y-1">
        <div>Zaam AI Tech Global Solutions · Company No. 16720051 · Registered in England and Wales</div>
        <div>
          <a href="mailto:info@zaamaitech.com" className="hover:text-white/70">info@zaamaitech.com</a>
          <span className="mx-2">·</span>
          <a href="tel:07990383874" className="hover:text-white/70">07990 383874</a>
        </div>

      </footer>
    </div>
  );
}
