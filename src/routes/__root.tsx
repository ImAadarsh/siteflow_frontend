import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { FloatingContact } from "../components/makemyops/FloatingContact";


function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-deep px-4 text-white">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-white/70">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-cyan px-5 py-2.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-sky"
          >
            Back to MakeMyOps
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-deep px-4 text-white">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">This page didn't load</h1>
        <p className="mt-2 text-sm text-white/70">
          Something went wrong. Try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-cyan px-4 py-2 text-sm font-semibold text-navy-deep hover:bg-sky"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-white/20 px-4 py-2 text-sm font-medium text-white hover:bg-white/5"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "Zaam AI Tech Global Solutions" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "MakeMyOps" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#05122E" },
      { name: "google-site-verification", content: "-CMRm5NGik9Ityt8y8GAUNjfLUsZ8p30oTQag6CCuCw" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/makemyops-favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/makemyops-favicon.svg", sizes: "32x32", type: "image/svg+xml" },
      { rel: "icon", href: "/makemyops-favicon.svg", sizes: "16x16", type: "image/svg+xml" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/makemyops-icon-180.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              name: "Zaam AI Tech Global Solutions",
              url: "https://makemyops.zaamaitech.com/",
              email: "info@zaamaitech.com",
              telephone: "+44 7990 383874",
            },
            {
              "@type": "WebSite",
              name: "MakeMyOps",
              url: "https://makemyops.zaamaitech.com/",
              publisher: { "@type": "Organization", name: "Zaam AI Tech Global Solutions" },
            },
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        {/* TRACKING PLACEHOLDERS — replace when live IDs are provided.
            <!-- Google Tag Manager --> <!-- /Google Tag Manager -->
            <!-- GA4 --> <!-- /GA4 -->
            <!-- Meta Pixel --> <!-- /Meta Pixel -->
            <!-- LinkedIn Insight --> <!-- /LinkedIn Insight -->
            <!-- Microsoft Clarity --> <!-- /Microsoft Clarity --> */}
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      <FloatingContact />
    </QueryClientProvider>
  );
}
