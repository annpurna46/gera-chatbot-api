import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";

type Props = { eyebrow: string; title: string; gallery: string[]; projectsDelivered: string };

/**
 * Figma: Frame 1618872875 (2789:16389, Home V2), ice panel. A strip of 470×400 photos runs off the right edge
 * (repeated three times in Figma, animated as an endless strip here) with the
 * "65+ Projects Delivered" card pinned over it.
 */
export function IntroGallery({ eyebrow, title, gallery, projectsDelivered }: Props) {
  const strip = [...gallery, ...gallery, ...gallery];
  return (
    <section className="flex flex-col gap-14 overflow-hidden bg-ice pt-16 lg:gap-[120px] lg:pt-32">
      <Container className="flex flex-col gap-6">
        <p className="t-xxl text-accent">{eyebrow}</p>
        <h2 className="font-[family-name:var(--font-futura)] text-[30px] leading-[1.2] font-light tracking-[0.02em] text-text capitalize md:text-[48px] md:leading-[58px]">{title}</h2>
      </Container>

      <div className="relative">
        <div className="marquee gap-5 [--marquee-duration:60s]">
          {[...strip, ...strip].map((src, i) => (
            <div key={i} className="relative h-[280px] w-[330px] shrink-0 overflow-hidden rounded-[8px] md:h-[400px] md:w-[470px]">
              <Image src={src} alt="" fill sizes="470px" className="object-cover" />
            </div>
          ))}
        </div>

        <div className="absolute top-6 left-4 flex w-[calc(100%-32px)] max-w-[429px] flex-col items-center gap-2 rounded-[8px] bg-white py-6 sm:left-[66px] md:top-[34px] md:py-[90px]">
          <p className="font-[family-name:var(--font-futura)] text-[52px] leading-none font-light tracking-[0.02em] text-[#010101] md:text-[96px] md:leading-[104px]">{projectsDelivered}</p>
          <p className="font-[family-name:var(--font-futura)] text-[20px] leading-8 font-medium tracking-[0.02em] text-text/80 md:text-[24px]">Projects Delivered</p>
          <Link href="/projects" className="group mt-3 flex items-center md:mt-6 gap-2 font-[family-name:var(--font-futura)] text-[20px] leading-7 font-medium tracking-[0.02em] text-ink">
            View All Projects
            <span aria-hidden className="size-3 rounded-full bg-accent transition-transform group-hover:scale-125" />
          </Link>
        </div>
      </div>
    </section>
  );
}
