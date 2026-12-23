import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { PropertyFinder } from "@/components/forms/PropertyFinder";
import { SplitHeading } from "@/components/ui/SplitHeading";
import type { HomeProject } from "@/lib/content/home";

type Filter = { name: string; label: string; options: string[] };
type Props = { title: string; intro: string; items: HomeProject[]; finder: { title: string; filters: Filter[] } };

/**
 * One 680px project card (Figma 323:1997 / 331:1717). On hover the image lifts and a
 * dark band with the summary and "View Project" slides up from the bottom (Figma's hidden state).
 */
function ProjectCard({ p }: { p: HomeProject }) {
  return (
    <article className="group relative h-[480px] overflow-hidden rounded-[4px] bg-ink md:h-[680px]">
      <div className="absolute inset-0 transition-transform duration-500 ease-out group-focus-within:-translate-y-[134px] group-hover:-translate-y-[134px]">
        <Image src={p.image} alt="" fill sizes="(min-width: 1356px) 1228px, 100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-transparent from-[47%] to-black to-[112%]" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-8 px-6 pb-6 md:px-[62px] md:pb-10">
          <hr className="border-white/60" />
          <div className="flex flex-col gap-0.5">
            <h3 className="t-disp-body text-[#fef7ff]">{p.name}</h3>
            <p className="t-xl text-[#ff8e39]">{p.location}</p>
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex h-[134px] translate-y-full items-center justify-end gap-6 bg-ink px-6 transition-transform duration-500 ease-out group-focus-within:translate-y-0 group-hover:translate-y-0 md:gap-12 md:px-[62px]">
        <p className="max-w-[258px] text-[16px] leading-6 text-[#fef7ff] md:text-[20px] md:leading-[30px]">{p.summary}</p>
        <Link
          href={p.href}
          className="shrink-0 rounded-[2px] border border-white px-6 py-[14px] font-[family-name:var(--font-futura)] text-[18px] leading-[26px] font-medium text-white transition-colors hover:bg-white hover:text-ink"
        >
          View Project<span className="sr-only">: {p.name}</span>
        </Link>
      </div>
    </article>
  );
}

/** Figma: Frame 1618872870 (2789:16359, Home V2) — heading, project cards, property finder. */
export function ProjectsShowcase({ title, intro, items, finder }: Props) {
  return (
    <section aria-labelledby="projects-title" className="pt-16 lg:pt-32">
      <Container className="flex flex-col gap-14">
        <SplitHeading id="projects-title" title={title} intro={intro} />
        <div className="flex flex-col gap-5">
          {items.map((p) => (
            <ProjectCard key={p.name} p={p} />
          ))}
          <PropertyFinder title={finder.title} filters={finder.filters} />
        </div>
      </Container>
    </section>
  );
}
