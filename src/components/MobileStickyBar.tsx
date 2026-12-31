"use client";

import { MessageCircle, Navigation, Phone } from "lucide-react";
import { buildWhatsAppUrl, CLINIC } from "@/data/clinic-data";

export function MobileStickyBar() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${CLINIC.name}, I would like to book an appointment with ${CLINIC.doctorName} (Pay at Clinic).`,
  );

  return (
    <nav
      aria-label="Quick mobile clinic actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_-8px_rgba(0,33,143,0.18)] backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-3 divide-x divide-slate-200">
        <a
          href={CLINIC.phoneHref}
          className="flex min-h-[56px] flex-col items-center justify-center gap-1 px-2 py-2 text-xs font-semibold text-[#00218F] transition-colors active:bg-slate-100"
        >
          <Phone className="h-4 w-4 text-[#00218F]" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[56px] flex-col items-center justify-center gap-1 bg-[#0171E3] px-2 py-2 text-xs font-semibold text-white transition-colors active:bg-[#005BB8]"
        >
          <MessageCircle className="h-4 w-4 text-white" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <a
          href={CLINIC.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[56px] flex-col items-center justify-center gap-1 px-2 py-2 text-xs font-semibold text-[#00218F] transition-colors active:bg-slate-100"
        >
          <Navigation className="h-4 w-4 text-[#00218F]" aria-hidden="true" />
          <span>Directions</span>
        </a>
      </div>
    </nav>
  );
}
