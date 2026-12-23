import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import type { RealtyReportPage } from "@/types/realty-report";

/** Figma: Banner Image (1910:4171). */
export function ReportHero({ hero }: { hero: RealtyReportPage["hero"] }) {
  return (
    <section className="relative isolate flex min-h-[520px] items-center overflow-hidden bg-surface py-20 lg:h-[700px] lg:py-0">
      <Image src="/images/report/hero-bg.png" alt="" fill priority sizes="100vw" className="-z-10 object-cover object-top" />
      <Container>
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-8">
            <h1 className="type-display text-text">
              {hero.title[0]}
              <br />
              {hero.title[1]}
            </h1>
            <p className="max-w-[848px] text-[18px] leading-[26px] text-text-body md:text-[24px] md:leading-8">{hero.intro}</p>
          </div>
          <div className="flex flex-wrap items-center gap-8">
            <ButtonLink href="#get-report" className="w-[203px]">
              Get Full Access
            </ButtonLink>
            <TextLink href="#market-pulse">Explore the Data</TextLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
