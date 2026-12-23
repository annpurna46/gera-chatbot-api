import Image from "next/image";
import { Container } from "@/components/layout/Container";
import type { ProjectDetail } from "@/lib/content/projects";

/** Left offset and width of each staggered point at 1440px (Figma 2738:11312 / 11315 / 11318). */
const stagger = ["lg:ml-[232px] lg:w-[607px]", "lg:ml-[457px] lg:w-[490px]", "lg:ml-[718px] lg:w-[510px]"];

/** Figma: Project Highlights (2738:11305) — aerial photo under a 64% black wash, headline and three staggered points. */
export function ProjectHighlights({ title, image, points }: ProjectDetail["highlights"]) {
  return (
    <section aria-label="Highlights" className="relative isolate overflow-hidden py-16 text-white lg:h-[838px] lg:pt-24 lg:pb-0">
      <Image src={image} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/64" />
      <Container className="flex flex-col gap-12 lg:gap-[118px]">
        <h2 className="t-h2 max-w-[1122px]">{title}</h2>
        <ul className="flex flex-col gap-8 lg:gap-[54px]">
          {points.map((p, i) => (
            <li key={p} className={`flex items-center gap-9 ${stagger[i % stagger.length]}`}>
              <span aria-hidden className="h-[60px] w-px shrink-0 bg-white" />
              <p className="t-xl">{p}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
