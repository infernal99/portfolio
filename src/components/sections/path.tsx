"use client";

import { motion } from "motion/react";
import { useLang } from "@/components/lang-provider";
import { AXIS, MILESTONES, type Milestone } from "@/lib/content";

const SPAN = AXIS.end - AXIS.start;
const YEARS = Array.from({ length: SPAN }, (_, i) => AXIS.start + i);
const percent = (year: number) => ((year - AXIS.start) / SPAN) * 100;

const BAR: Record<Milestone["kind"], string> = {
  education: "bg-pink",
  work: "bg-black",
  studio: "bg-blue",
};

/**
 * Trayectoria sobre un eje de años. Las barras se solapan porque así fue:
 * estudios, prácticas y estudio propio a la vez.
 */
export function Path() {
  const { t } = useLang();

  return (
    <section id="path" className="relative bg-white px-4 py-24 sm:px-8 lg:px-10 lg:py-36">
      <h2 className="poster-text max-w-[21ch] text-[clamp(2.6rem,6.6vw,6.6rem)]">
        {t.path.lines.join(" ")}
      </h2>

      <div className="mt-20 lg:mt-32">
        <div
          aria-hidden="true"
          className="sticky top-(--header) z-10 grid grid-cols-5 bg-white py-3 text-lg font-bold lg:pl-[42%] lg:text-2xl"
        >
          {YEARS.map((year) => (
            <span key={year}>{year}</span>
          ))}
        </div>

        <ol>
          {MILESTONES.map((milestone) => {
            const copy = t.path.items[milestone.id];
            const left = percent(milestone.from);

            return (
              <li
                key={milestone.id}
                className="border-t-2 border-black py-6 lg:grid lg:grid-cols-[42%_1fr] lg:items-center lg:py-7"
              >
                <div className="lg:pr-12">
                  <h3 className="text-2xl font-bold leading-tight tracking-[-0.02em]">
                    {copy.title}
                  </h3>
                  <p className="mt-1.5">
                    {copy.place}. {copy.period}.
                  </p>
                  <p className="mt-2 max-w-[48ch] leading-relaxed">{copy.detail}</p>
                </div>
                <div className="relative mt-5 h-6 overflow-hidden lg:mt-0 lg:h-16" aria-hidden="true">
                  <motion.div
                    className={`absolute inset-y-0 origin-left ${BAR[milestone.kind]}`}
                    style={{
                      left: `${left}%`,
                      width: `${percent(milestone.to ?? AXIS.end) - left}%`,
                    }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                    transition={{ duration: 0.9, ease: [0.2, 0.9, 0.25, 1] }}
                  />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
