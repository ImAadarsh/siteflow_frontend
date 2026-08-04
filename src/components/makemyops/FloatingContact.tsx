import { useRouterState } from "@tanstack/react-router";
import { Phone } from "lucide-react";

const WHATSAPP_NUMBER = "447757162276";
const CALL_NUMBER = "+447990383874";

const DEFAULT_MSG =
  "Hi MakeMyOps, I would like to learn more about your workforce management platform.";

const PATH_MESSAGES: Record<string, string> = {
  "/security-workforce-management":
    "Hi MakeMyOps, I would like to learn more about MakeMyOps for my security guarding company.",
  "/cleaning-workforce-management":
    "Hi MakeMyOps, I would like to learn more about MakeMyOps for my commercial cleaning company.",
  "/facilities-workforce-management":
    "Hi MakeMyOps, I would like to learn more about MakeMyOps for facilities management.",
  "/construction-workforce-management":
    "Hi MakeMyOps, I would like to learn more about MakeMyOps for construction labour management.",
  "/staffing-agency-workforce-management":
    "Hi MakeMyOps, I would like to learn more about MakeMyOps for my temporary staffing agency.",
};

export function buildWhatsAppUrl(pathname: string): string {
  const msg = PATH_MESSAGES[pathname] ?? DEFAULT_MSG;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

export const CALL_HREF = `tel:${CALL_NUMBER}`;

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.708.888.888 0 2.335-.53 2.678-1.418.114-.287.187-.615.187-.93 0-.66-1.98-1.663-2.593-1.663zm-2.775 5.85c-4.72 0-8.567-3.848-8.567-8.568 0-4.72 3.847-8.567 8.567-8.567 4.72 0 8.568 3.847 8.568 8.567 0 4.72-3.848 8.568-8.568 8.568zm0-18.774c-5.63 0-10.204 4.575-10.204 10.204 0 1.977.573 3.895 1.634 5.55l-2.096 6.185 6.396-2.05a10.184 10.184 0 0 0 5.273 1.462c5.63 0 10.204-4.573 10.204-10.203 0-5.63-4.573-10.205-10.204-10.205z" />
    </svg>
  );
}

export function FloatingContact() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const waUrl = buildWhatsAppUrl(pathname);

  return (
    <div
      className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-3 md:gap-4"
      role="complementary"
      aria-label="Contact MakeMyOps"
    >
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with MakeMyOps on WhatsApp"
        title="Chat on WhatsApp"
        data-contact-type="whatsapp"
        data-contact-number="+447757162276"
        className="group inline-flex items-center justify-center h-14 w-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 hover:scale-105 hover:bg-[#1ebe5b] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
      <a
        href={CALL_HREF}
        aria-label="Call MakeMyOps on +44 7990 383874"
        title="Call MakeMyOps"
        data-contact-type="phone"
        data-contact-number="+447990383874"
        className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-navy-deep text-white border border-white/10 shadow-lg shadow-black/25 hover:scale-105 hover:bg-navy transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-cyan"
      >
        <Phone className="h-6 w-6" aria-hidden="true" />
      </a>
    </div>
  );
}
