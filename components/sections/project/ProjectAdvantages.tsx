import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Eyebrowed } from "@/components/ui/SplitHeading";
import type { ProjectDetail } from "@/lib/content/projects";

/** Figma: Advantages (2774:15291) — 518×714 photo beside a 2×3 grid of numbered takeaways. */
export function ProjectAdvantages({ eyebrow, title, image, items }: ProjectDetail["advantages"]) {
  return (
    <section aria-labelledby="advantages-title" className="pt-16 lg:pt-32">
      <Container className="flex flex-col items-center gap-14">
        <Eyebrowed
          id="advantages-title"
          eyebrow={eyebrow}
          title={
            <>
              {title[0]}
              <br />
              {title[1]}
            </>
          }
        />
        <div className="flex w-full flex-col items-center gap-12 lg:flex-row lg:justify-center">
          <div className="relative aspect-[518/714] w-full max-w-[518px] shrink-0 overflow-hidden rounded-[8px]">
            <Image src={image} alt="" fill sizes="(min-width: 1024px) 518px, 100vw" className="object-cover" />
          </div>
          <ol className="grid w-full max-w-[660px] grid-cols-1 gap-x-12 gap-y-5 sm:grid-cols-2">
            {items.map((it, i) => (
              <li key={it.title} className="flex min-h-[218px] flex-col border-t border-line pt-7">
                <span aria-hidden className="font-[family-name:var(--font-canela)] text-[40px] leading-[48px] font-light tracking-[0.02em] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="t-xl mt-4 text-text">{it.title}</h3>
                <p className="t-r mt-[10px] text-body">{it.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
