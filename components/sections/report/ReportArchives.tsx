"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { CarouselNav } from "@/components/ui/CarouselNav";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useCarousel } from "@/lib/hooks/useCarousel";
import type { ReportCard } from "@/types/realty-report";

/** Figma: Fold 6 "Explore Our Reports" (1910:3829). Cards bleed off the right edge. */
export function ReportArchives({ reports }: { reports: ReportCard[] }) {
  const c = useCarousel<HTMLUListElement>();
  const last = Math.min(c.count, c.index + 3);

  return (
    <section id="archives" data-anchor className="overflow-hidden py-16 lg:py-20">
      <Container className="flex flex-col gap-14">
        <SectionHeading eyebrow="Archives" title="Explore Our Reports" size="lg" className="w-full">
          <div className="-mt-4 flex w-full justify-end md:-mt-[118px]">
            <ButtonLink href="/realty-reports/archive" className="w-[203px]">
              View All Reports
            </ButtonLink>
          </div>
        </SectionHeading>

        <ul ref={c.trackRef} className="no-scrollbar -mr-4 flex snap-x snap-mandatory gap-5 overflow-x-auto pr-4 sm:-mr-8 xl:-mr-16">
          {reports.map((r) => (
            <li key={r.href} className="flex w-[300px] shrink-0 snap-start flex-col gap-6 sm:w-[386px]">
              <Link href={r.href} className="group relative block aspect-[386/340] overflow-hidden rounded-[8px]">
                <Image src={r.image} alt={`${r.title} — ${r.edition}`} fill sizes="386px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </Link>
              <div className="flex flex-col gap-3 font-[family-name:var(--font-futura)] font-medium tracking-[0.02em]">
                <h3 className="max-w-[300px] text-[22px] leading-8 text-black md:text-[24px]">{r.title}</h3>
                <p className="type-body-l text-text-body">{r.edition}</p>
              </div>
              <TextLink href={r.href} className="w-fit">
                Read More
              </TextLink>
            </li>
          ))}
        </ul>

        <CarouselNav className="self-end" onPrev={c.prev} onNext={c.next} canPrev={c.canPrev} canNext={c.canNext} label={`${c.index} - ${last || reports.length}`} />
      </Container>
    </section>
  );
}
