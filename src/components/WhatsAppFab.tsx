import { Phone } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

export function WhatsAppIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.34M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.38 9.38 0 0 1-1.44-5.01c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.44 9.43m8.03-17.46A11.27 11.27 0 0 0 12.05.7C5.79.7.7 5.79.7 12.04c0 2 .52 3.95 1.52 5.67L.6 23.6l6.03-1.58a11.33 11.33 0 0 0 5.42 1.38h.01c6.25 0 11.34-5.09 11.35-11.34a11.27 11.27 0 0 0-3.33-8.02" />
    </svg>
  );
}

/** Floating contact buttons (bottom-right): Call on top, WhatsApp below. */
export default function WhatsAppFab() {
  const fab =
    "group relative grid size-14 place-items-center rounded-full text-white shadow-xl shadow-black/20 transition-transform hover:scale-105";
  const tip =
    "pointer-events-none absolute right-full mr-3 hidden rounded-lg bg-navy-900 px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100 sm:block";
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-center gap-3 sm:right-6 sm:bottom-6">
      <a href={`tel:${site.contacts[0].tel}`} aria-label={`Call ${site.contacts[0].phone}`} className={`${fab} bg-brand-500`}>
        <span className="absolute inset-0 animate-ping rounded-full bg-brand-500/40 [animation-duration:2.5s]" />
        <Phone className="relative size-6" />
        <span className={tip}>Call {site.contacts[0].phone}</span>
      </a>
      <a href={whatsappLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" className={`${fab} bg-[#25D366]`}>
        <WhatsAppIcon className="size-7" />
        <span className={tip}>Chat on WhatsApp</span>
      </a>
    </div>
  );
}
