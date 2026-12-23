import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import type { RealtyReportPage } from "@/types/realty-report";

/** Figma: Latest PRRR (1910:4019). The banner itself links to the download form. */
export function LatestReport({ latest }: { latest: RealtyReportPage["latest"] }) {
  return (
    <section id="latest-prrr" data-anchor className="py-12 lg:py-0 lg:pt-4 lg:pb-20">
      <Container className="flex flex-col items-center gap-14">
        <div className="flex flex-col items-center gap-6 text-center md:gap-8">
          <h2 className="type-h2 text-text">{latest.title}</h2>
          <p className="type-eyebrow whitespace-pre-wrap">{latest.edition}</p>
        </div>
        <Link href={latest.href} className="group relative block aspect-[1440/700] w-full overflow-hidden">
          <Image src={latest.banner.src} alt={latest.banner.alt} fill sizes="(min-width: 1356px) 1228px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
        </Link>
      </Container>
    </section>
  );
}
