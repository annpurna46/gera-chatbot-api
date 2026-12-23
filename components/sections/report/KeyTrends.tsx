import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Trend } from "@/types/realty-report";

/** Figma: Key Trends (1910:3964). 280px tiles: 20% dot pattern behind an isometric illustration. */
export function KeyTrends({ trends }: { trends: Trend[] }) {
  return (
    <section id="key-trends" data-anchor className="bg-surface py-16 lg:py-20">
      <Container className="flex flex-col gap-14">
        <SectionHeading eyebrow="Key Trends" title="What's Shaping Pune's Market" />
        <ul className="grid grid-cols-1 gap-10 sm:grid-cols-2 xl:flex xl:justify-between">
          {trends.map((t) => (
            <li key={t.title} className="flex w-full flex-col xl:w-[280px]">
              <div className="relative aspect-square w-full max-w-[280px] overflow-hidden">
                <Image src="/images/report/dot-pattern.png" alt="" fill sizes="280px" className="object-cover opacity-20" />
                <Image
                  src={t.image}
                  alt=""
                  width={t.imageSize.width}
                  height={t.imageSize.height}
                  className="absolute"
                  style={{
                    top: `${(t.imageSize.top / 280) * 100}%`,
                    left: `${(t.imageSize.left / 280) * 100}%`,
                    width: `${(t.imageSize.width / 280) * 100}%`,
                    height: "auto",
                  }}
                />
              </div>
              <div className="flex flex-col gap-4 pt-6">
                <h3 className="font-[family-name:var(--font-futura)] text-[24px] leading-8 font-medium tracking-[0.02em] text-heading-alt">{t.title}</h3>
                <p className="type-body-r max-w-[250px] text-text-body">{t.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
