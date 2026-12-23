"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { TextLink } from "@/components/ui/Button";
import { CarouselNav } from "@/components/ui/CarouselNav";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useCarousel } from "@/lib/hooks/useCarousel";
import type { InsightCard } from "@/types/realty-report";

/** Figma: Fold 8 "Explore Trending Insights" (1910:3734). */
export function TrendingInsights({ insights }: { insights: InsightCard[] }) {
  const c = useCarousel<HTMLUListElement>();
  const last = Math.min(c.count, c.index + 2);

  return (
    <section aria-labelledby="insights-title" className="overflow-hidden py-16 lg:py-20">
      <Container className="flex flex-col gap-14">
        <div id="insights-title">
          <SectionHeading eyebrow="Media" title="Explore Trending Insights" size="lg" />
        </div>
        <ul ref={c.trackRef} className="no-scrollbar -mr-4 flex snap-x snap-mandatory gap-6 overflow-x-auto pr-4 sm:-mr-8 xl:-mr-16">
          {insights.map((item) => (
            <li key={item.title} className="flex w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-[8px] bg-surface-card sm:w-[492px]">
              <Link href={item.href} className="group relative block aspect-[492/380] overflow-hidden rounded-t-[8px]">
                <Image src={item.image} alt="" fill sizes="492px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </Link>
              <div className="flex min-h-[159px] flex-col gap-4 p-6">
                <h3 className="max-w-[428px] text-[20px] leading-8 font-light tracking-[0.02em] text-[#010101] md:text-[24px]">{item.title}</h3>
                <TextLink href={item.href} className="mt-auto w-fit">
                  Read More
                </TextLink>
              </div>
            </li>
          ))}
        </ul>
        <CarouselNav className="self-end" onPrev={c.prev} onNext={c.next} canPrev={c.canPrev} canNext={c.canNext} label={`${c.index} - ${last || insights.length}`} />
      </Container>
    </section>
  );
}
