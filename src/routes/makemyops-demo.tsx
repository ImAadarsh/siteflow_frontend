import { createFileRoute } from "@tanstack/react-router";
import { MakeMyOpsDemoFormEmbed, MAKEMYOPS_CALENDAR_URL } from "@/components/makemyops/MakeMyOpsDemoFormEmbed";
import { Header, Footer } from "@/components/makemyops/Chrome";
import { Button } from "@/components/makemyops/ui";

export const Route = createFileRoute("/makemyops-demo")({
  head: () => ({
    meta: [
      { title: "Book a Free MakeMyOps Demo | MakeMyOps" },
      {
        name: "description",
        content:
          "Book a free MakeMyOps demonstration. Manage guards, cleaners, facilities teams, construction labour and temporary workers from one platform.",
      },
      { property: "og:title", content: "Book a Free MakeMyOps Demo" },
      {
        property: "og:description",
        content: "Book a free MakeMyOps demonstration with the Zaam AI Tech team.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/makemyops-demo" },
    ],
    links: [{ rel: "canonical", href: "/makemyops-demo" }],
  }),
  component: DemoPage,
});

function DemoPage() {
  return (
    <div className="min-h-screen bg-navy-deep text-white flex flex-col">
      <Header />
      <main className="flex-1">
        <section id="demo-form" className="bg-navy-deep text-white scroll-mt-24">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 py-16 md:py-24 grid gap-12 lg:grid-cols-2">
            <div>
              <p className="text-cyan text-sm font-semibold tracking-widest uppercase">
                Book a Free Demo
              </p>
              <h1 className="mt-3 font-display text-4xl md:text-5xl font-extrabold leading-tight">
                See MakeMyOps in action for your workforce
              </h1>
              <p className="mt-5 text-white/75 text-lg">
                Tell us a little about your operation and our team will schedule
                a tailored walkthrough of the platform.
              </p>
              <div className="mt-6">
                <Button href={MAKEMYOPS_CALENDAR_URL} variant="gold">Schedule a Meeting</Button>
              </div>
            </div>
            <div>
              <MakeMyOpsDemoFormEmbed />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
