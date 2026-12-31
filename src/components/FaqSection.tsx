"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { Reveal, useSafeReducedMotion } from "@/components/MotionPrimitives";
import { buildWhatsAppUrl, CLINIC, CLINIC_FAQS } from "@/data/clinic-data";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function FaqSection() {
  const reduceMotion = useSafeReducedMotion();
  const [openId, setOpenId] = useState<string | null>(
    CLINIC_FAQS[0]?.id ?? null,
  );

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const whatsappHelpUrl = buildWhatsAppUrl(
    `Hello ${CLINIC.name}, I have a quick question before visiting ${CLINIC.doctorName}.`,
  );

  return (
    <section
      id="faq"
      className="border-t border-slate-200 bg-[#F8FAFC] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Editorial Intro */}
          <Reveal className="lg:sticky lg:top-28 lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0171E3]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#00218F] sm:text-4xl">
              Clear answers before your visit.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#475569]">
              Everything patients and school coordinators commonly ask about
              clinic timings, painless procedures, Pay at Clinic bookings, and
              free community camps.
            </p>

            <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-sm font-semibold text-[#00218F]">
                Still have a specific question?
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                Reach our Parsigutta front desk Monday–Saturday, 9:00 AM – 9:30
                PM.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={CLINIC.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#00218F] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#00186B]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  Call Clinic
                </a>
                <a
                  href={whatsappHelpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#00218F] transition-colors hover:border-[#00218F]"
                >
                  <MessageCircle
                    className="h-3.5 w-3.5 text-[#0171E3]"
                    aria-hidden="true"
                  />
                  WhatsApp
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Hairline Accordion */}
          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {CLINIC_FAQS.map((faq) => {
                const isOpen = openId === faq.id;
                const panelId = `faq-panel-${faq.id}`;
                const triggerId = `faq-trigger-${faq.id}`;

                return (
                  <div key={faq.id} className="py-1">
                    <h3>
                      <button
                        id={triggerId}
                        type="button"
                        onClick={() => toggle(faq.id)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[#0171E3]"
                      >
                        <span className="font-display text-base font-bold leading-snug text-[#00218F] sm:text-lg">
                          {faq.question}
                        </span>
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isOpen
                              ? "border-[#0171E3] bg-[#0171E3] text-white"
                              : "border-slate-300 bg-white text-[#00218F]"
                          }`}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          initial={
                            reduceMotion
                              ? { opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={
                            reduceMotion
                              ? { opacity: 1 }
                              : { height: "auto", opacity: 1 }
                          }
                          exit={
                            reduceMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{
                            duration: reduceMotion ? 0 : 0.24,
                            ease: EASE_OUT,
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pr-12 text-[15px] leading-relaxed text-[#475569]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
