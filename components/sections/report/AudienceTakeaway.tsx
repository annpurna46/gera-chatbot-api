"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { CarouselNav } from "@/components/ui/CarouselNav";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { RealtyReportPage } from "@/types/realty-report";

/** Figma: What This Means For You (1910:3957) with the audience switcher card (1701:3221). */
export function AudienceTakeaway({ audiences }: { audiences: RealtyReportPage["audiences"] }) {
  const [index, setIndex] = useState(0);
  const items = audiences.items;
  const current = items[index];
  if (!current) return null;

  return (
    <section id="takeaway" data-anchor className="bg-ink py-16 lg:py-20">
      <Container className="flex flex-col items-center gap-14">
        <SectionHeading title="What This Means For You" align="center" tone="light">
          <p className="max-w-[1128px] text-[18px] leading-[30px] text-white md:text-[20px]">{audiences.intro}</p>
        </SectionHeading>

        <div className="flex w-full flex-col gap-8 rounded-[8px] bg-ink-soft px-6 py-8 md:px-12">
          <div id="audience-panel" role="tabpanel" aria-label={current.label} className="flex flex-col items-center justify-between gap-8 lg:flex-row">
            <h3 className="type-display w-full text-white lg:w-[300px] lg:text-[96px] lg:leading-[104px]">{current.heading}</h3>
            <div className="relative size-[280px] shrink-0 overflow-hidden rounded-[8px] bg-white">
              <Image src={current.image} alt={current.imageAlt} fill sizes="280px" className="object-cover object-[30%_50%]" />
            </div>
            <p className="type-body-r w-full text-white lg:w-[300px]">{current.body}</p>
          </div>

          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <span className="hidden w-[120px] md:block" aria-hidden />
            <div role="tablist" aria-label="Audience" className="flex flex-wrap justify-center gap-6 md:gap-16">
              {items.map((a, i) => (
                <button
                  key={a.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-controls="audience-panel"
                  onClick={() => setIndex(i)}
                  className={`text-[14px] leading-6 font-semibold whitespace-nowrap transition-colors ${i === index ? "text-white" : "text-slate hover:text-white/80"}`}
                >
                  {a.label}
                </button>
              ))}
            </div>
            <CarouselNav
              tone="light"
              onPrev={() => setIndex((i) => Math.max(0, i - 1))}
              onNext={() => setIndex((i) => Math.min(items.length - 1, i + 1))}
              canPrev={index > 0}
              canNext={index < items.length - 1}
              label={`${index + 1} - ${items.length}`}
            />
          </div>
        </div>

        <ButtonLink href="#get-report" tone="light" className="w-[227px]">
          Download Report
        </ButtonLink>
      </Container>
    </section>
  );
}
