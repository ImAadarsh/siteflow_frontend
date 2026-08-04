import { createFileRoute } from "@tanstack/react-router";

/**
 * Demo request endpoint — PUBLIC (bypasses auth on published sites).
 *
 * INTEGRATION PLACEHOLDER:
 * Wire this handler to your CRM/webhook of choice. Examples:
 *   - GoHighLevel inbound webhook
 *   - WordPress form endpoint
 *   - Email notification (transactional email API)
 *   - Calendar booking system
 *
 * Currently: validates a JSON body arrived and returns { ok: true }.
 * The submitted values are NOT persisted anywhere yet.
 */
export const Route = createFileRoute("/api/public/demo-request")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = await request.json().catch(() => null);
          if (!body || typeof body !== "object") {
            return new Response(JSON.stringify({ ok: false, error: "Invalid payload" }), {
              status: 400,
              headers: { "Content-Type": "application/json" },
            });
          }

          // Honeypot: silently accept but ignore obvious bots.
          if (typeof (body as Record<string, unknown>).website === "string" && (body as Record<string, string>).website.length > 0) {
            return Response.json({ ok: true });
          }

          // TODO: forward `body` to CRM / webhook / email.
          console.log("[MakeMyOps] Demo request received");

          return Response.json({ ok: true });
        } catch (err) {
          console.error("[MakeMyOps] demo-request error", err);
          return new Response(JSON.stringify({ ok: false, error: "Server error" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }
      },
    },
  },
});
