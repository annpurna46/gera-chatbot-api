"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { SplitHeading } from "@/components/ui/SplitHeading";
import type { ProjectDetail } from "@/lib/content/projects";

/**
 * Figma: Celebrity Associations (2739:11869). 700px photo card with side and bottom tints,
 * the academy list on the right and the mentor story bottom-left. Academies that have a
 * story are selectable; the rest are listed as plain text until their content arrives.
 */
export function AcademiesShowcase({ eyebrow, title, intro, items, active: initial }: ProjectDetail["academies"]) {
  const [active, setActive] = useState(initial);
  const a = items[active];

  return (
    <section aria-labelledby="academies-title" className="pt-16 lg:pt-32">
      <Container className="flex flex-col gap-12 lg:gap-[100px]">
        <SplitHeading id="academies-title" eyebrow={eyebrow} title={title} intro={intro} />

        <div className="relative isolate flex min-h-[640px] flex-col justify-end overflow-hidden rounded-[8px] bg-ink text-white lg:h-[700px]">
          {a.image ? (
            // Figma places the photo at 1368×1393, offset (-66, -631) inside the card.
            <div key={a.image} className="absolute -z-20 animate-[fadein_0.6s_ease]" style={{ left: "-5.37%", top: "-90.14%", width: "111.4%", height: "199%" }}>
              <Image src={a.image} alt="" fill sizes="(min-width: 1356px) 1368px, 112vw" className="object-cover" />
            </div>
          ) : null}
          <div aria-hidden className="absolute inset-y-0 right-0 left-[67.26%] -z-10 bg-gradient-to-r from-transparent to-black/70" />
          <div aria-hidden className="absolute inset-x-0 top-[55.14%] bottom-0 -z-10 bg-gradient-to-b from-transparent to-black/80" />
          <span aria-hidden className="absolute top-[61.14%] right-[2.77%] left-[2.61%] hidden h-px bg-white/60 lg:block" />

          <ul aria-label="Academies" className="flex flex-wrap gap-x-5 gap-y-2 p-6 lg:absolute lg:top-8 lg:right-8 lg:flex-col lg:items-end lg:gap-[14px] lg:p-0">
            {items.map((it, i) => (
              <li key={it.name}>
                {it.mentor ? (
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={i === active}
                    className={`t-h5 text-[20px] transition-colors lg:text-[24px] ${i === active ? "font-medium text-white" : "text-white/50 hover:text-white"}`}
                  >
                    {it.name}
                  </button>
                ) : (
                  <span className={`t-h5 text-[20px] lg:text-[24px] ${i === active ? "font-medium text-white" : "text-white/50"}`}>{it.name}</span>
                )}
              </li>
            ))}
          </ul>

          {a.mentor ? (
            <div key={a.name} className="flex animate-[fadein_0.6s_ease] flex-col gap-6 p-6 lg:p-8">
              <div className="flex flex-col gap-1">
                <p className="t-xxl">{a.mentorLead}</p>
                <p className="t-h3">{a.mentor}</p>
              </div>
              {a.body ? <p className="t-xl max-w-[794px]">{a.body}</p> : null}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
