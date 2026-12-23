"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { CarouselNav } from "@/components/ui/CarouselNav";

export type Testimonial = { quote: string; name: string; role: string; portrait: string; video: string; videoUrl: string };

type Props = { eyebrow: string; title: string; items: Testimonial[] };

/**
 * Figma: Testimonials (2809:19805 / 2809:19855). Ice panel from the rail edge: a cropped
 * portrait, the quote with name and role, and a video still with a YouTube mark that
 * opens the testimonial film. Prev/next step through the stories.
 */
export function Testimonials({ eyebrow, title, items }: Props) {
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const t = items[index];
  const count = items.length;

  return (
    <section aria-labelledby="testimonials-title" className="bg-ice px-4 pt-16 pb-16 sm:px-8 lg:px-0 lg:pb-[65px]">
      <div className="flex flex-col gap-6 lg:pl-[66px]">
        <p className="t-xxl text-accent">{eyebrow}</p>
        <h2 id="testimonials-title" className="t-h1 max-w-[1073px] text-text">{title}</h2>
      </div>

      <div className="mt-12 flex flex-col gap-10 lg:mt-[68px] lg:flex-row lg:items-end lg:gap-0">
        {/* Portrait: Figma crops a 749×412 photo to a 212×409 window. */}
        <div className="relative hidden h-[409px] w-[212px] shrink-0 overflow-hidden lg:block">
          <div className="absolute" style={{ left: "-142.9%", top: "-8.07%", width: "353.3%", height: "100.7%" }}>
            <Image key={t.portrait} src={t.portrait} alt="" fill sizes="750px" className="animate-[fadein_0.5s_ease] object-cover" />
          </div>
        </div>

        <figure key={index} className="flex animate-[fadein_0.5s_ease] flex-col lg:order-none order-2 lg:ml-[83px] lg:w-[358px] lg:shrink-0">
          <Image src="/images/icons/v2/quote.png" alt="" width={41} height={33} className="mb-[45px] opacity-40" />
          <blockquote className="t-xl text-text">{t.quote}</blockquote>
          <hr className="mt-4 w-[232px] border-text/60" />
          <figcaption className="mt-4 flex flex-col">
            <span className="t-xl text-text">{t.name}</span>
            <span className="t-s text-body/60">{t.role}</span>
          </figcaption>
        </figure>

        <div className="order-1 flex flex-col gap-8 lg:order-none lg:ml-auto lg:w-[648px] lg:shrink-0">
          <button
            type="button"
            onClick={() => dialogRef.current?.showModal()}
            aria-label={`Play ${t.name}'s story`}
            className="group relative block aspect-[648/492] w-full overflow-hidden rounded-[4px] lg:aspect-auto lg:h-[492px]"
          >
            <span className="absolute" style={{ left: "-42.44%", top: "-2.85%", width: "142.44%", height: "103.66%" }}>
              <Image key={t.video} src={t.video} alt="" fill sizes="(min-width: 1024px) 923px, 140vw" className="object-cover" />
            </span>
            <Image src="/images/icons/v2/youtube.svg" alt="" width={64} height={45} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform group-hover:scale-110" />
          </button>
          {count > 1 ? (
            <CarouselNav
              onPrev={() => setIndex((i) => i - 1)}
              onNext={() => setIndex((i) => i + 1)}
              canPrev={index > 0}
              canNext={index < count - 1}
              label={`${index + 1} - ${String(count).padStart(2, "0")}`}
              className="lg:pl-[5px]"
            />
          ) : null}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        className="m-auto w-[min(960px,92vw)] bg-black p-0 text-white backdrop:bg-black/80"
      >
        <button type="button" onClick={() => dialogRef.current?.close()} className="absolute top-2 right-3 z-10 text-[28px] leading-none" aria-label="Close">
          ×
        </button>
        {t.videoUrl ? (
          <iframe src={t.videoUrl} title={`${t.name} testimonial`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="block aspect-video w-full" />
        ) : (
          <p className="p-10 text-center text-[18px]">This story is coming soon.</p>
        )}
      </dialog>
    </section>
  );
}
