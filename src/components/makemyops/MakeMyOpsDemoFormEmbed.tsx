import { useEffect } from "react";

/**
 * Approved GoHighLevel booking calendar URL for MakeMyOps. Use exactly as-is
 * on every "Book a Demo / Schedule a Meeting" CTA.
 */
export const MAKEMYOPS_CALENDAR_URL =
  "https://link.zaamaitech.com/widget/booking/GQwx3C7B0ETYHU3pTHMj?backgroundColor=%23ffffff&primaryColor=%230F1C29FF&buttonText=Schedule+Meeting&showCalendarTitle=true&showCalendarDescription=true&showCalendarDetails=true&default=false";

const FORM_EMBED_SCRIPT_SRC = "https://link.zaamaitech.com/js/form_embed.js";
const FORM_ID = "fDuvBSM5t14IGUQ21XlF";

/**
 * Inline GoHighLevel demo booking form for MakeMyOps. Loads the embed script
 * once per page and renders the approved iframe. Safe to render on multiple
 * routes; the script tag is de-duplicated by its `src`.
 */
export function MakeMyOpsDemoFormEmbed({ className = "" }: { className?: string }) {
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (document.querySelector(`script[src="${FORM_EMBED_SCRIPT_SRC}"]`)) return;
    const s = document.createElement("script");
    s.src = FORM_EMBED_SCRIPT_SRC;
    s.async = true;
    document.body.appendChild(s);
  }, []);

  return (
    <div
      className={
        "w-full overflow-hidden rounded-2xl bg-white shadow-2xl shadow-navy-deep/30 border border-white/10 " +
        className
      }
    >
      <iframe
        src={`https://link.zaamaitech.com/widget/form/${FORM_ID}`}
        style={{ width: "100%", minHeight: 740, border: "none", borderRadius: 8, display: "block" }}
        id={`inline-${FORM_ID}`}
        data-layout='{"id":"INLINE"}'
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name="Demo Booking Form-makemyops"
        data-height="740"
        data-layout-iframe-id={`inline-${FORM_ID}`}
        data-form-id={FORM_ID}
        title="Demo Booking Form-makemyops"
      />
    </div>
  );
}
