"use client";

import { AnimatedCounter, Reveal } from "@/components/MotionPrimitives";
import { IMPACT_STATS } from "@/data/clinic-data";

export function ImpactCounters() {
  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="bg-[#00218F] py-16 text-white lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 xl:px-8">
        <Reveal>
          <header className="max-w-3xl">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
              <span aria-hidden="true" className="h-px w-8 bg-white/50" />
              Documented clinical &amp; community impact
            </p>
            <h2
              id="impact-heading"
              className="mt-4 text-balance font-display text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl"
            >
              Care measured in people reached, not procedures sold.
            </h2>
          </header>
        </Reveal>

        <ul className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {IMPACT_STATS.map((stat, index) => (
            <li key={stat.label} className="border-t border-white/15 pt-6">
              <Reveal delay={index * 0.08} y={16}>
                <p className="font-display text-5xl font-extrabold leading-none tracking-[-0.04em] text-white lg:text-6xl">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals ?? 0}
                  />
                </p>
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.12em] text-white">
                  {stat.label}
                </p>
                <p className="mt-2 max-w-[28ch] text-[15px] leading-relaxed text-white/80">
                  {stat.detail}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
